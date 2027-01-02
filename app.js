(function () {
  'use strict';

  const STORAGE_KEY = 'hobby_archive_final_v1';
  const THEME_KEY = 'hobby_archive_theme_v1';
  const DEVICE_MODE_KEY = 'hobby_archive_device_mode_v1';
  const UI_SCALE_KEY = 'hobby_archive_ui_scale_v1';
  const GEMINI_KEY_STORAGE = 'hobby_archive_gemini_key_v1';
  const AI_THEMES_STORAGE = 'hobby_archive_ai_themes_v1';
  const AI_DAILY_STORAGE = 'hobby_archive_ai_daily_v1';
  const AI_PINNED_STORAGE = 'hobby_archive_ai_pinned_v1';
  const TICKET_ART_STORAGE = 'hobby_archive_ticket_art_v1';
  const TICKET_ART_CHOICE_STORAGE = 'hobby_archive_ticket_art_choice_v1';
  const TICKET_STYLE_SEED_STORAGE = 'hobby_archive_ticket_style_seed_v1';
  const PROXY_URL_STORAGE = 'hobby_archive_proxy_url_v1';
  const DEFAULT_PROXY_URL = 'https://script.google.com/macros/s/AKfycbzeTVywetfn8zfwha3G7i1H06OKok47lvduAaykSGpFwu7RY-A4SwUwTJ0Rl_hxkRoS/exec';
  const SCORE_WEIGHTS_STORAGE = 'hobby_archive_score_weights_v1';
  const STATS_DATE_BASIS_KEY = 'hobby_archive_stats_date_basis_v1';
  const CREATOR_PHOTO_CACHE_KEY = 'hobby_archive_creator_photos_v1';
  const FRIENDS_STORAGE_KEY = 'hobby_archive_friends_v1';
  const SHARE_DISABLED_KEY = 'hobby_archive_share_disabled_v1';
  const MY_FRIEND_CODE_KEY = 'hobby_archive_my_code_v1';
  const CLOUD_AUTH_STORAGE_KEY = 'hobby_archive_cloud_auth_v1';
  const FAB_ONBOARDING_KEY = 'hobby_archive_fab_tooltip_seen_v1';

  const CATEGORIES = [
    { id: 'all', label: '전체' },
    { id: 'movie', label: '🎬 영화' },
    { id: 'drama', label: '📺 드라마' },
    { id: 'game', label: '🎮 게임' },
    { id: 'book', label: '📚 책' },
    { id: 'comic', label: '💬 코믹스' },
    { id: 'anime', label: '✨ 애니' }
  ];

  const SENTIMENTS = [
    { id: 'masterpiece', label: '👑 인생작', cls: 'sent-masterpiece' },
    { id: 'immersive', label: '🔥 몰입감', cls: 'sent-immersive' },
    { id: 'killing', label: '🍿 킬링타임', cls: 'sent-killing' },
    { id: 'mixed', label: '⚖️ 호불호', cls: 'sent-mixed' },
    { id: 'avoid', label: '💀 지뢰작', cls: 'sent-avoid' }
  ];

  const THEATERS = ['CGV', '롯데시네마', '메가박스'];
  const OTTS = ['넷플릭스', '디즈니+', '티빙', '쿠팡플레이', '웨이브', '라프텔'];
  const GAME_PLATFORMS = ['Steam', 'PS5', 'Switch', 'Xbox', 'PC', '모바일'];
  const BOOK_PLATFORMS = ['종이책', '밀리의 서재', '리디북스', '예스24', '교보문고'];
  const COMIC_PLATFORMS = ['단행본', 'e북'];
  const PALETTES = {
    movie: [['#7C2D12', '#1C1917'], ['#881337', '#1E1B4B'], ['#1E3A8A', '#0F172A']],
    drama: [['#064E3B', '#0F172A'], ['#312E81', '#111827']],
    game: [['#0F766E', '#1E3A8A'], ['#4C1D95', '#111827']],
    book: [['#1D4ED8', '#0F172A'], ['#9A3412', '#1C1917']],
    comic: [['#B45309', '#1C1917'], ['#9D174D', '#1E1B4B'], ['#0F766E', '#111827']],
    anime: [['#BE185D', '#1E1B4B'], ['#0369A1', '#0F172A'], ['#6D28D9', '#111827']]
  };

  const TICKET_V1_POSTER_STYLES = {
    gourmet_comedy: 'playful indie cinema poster illustration, bold cobalt blue background, floating food and symbolic props around the central motif, crisp ink outlines, subtle paper grain',
    melancholy_romance: 'minimalist flat editorial poster art, vivid crimson background, intimate silhouette and symbolic hand motif, clean graphic shapes, emotional negative space',
    nature_mystery: 'intricate botanical and architectural illustration, lush mossy green tones, doorway motif, delicate hand-drawn foliage texture',
    retro_scifi: 'whimsical retro Japanese sci-fi poster art, warm cream background, oversized planet and flying saucer motifs, deadpan surreal humor',
    road_slice_of_life: 'warm nostalgic pastel gouache and colored-pencil illustration, sunlit coastal horizon, car-window framing, soft textured paper',
    folk_dark_fantasy: 'woodcut and etching collector poster, deep forest teal and slate palette, intertwined animals and trees, mysterious border framing',
    epic_emblem: 'bold screenprint emblem poster, warm ochre and deep umber contrast, monumental central figure with layered horizon silhouettes',
    ensemble_pop: 'dense illustrated collector collage poster, cream margin, central emblem surrounded by iconic props and characters, vibrant print ink',
    dark_thriller: 'high-contrast noir graphic poster, pitch black and bone white with a single crimson accent, dramatic wings and reaching silhouettes',
    mondo_ink: 'vintage Mondo-style silkscreen poster, distressed vermilion ink texture, expressive hand-drawn linework, stark symbolic cage or key motif'
  };

  const FALLBACK_OFFICIAL_SERIES = [
    {
      id: 'dune-trilogy',
      emoji: '🏜️',
      title: '듄 트릴로지',
      category: '영화',
      badge: '듄 트릴로지 마스터',
      items: [
        { title: '듄', year: '2021', aliases: ['듄1', '듄파트1'] },
        { title: '듄: 파트 2', year: '2024', aliases: ['듄2', '듄파트2'] },
        { title: '듄: 메시아', year: '2026', aliases: ['듄3', '듄파트3'] }
      ]
    },
    {
      id: 'bong-class-trilogy',
      emoji: '🎬',
      title: '봉준호 대표작 컬렉션',
      category: '영화',
      badge: '봉테일 마스터',
      items: [
        { title: '기생충', year: '2019' },
        { title: '살인의 추억', year: '2003' },
        { title: '설국열차', year: '2013' }
      ]
    },
    {
      id: 'villeneuve-sf',
      emoji: '🛸',
      title: '드니 빌뇌브 SF 연대기',
      category: '영화',
      badge: '사막과 네온의 거장',
      items: [
        { title: '컨택트', year: '2016' },
        { title: '블레이드 러너 2049', year: '2017' },
        { title: '듄: 파트 2', year: '2024' }
      ]
    },
    {
      id: 'nolan-timespace',
      emoji: '⏳',
      title: '놀란 시공간 3부작',
      category: '영화',
      badge: '시공간 설계자',
      items: [
        { title: '인셉션', year: '2010' },
        { title: '인터스텔라', year: '2014' },
        { title: '테넷', year: '2020' }
      ]
    },
    {
      id: 'nolan-darkknight',
      emoji: '🦇',
      title: '다크 나이트 트릴로지',
      category: '영화',
      badge: '고담의 수호자',
      items: [
        { title: '배트맨 비긴즈', year: '2005' },
        { title: '다크 나이트', year: '2008' },
        { title: '다크 나이트 라이즈', year: '2012' }
      ]
    },
    {
      id: 'spiderverse-trilogy',
      emoji: '🕷️',
      title: '스파이더맨 뉴 유니버스',
      category: '영화',
      badge: '멀티버스 히어로',
      items: [
        { title: '스파이더맨: 뉴 유니버스', year: '2018' },
        { title: '스파이더맨: 어크로스 더 유니버스', year: '2023' },
        { title: '스파이더맨: 비욘드 더 유니버스', year: '2027' }
      ]
    },
    {
      id: 'lotr-trilogy',
      emoji: '💍',
      title: '반지의 제왕 트릴로지',
      category: '영화',
      badge: '가운데땅 원정대',
      items: [
        { title: '반지의 제왕: 반지 원정대', year: '2001' },
        { title: '반지의 제왕: 두 개의 탑', year: '2002' },
        { title: '반지의 제왕: 왕의 귀환', year: '2003' }
      ]
    },
    {
      id: 'andy-weir-trilogy',
      emoji: '🚀',
      title: '앤디 위어 하드 SF 3부작',
      category: '책',
      badge: '과학 생존 마스터',
      items: [
        { title: '마션', year: '2011' },
        { title: '아르테미스', year: '2017' },
        { title: '프로젝트 헤일메리', year: '2021' }
      ]
    },
    {
      id: 'openworld-master',
      emoji: '🎮',
      title: '오픈월드 게임 마스터',
      category: '게임',
      badge: '오픈월드 정복자',
      items: [
        { title: '발더스 게이트 3', year: '2023' },
        { title: '젤다의 전설: 왕국의 눈물', year: '2023' },
        { title: '엘든 링', year: '2022' }
      ]
    },
    {
      id: 'zelda-switch',
      emoji: '🗡️',
      title: '젤다의 전설 스위치 연대기',
      category: '게임',
      badge: '하이랄의 영웅',
      items: [
        { title: '젤다의 전설: 브레스 오브 더 와일드', year: '2017', aliases: ['야생의숨결', '젤다야숨'] },
        { title: '젤다의 전설: 왕국의 눈물', year: '2023', aliases: ['왕눈', '젤다왕눈'] },
        { title: '젤다의 전설: 지혜의 투영', year: '2024' }
      ]
    }
  ];

  const FALLBACK_HIDDEN_CHALLENGES = [
    {
      id: 'hidden-34-untranslatable',
      emoji: '👽',
      title: '외계 문명 · 우주 조우',
      category: '히든',
      badge: '미지 접촉 탐험가',
      items: [
        { title: '컨택트', year: '2016' },
        { title: '마션', year: '2011' },
        { title: '인터스텔라', year: '2014' }
      ]
    },
    {
      id: 'hidden-47-cyberpunk',
      emoji: '🌃',
      title: '사이버펑크 비 오는 밤거리',
      category: '히든',
      badge: '네온 레인 탐험가',
      items: [
        { title: '블레이드 러너 2049', year: '2017' },
        { title: '공각기동대', year: '1995' },
        { title: '사이버펑크 엣지러너', year: '2022' }
      ]
    },
    {
      id: 'hidden-sand-survival',
      emoji: '🦂',
      title: '붉은 사막과 황야의 개척자',
      category: '히든',
      badge: '모래폭풍 생존자',
      items: [
        { title: '듄', year: '2021' },
        { title: '매드맥스: 분노의 도로', year: '2015' },
        { title: '마션', year: '2011' }
      ]
    }
  ];

  const SAMPLE_RECORDS = [
    {
      id: 'r1', category: 'movie', status: 'done', title: '오펜하이머', creator: '크리스토퍼 놀란',
      date: '2026-12-20', venue: 'CGV', myRating: 4.9, rt: 93, meta: 90, aladin: null,
      sentiment: 'masterpiece', ost: true, series: false, perk: true, filmAdapt: false,
      ostTitle: 'Can You Hear The Music', ostUrl: 'https://youtu.be/4JZ-o3iAJv4',
      review: '거대한 폭발음보다 무서웠던 한 과학자의 침묵과 내면.',
      quote: '나는 이제 죽음이요, 세상의 파괴자가 되었도다.',
      memo: '아이맥스 사운드가 압도적이었다. 후반부 청문회 교차 편집이 백미.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r2', category: 'movie', status: 'wish', title: '듄: 파트 2', creator: '드니 빌뇌브',
      date: '2026-12-28', venue: '메가박스', myRating: 0, rt: 92, meta: 79, aladin: null,
      sentiment: '', ost: false, series: true, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '돌비 시네마 재개봉 때 꼭 사운드로 경험하고 싶은 작품.',
      quote: '두려움은 정신을 죽인다.',
      memo: '1편 복습 후 관람 예정.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r3', category: 'movie', status: 'done', title: '스파이더맨: 어크로스 더 유니버스', creator: '조아킴 도스 산토스',
      date: '2026-08-14', venue: 'CGV', myRating: 4.8, rt: 95, meta: 86, aladin: null,
      sentiment: 'immersive', ost: true, series: true, perk: true, filmAdapt: false,
      ostTitle: 'Am I Dreaming', ostUrl: 'https://youtu.be/P00HMxdsVZI',
      review: '애니메이션 연출의 한계를 매 프레임 갈아치운 미친 비주얼.',
      quote: '누구나 가면을 쓸 수 있어.',
      memo: '메트로 부민 OST 앨범 통째로 플레이리스트에 추가.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r4', category: 'movie', status: 'done', title: '컨택트', creator: '드니 빌뇌브',
      date: '2026-11-15', venue: '넷플릭스', myRating: 4.7, rt: 94, meta: 81, aladin: null,
      sentiment: 'masterpiece', ost: true, series: false, perk: false, filmAdapt: false,
      ostTitle: 'On The Nature Of Daylight', ostUrl: 'https://youtu.be/rVN1B-tUpgs',
      review: '언어가 시간을 바꾸는 순간 찾아오는 묵직한 SF의 여운.',
      quote: '삶의 시작과 끝을 다 알아도 나는 이 길을 택할 거야.',
      memo: '원작 소설 네 인생의 이야기도 함께 읽어볼 것.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r4b', category: 'movie', status: 'done', title: '블레이드 러너 2049', creator: '드니 빌뇌브',
      date: '2026-06-12', venue: 'CGV', myRating: 4.5, rt: 88, meta: 81, aladin: null,
      sentiment: 'masterpiece', ost: true, series: true, perk: false, filmAdapt: false,
      ostTitle: '2049', ostUrl: 'https://youtu.be/2L5b8A3q6-E',
      review: '비 내리는 네온 디스토피아 속에서 인간다움을 묻는 압도적 미학.',
      quote: '가장 인간적인 일은 누군가를 위해 죽는 거야.',
      memo: '로저 디킨스의 촬영과 사운드 디자인이 완벽하게 어우러진 SF 걸작.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r5', category: 'movie', status: 'done', title: '기생충', creator: '봉준호',
      date: '2026-06-22', venue: 'CGV', myRating: 5.0, rt: 99, meta: 96, aladin: null,
      sentiment: 'masterpiece', ost: false, series: false, perk: true, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '계단과 냄새로 계급을 그려낸 완벽한 블랙 코미디 스릴러.',
      quote: '아들아, 너는 계획이 다 있구나.',
      memo: '디테일 하나하나가 전부 복선이라 N회차할수록 새롭다.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r5b', category: 'movie', status: 'done', title: '살인의 추억', creator: '봉준호',
      date: '2025-11-08', venue: '넷플릭스', myRating: 4.9, rt: 95, meta: 82, aladin: null,
      sentiment: 'masterpiece', ost: false, series: false, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '안개 낀 논두렁과 형사의 마지막 시선이 남기는 깊은 잔상.',
      quote: '밥은 먹고 다니냐.',
      memo: '시대의 공기를 고스란히 담아낸 한국 영화사의 걸작.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r5c', category: 'movie', status: 'done', title: '설국열차', creator: '봉준호',
      date: '2025-04-19', venue: '넷플릭스', myRating: 4.5, rt: 94, meta: 84, aladin: null,
      sentiment: 'immersive', ost: false, series: false, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '질주하는 기차 칸마다 압축된 계급 사회의 날카로운 우화.',
      quote: '우리는 모두 제자리를 지켜야 한다.',
      memo: '엔진 칸을 향해 전진할 때마다 바뀌는 공간 미술이 인상적이다.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r6', category: 'drama', status: 'in_progress', title: '세브란스: 단절', creator: '벤 스틸러',
      date: '2026-12-10', venue: '디즈니+', myRating: 4.6, rt: 97, meta: 86, aladin: null,
      sentiment: 'immersive', ost: false, series: true, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '기억이 분리된 직장인이라는 설정을 극한까지 밀어붙인 미스터리.',
      quote: '모든 일은 동등하게 중요합니다.',
      memo: '6화 엔딩에서 소름. 시즌2도 바로 이어서 볼 예정.',
      progress: 6, total: 10, theme: ''
    },
    {
      id: 'r7', category: 'book', status: 'in_progress', title: '프로젝트 헤일메리', creator: '앤디 위어',
      date: '2026-12-18', venue: '종이책', myRating: 4.8, rt: null, meta: null, aladin: 9.6,
      sentiment: 'immersive', ost: false, series: false, perk: false, filmAdapt: true,
      ostTitle: '', ostUrl: '',
      review: '과학 문제 해결의 쾌감과 예상치 못한 우정이 폭발하는 하드 SF.',
      quote: '기뻐, 기뻐, 기뻐! 록키와 함께라면.',
      memo: '340p 돌파! 라이언 고슬링 주연 영화화도 기대 중.',
      progress: 340, total: 612, theme: ''
    },
    {
      id: 'r8', category: 'book', status: 'done', title: '마션', creator: '앤디 위어',
      date: '2026-05-20', venue: '밀리의 서재', myRating: 4.5, rt: null, meta: null, aladin: 9.4,
      sentiment: 'killing', ost: false, series: false, perk: false, filmAdapt: true,
      ostTitle: '', ostUrl: '',
      review: '화성에 홀로 남아 감자를 키우는 유쾌한 생존 일지.',
      quote: '결국 방법은 하나다. 과학으로 끝장을 보는 수밖에.',
      memo: '위트 있는 문체 덕분에 500페이지가 순식간에 읽혔다.',
      progress: 512, total: 512, theme: ''
    },
    {
      id: 'r8b', category: 'book', status: 'done', title: '아르테미스', creator: '앤디 위어',
      date: '2026-03-08', venue: '리디북스', myRating: 4.3, rt: null, meta: null, aladin: 8.8,
      sentiment: 'killing', ost: false, series: false, perk: false, filmAdapt: false,
      ostTitle: '', ostUrl: '',
      review: '달의 첫 번째 도시에서 벌어지는 속도감 넘치는 SF 범죄 활극.',
      quote: '달에서는 중력만 가벼운 게 아니야.',
      memo: '저중력 환경 물리 법칙을 활용한 액션 묘사가 돋보인다.',
      progress: 384, total: 384, theme: ''
    },
    {
      id: 'r9', category: 'game', status: 'done', title: '발더스 게이트 3', creator: '라리안 스튜디오',
      date: '2026-09-10', venue: 'Steam', myRating: 4.9, rt: null, meta: 96, aladin: null,
      sentiment: 'masterpiece', ost: true, series: true, perk: false, filmAdapt: false,
      ostTitle: 'Down By The River', ostUrl: 'https://youtu.be/z1N8m5n3v8Y',
      review: '상상하는 모든 선택이 이야기가 되는 RPG의 새로운 정점.',
      quote: '운명의 주사위는 이미 던져졌다.',
      memo: '1회차 120시간 클리어. 다음엔 다크 어지 루트 도전.',
      progress: 0, total: 0, theme: ''
    },
    {
      id: 'r10', category: 'game', status: 'done', title: '젤다의 전설: 왕국의 눈물', creator: '닌텐도',
      date: '2026-04-18', venue: 'Switch', myRating: 4.9, rt: null, meta: 96, aladin: null,
      sentiment: 'masterpiece', ost: true, series: true, perk: false, filmAdapt: false,
      ostTitle: 'Main Theme (Tears of the Kingdom)', ostUrl: 'https://youtu.be/f4s1h2YetNY',
      review: '하늘과 지저를 잇는 자유로운 발명과 모험의 기적.',
      quote: '당신의 손이 다시 세계를 이어줄 거예요.',
      memo: '조나우 기어 조립만으로도 수십 시간 순삭.',
      progress: 0, total: 0, theme: ''
    }
  ];

  const FALLBACK_AI_THEMES = [
    {
      id: 't_hard_sf',
      emoji: '🚀',
      title: '우주 · 하드 SF 탐험',
      description: '과학적 고증과 미지의 우주, 시간의 상대성을 정면으로 다루는 하드 SF 서사에 깊은 몰입감을 느끼시는 취향입니다.',
      keywords: ['우주', '화성', '외계', '과학', 'sf', '헤일메리', '마션', '컨택트', '듄', '인터스텔라', '삼체'],
      recommendations: [
        { cat: 'game', title: '아우터 와일즈', creator: '모비우스 디지털', match: 98, ott: 'Steam', meta: 85, review: '22분 타임루프 속에서 태양계 고대 문명의 비밀을 푸는 우주 탐험 명작.' },
        { cat: 'drama', title: '포 올 맨카인드', creator: '로널드 D. 무어', match: 95, ott: 'Apple TV+', rt: 92, meta: 81, review: '인류의 달 착륙 이후 우주 경쟁이 멈추지 않았던 대체역사 하드 SF.' },
        { cat: 'movie', title: '인터스텔라', creator: '크리스토퍼 놀란', match: 99, ott: '쿠팡플레이', rt: 73, meta: 74, review: '상대성 이론과 블랙홀을 압도적 시네마로 구현한 우주 대서사.' },
        { cat: 'book', title: '삼체', creator: '류츠신', match: 96, ott: '종이책', aladin: 9.2, review: '문명 간 생존 법칙과 차원 물리학을 다룬 스케일 최강의 하드 SF.' }
      ]
    },
    {
      id: 't_mystery_suspense',
      emoji: '🧩',
      title: '치밀한 미스터리 · 서스펜스',
      description: '복선이 촘촘히 맞물리고 인물의 심리와 진실이 서서히 드러나는 고밀도 서스펜스를 선호하시는 패턴이 보입니다.',
      keywords: ['기생충', '단절', '세브란스', '미스터리', '스릴러', '살인', '추리', '복선', '청문회', '오펜하이머'],
      recommendations: [
        { cat: 'game', title: '디스코 엘리시움', creator: 'ZA/UM', match: 97, ott: 'Steam', meta: 97, review: '기억을 잃은 형사의 내면과 도시의 음모를 파헤치는 추리 RPG.' },
        { cat: 'drama', title: '다크', creator: '바란 보 오다르', match: 96, ott: '넷플릭스', rt: 95, meta: 82, review: '33년 주기로 얽힌 네 가족의 비밀을 치밀하게 회수하는 미스터리 걸작.' },
        { cat: 'movie', title: '나이브스 아웃', creator: '라이언 존슨', match: 94, ott: '넷플릭스', rt: 97, meta: 82, review: '고전 추리극의 쾌감을 현대적 위트로 비튼 완벽한 미스터리.' },
        { cat: 'book', title: '용의자 X의 헌신', creator: '히가시노 게이고', match: 95, ott: '밀리의 서재', aladin: 9.5, review: '완벽해 보이는 알리바이 뒤에 숨겨진 충격적이고 먹먹한 진실.' }
      ]
    },
    {
      id: 't_worldbuilding_fantasy',
      emoji: '🗺️',
      title: '방대한 세계관 · 판타지 모험',
      description: '거대한 지도와 고유한 규칙, 자유로운 선택이 살아 숨 쉬는 세계관 속 모험을 즐기시는 취향입니다.',
      keywords: ['젤다', '발더스', 'rpg', '세계관', '판타지', '모험', '왕국', '엘든', '반지'],
      recommendations: [
        { cat: 'game', title: '엘든 링', creator: '프롬소프트웨어', match: 98, ott: 'Steam', meta: 96, review: '미지의 땅을 자유롭게 탐색하며 신화를 써 내려가는 오픈월드 대작.' },
        { cat: 'drama', title: '아케인', creator: '포티셰 프로덕션', match: 97, ott: '넷플릭스', rt: 100, meta: 88, review: '필트오버와 자운의 대립을 압도적 서사와 작화로 빚어낸 판타지.' },
        { cat: 'movie', title: '반지의 제왕: 왕의 귀환', creator: '피터 잭슨', match: 99, ott: '쿠팡플레이', rt: 94, meta: 94, review: '하이 판타지 세계관 영화화의 영원한 기준점.' },
        { cat: 'book', title: '눈물을 마시는 새', creator: '이영도', match: 96, ott: '종이책', aladin: 9.7, review: '독창적인 네 종족과 철학적 서사가 빛나는 한국 판타지의 정점.' }
      ]
    },
    {
      id: 't_visual_artwork',
      emoji: '🎨',
      title: '감각적 비주얼 · 아트워크',
      description: '매 프레임이 화보처럼 설계된 미장센과 실험적인 색채·애니메이션 연출에 높은 점수를 주셨습니다.',
      keywords: ['스파이더맨', '유니버스', '애니', '비주얼', '프레임', '아트', '블레이드', '네온', '미학'],
      recommendations: [
        { cat: 'game', title: '하데스', creator: '슈퍼자이언트 게임즈', match: 96, ott: 'Switch', meta: 93, review: '강렬한 일러스트와 속도감 넘치는 액션이 어우러진 로그라이크.' },
        { cat: 'drama', title: '러브, 데스 + 로봇', creator: '팀 밀러', match: 94, ott: '넷플릭스', rt: 86, meta: 78, review: '전 세계 최정상 스튜디오들이 선보이는 실험적 비주얼 앤솔로지.' },
        { cat: 'movie', title: '스파이더맨: 뉴 유니버스', creator: '밥 퍼시케티', match: 98, ott: '넷플릭스', rt: 97, meta: 87, review: '코믹북 질감을 스크린 위에 살아 숨 쉬게 만든 혁신적 애니메이션.' },
        { cat: 'book', title: '보이지 않는 도시들', creator: '이탈로 칼비노', match: 92, ott: '종이책', aladin: 9.1, review: '마르코 폴로가 들려주는 환상 속 도시들의 시적인 풍경화.' }
      ]
    },
    {
      id: 't_class_satire',
      emoji: '🪜',
      title: '날카로운 계급 · 사회 우화',
      description: '일상의 공간과 시스템 속에 숨은 계급 구조와 인간 본성을 예리하게 파헤치는 블랙 코미디·우화에 끌리시네요.',
      keywords: ['기생충', '설국열차', '단절', '세브란스', '계급', '우화', '블랙', '풍자'],
      recommendations: [
        { cat: 'game', title: '페이퍼즈 플리즈', creator: '루카스 포프', match: 94, ott: 'Steam', meta: 85, review: '국경 검문소 심사관이 되어 체제와 양심 사이에서 선택하는 명작.' },
        { cat: 'drama', title: '석세션', creator: '제시 암스트롱', match: 97, ott: '쿠팡플레이', rt: 95, meta: 89, review: '거대 미디어 제국 후계 자리를 둘러싼 최상류층의 냉혹한 블랙 코미디.' },
        { cat: 'movie', title: '슬픔의 삼각형', creator: '루벤 외스틀룬드', match: 93, ott: '티빙', rt: 72, meta: 63, review: '호화 크루즈와 무인도에서 뒤집히는 권력과 계급의 신랄한 풍자.' },
        { cat: 'book', title: '동물농장', creator: '조지 오웰', match: 95, ott: '밀리의 서재', aladin: 9.4, review: '권력의 변질과 계급의 탄생을 가장 명쾌하게 그려낸 고전 우화.' }
      ]
    },
    {
      id: 't_neon_cyberpunk',
      emoji: '🌃',
      title: '네온 디스토피아 · 기술과 인간',
      description: '고도로 발달한 기술 문명 속에서 오히려 외로워진 인간의 정체성과 기억을 묻는 사이버펑크 감성입니다.',
      keywords: ['블레이드', '2049', '사이버', '네온', '디스토피아', '인공지능', '기억', '단절'],
      recommendations: [
        { cat: 'game', title: '사이버펑크 2077: 팬텀 리버티', creator: 'CD 프로젝트 레드', match: 97, ott: 'Steam', meta: 89, review: '네온 빛 나이트 시티에서 펼치는 첩보 스릴러와 인간성 탐구.' },
        { cat: 'drama', title: '블랙 미러', creator: '찰리 브루커', match: 95, ott: '넷플릭스', rt: 83, meta: 76, review: '근미래 기술이 인간의 욕망과 만났을 때 벌어지는 서늘한 우화.' },
        { cat: 'movie', title: '그녀 (Her)', creator: '스파이크 존즈', match: 96, ott: '웨이브', rt: 95, meta: 91, review: 'AI 운영체제와의 사랑을 통해 고독과 관계의 본질을 묻는 멜로 SF.' },
        { cat: 'book', title: '안드로이드는 전기양의 꿈을 꾸는가?', creator: '필립 K. 딕', match: 94, ott: '종이책', aladin: 9.1, review: '블레이드 러너의 원작으로 인간다움의 기준을 파고드는 SF 고전.' }
      ]
    },
    {
      id: 't_genius_obsession',
      emoji: '🔥',
      title: '천재의 고뇌 · 집념의 기록',
      description: '하나의 목표에 모든 것을 걸고 돌파해 내는 인물의 광기와 고독, 실존적 무게감을 다룬 작품들을 좋아하십니다.',
      keywords: ['오펜하이머', '살인의', '마션', '헤일메리', '과학자', '집념', '실화'],
      recommendations: [
        { cat: 'game', title: '커벌 스페이스 프로그램', creator: '스쿼드', match: 92, ott: 'Steam', meta: 88, review: '수많은 시행착오 끝에 로켓 궤도를 완성하는 공학적 집념의 쾌감.' },
        { cat: 'drama', title: '체르노빌', creator: '크레이그 메이진', match: 98, ott: '티빙', rt: 95, meta: 82, review: '거대한 재난 앞에서 진실을 규명하려는 과학자들의 묵직한 사투.' },
        { cat: 'movie', title: '위플래쉬', creator: '데이미언 셔젤', match: 97, ott: '넷플릭스', rt: 94, meta: 89, review: '완벽을 향한 광기와 집념이 충돌하는 숨 막히는 심리 드라마.' },
        { cat: 'book', title: '파인만 씨, 농담도 잘하시네!', creator: '리처드 파인만', match: 93, ott: '종이책', aladin: 9.5, review: '천재 물리학자의 호기심과 유쾌한 문제 해결 정신이 담긴 자서전.' }
      ]
    },
    {
      id: 't_sound_ost',
      emoji: '🎧',
      title: '귀호강 사운드 · 압도적 OST',
      description: '음악과 음향 연출이 서사의 절반 이상을 완성하며 여운을 오래 남기는 작품들에 특히 높은 애정을 보이십니다.',
      keywords: ['음악', 'ost', '사운드', '아이맥스', '돌비', '유니버스', '오펜하이머', '젤다'],
      recommendations: [
        { cat: 'game', title: '니어: 오토마타', creator: '플래티넘게임즈', match: 96, ott: 'Steam', meta: 88, review: '폐허의 세계관과 몽환적인 보컬 OST가 완벽히 하나가 되는 액션 RPG.' },
        { cat: 'drama', title: '더 베어', creator: '크리스토퍼 스토러', match: 94, ott: '디즈니+', rt: 96, meta: 88, review: '주방의 소음과 감각적인 선곡이 심장 박동을 끌어올리는 드라마.' },
        { cat: 'movie', title: '베이비 드라이버', creator: '에드가 라이트', match: 95, ott: '넷플릭스', rt: 92, meta: 86, review: '총성과 엔진 소리까지 음악의 비트에 맞춘 스타일리시 액션.' },
        { cat: 'book', title: '상실의 시대', creator: '무라카미 하루키', match: 91, ott: '종이책', aladin: 9.0, review: '비틀즈의 선율처럼 청춘의 고독과 여운이 흐르는 스테디셀러.' }
      ]
    },
    {
      id: 't_survival_problem',
      emoji: '🧭',
      title: '극한 생존 · 두뇌 돌파극',
      description: '절체절명의 위기 상황에서도 논리와 창의력, 지식으로 활로를 뚫어내는 카타르시스를 즐기시는 취향입니다.',
      keywords: ['마션', '헤일메리', '생존', '설국열차', '문제', '해결', '달'],
      recommendations: [
        { cat: 'game', title: '서브노티카', creator: '언노운 월즈', match: 96, ott: 'Steam', meta: 87, review: '미지의 외계 바다에 불시착해 자원을 탐사하고 탈출선을 짓는 생존극.' },
        { cat: 'drama', title: '사일로', creator: '그레이엄 요스트', match: 94, ott: 'Apple TV+', rt: 88, meta: 75, review: '지하 144층 폐쇄 도시의 금기를 깨고 바깥세상의 진실을 찾는 생존 미스터리.' },
        { cat: 'movie', title: '그래비티', creator: '알폰소 쿠아론', match: 97, ott: '쿠팡플레이', rt: 96, meta: 96, review: '무중력 우주 한가운데 홀로 남겨진 90분간의 숨 막히는 귀환 사투.' },
        { cat: 'book', title: '월드워 Z', creator: '맥스 브룩스', match: 92, ott: '밀리의 서재', aladin: 9.3, review: '인류 멸망 위기 속 각국의 생존 전략을 다큐멘터리처럼 엮은 걸작.' }
      ]
    },
    {
      id: 't_human_connection',
      emoji: '🌌',
      title: '경계를 넘는 소통 · 깊은 여운',
      description: '종족과 언어, 시공간을 초월해 서로를 이해하게 되는 순간의 뭉클한 휴머니즘을 소중히 여기시네요.',
      keywords: ['컨택트', '헤일메리', '언어', '우정', '관계', '기억'],
      recommendations: [
        { cat: 'game', title: '저니 (Journey)', creator: '댓게임컴퍼니', match: 95, ott: 'PS5', meta: 92, review: '말 한마디 없이 광활한 사막을 함께 건너며 교감하는 예술적 모험.' },
        { cat: 'drama', title: '나의 아저씨', creator: '김원석', match: 98, ott: '티빙', rt: 95, meta: 88, review: '삶의 무게를 견디는 인물들이 서로의 구원이 되어주는 인생 드라마.' },
        { cat: 'movie', title: '패스트 라이브즈', creator: '셀린 송', match: 95, ott: '넷플릭스', rt: 95, meta: 94, review: '시간과 바다를 건너 다시 마주한 인연의 여운을 섬세하게 그린 작품.' },
        { cat: 'book', title: '네 인생의 이야기', creator: '테드 창', match: 97, ott: '종이책', aladin: 9.5, review: '영화 컨택트의 원작을 포함한 사유 깊고 서정적인 하드 SF 단편집.' }
      ]
    },
    {
      id: 't_choice_branching',
      emoji: '🎲',
      title: '나만의 선택 · 분기형 서사',
      description: '정해진 길 대신 플레이어와 관객의 해석·선택에 따라 결과가 달라지는 입체적 서사를 선호하십니다.',
      keywords: ['발더스', '젤다', '선택', '자유', 'rpg', '단절'],
      recommendations: [
        { cat: 'game', title: '디트로이트: 비컴 휴먼', creator: '퀀틱 드림', match: 96, ott: 'Steam', meta: 78, review: '매 순간의 선택이 안드로이드와 인류의 운명을 가르는 인터랙티브 드라마.' },
        { cat: 'drama', title: '웨스트월드', creator: '조너선 놀란', match: 93, ott: '쿠팡플레이', rt: 80, meta: 74, review: '자유의지를 자각한 AI 호스트들의 반란을 다룬 철학적 SF 스릴러.' },
        { cat: 'movie', title: '에브리씽 에브리웨어 올 앳 원스', creator: '다니엘스', match: 97, ott: '티빙', rt: 94, meta: 81, review: '수만 갈래 다중우주의 선택지 속에서 다정함의 의미를 찾아내는 걸작.' },
        { cat: 'book', title: '미드나잇 라이브러리', creator: '매트 헤이그', match: 92, ott: '밀리의 서재', aladin: 9.1, review: '후회했던 다른 선택의 삶들을 직접 살아보며 현재를 긍정하는 소설.' }
      ]
    },
    {
      id: 't_korean_masterpiece',
      emoji: '🎬',
      title: '한국 스토리텔링의 정점',
      description: '한국적 정서와 디테일한 연출, 사회적 통찰이 결합된 웰메이드 K-콘텐츠에 높은 신뢰를 가지고 계십니다.',
      keywords: ['기생충', '살인의', '설국열차', '봉준호'],
      recommendations: [
        { cat: 'game', title: '산나비', creator: '원더포션', match: 96, ott: 'Steam', meta: 86, review: '조선 사이버펑크 세계관과 뜨거운 부성애 서사가 빛나는 국산 인디 명작.' },
        { cat: 'drama', title: '시그널', creator: '김원석', match: 98, ott: '티빙', rt: 95, meta: 85, review: '과거와 현재를 잇는 무전기로 미제 사건을 추적하는 한국 장르물의 전설.' },
        { cat: 'movie', title: '헤어질 결심', creator: '박찬욱', match: 97, ott: '넷플릭스', rt: 94, meta: 88, review: '미결과 사랑의 경계를 우아하고 매혹적인 미장센으로 빚어낸 멜로 수사극.' },
        { cat: 'book', title: '소년이 온다', creator: '한강', match: 98, ott: '종이책', aladin: 9.8, review: '역사의 비극과 인간의 존엄을 시적이고 강렬한 문장으로 새긴 걸작.' }
      ]
    }
  ];

  const CREATOR_KNOWLEDGE = {
    '드니 빌뇌브': {
      role: '영화감독 · 각본가',
      origin: '캐나다 · 1967년생',
      genre: '하드 SF · 미스터리',
      photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Denis_Villeneuve_Cannes_2018.jpg/440px-Denis_Villeneuve_Cannes_2018.jpg',
      bio: '압도적인 공간감의 미장센과 절제된 대사, 묵직한 사운드스케이프로 관객을 세계관 깊숙이 몰입시키는 현대 SF 영화의 대표적 거장입니다.',
      trivia: [
        '10대 시절 프랭크 허버트의 소설 《듄》을 읽고 직접 콘티를 그렸으며, 40년 뒤 실제 영화 감독으로 꿈을 이뤘습니다.',
        '〈컨택트〉 속 외계 문명 헵타포드의 원형 문자 100여 종을 실제로 해독 가능한 시각 언어 체계로 설계했습니다.',
        '과도한 설명 대사보다 인물의 침묵과 풍경의 압도감으로 감정을 전달하는 연출을 가장 선호합니다.',
        '〈듄: 파트 2〉의 모래벌레 라이딩 장면 한 시퀀스를 완성하는 데만 무려 44일의 촬영 기간을 투입했습니다.',
        '리들리 스콧 감독의 〈블레이드 러너〉를 자신의 영화 인생을 바꾼 가장 결정적인 작품으로 꼽습니다.'
      ],
      works: [
        {
          title: '듄: 파트 2',
          year: '2024',
          reviews: [
            { text: '사막 행성 아라키스의 신화적 대서사', by: 'AI' },
            { text: '이토록 거대하고 압도적인 스펙터클의 세계화', by: '이동진' },
            { text: '장엄하고 육중한 모래폭풍의 신화', by: '박평식' }
          ],
          rt: 92, meta: 79, ldj: 4.5, pps: 3.5
        },
        {
          title: '컨택트',
          year: '2016',
          reviews: [
            { text: '언어와 시간 인식을 다룬 감성 하드 SF', by: 'AI' },
            { text: 'SF의 외피로 도달한 가장 깊고 먹먹한 시간의 서정시', by: '이동진' },
            { text: '언어와 시간의 경계를 사유하는 품격', by: '박평식' }
          ],
          rt: 94, meta: 81, ldj: 4.5, pps: 4.0
        },
        {
          title: '블레이드 러너 2049',
          year: '2017',
          reviews: [
            { text: '사이버펑크 미학의 정점을 보여준 속편', by: 'AI' },
            { text: '전작의 그림자 위에서 독자적 황홀경을 세운 속편의 모범', by: '이동진' },
            { text: '장엄한 폐허 속에서 피어난 서늘한 고독', by: '박평식' }
          ],
          rt: 88, meta: 81, ldj: 4.0, pps: 3.5
        }
      ]
    },
    '앤디 위어': {
      role: 'SF 소설가',
      origin: '미국 · 1972년생',
      genre: '하드 SF · 과학 생존기',
      photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Andy_Weir_2017.jpg/440px-Andy_Weir_2017.jpg',
      bio: '철저한 물리·천문학 고증에 특유의 유쾌한 유머와 문제 해결의 쾌감을 결합해 전 세계 독자를 사로잡은 현대 하드 SF 소설가입니다.',
      trivia: [
        '원래 블리자드 엔터테인먼트 등에서 일하던 컴퓨터 프로그래머였으며, 《마션》을 개인 블로그에 무료 연재하다 출간 제의를 받았습니다.',
        '《마션》의 화성 궤도 역학을 정확히 계산하기 위해 직접 궤도 시뮬레이션 소프트웨어를 코딩해 검증했습니다.',
        '비행 공포증이 심해 리들리 스콧 감독의 〈마션〉 세트장 방문 제안을 정중히 거절했던 일화가 유명합니다.',
        '아버지가 입자물리학자, 어머니가 전기공학자여서 어린 시절부터 집안에 물리학 서적이 가득했다고 합니다.',
        '《프로젝트 헤일메리》의 외계인 로키의 화음 언어는 실제 음계 비율을 계산해 설정했습니다.'
      ],
      works: [
        { title: '프로젝트 헤일메리', year: '2021', reviews: [{ text: '우주 한복판에서 피어난 종족 초월 우정', by: 'AI' }] },
        {
          title: '마션',
          year: '2011',
          reviews: [
            { text: '화성 조난을 유쾌하게 돌파하는 과학 생존기', by: 'AI' },
            { text: '낙천적 지성과 유머로 화성의 고독을 돌파하는 에너지', by: '이동진' },
            { text: '경쾌하고 단단한 과학 생존기', by: '박평식' }
          ],
          rt: 91, meta: 80, ldj: 3.5, pps: 3.0
        },
        { title: '아르테미스', year: '2017', reviews: [{ text: '달 기지 도시를 배경으로 한 범죄 스릴러', by: 'AI' }] }
      ]
    },
    '봉준호': {
      role: '영화감독 · 각본가',
      origin: '대한민국 · 1969년생',
      genre: '블랙 코미디 · 스릴러',
      photo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Bong_Joon-ho_2017.jpg/440px-Bong_Joon-ho_2017.jpg',
      bio: '일상적인 공간과 사회적 계급의 균열을 예리한 풍자와 장르적 긴장감으로 포착해 전 세계 영화사의 새 이정표를 세운 거장 감독입니다.',
      trivia: [
        '별명 "봉테일"답게 촬영 전 모든 장면을 만화처럼 직접 콘티로 그려 현장에서 그대로 구현하는 것으로 유명합니다.',
        '〈기생충〉 아카데미 4관왕 수상 소감에서 "오늘 밤은 술을 마실 준비가 되어 있다"고 말해 전 세계 생중계에 웃음을 안겼습니다.',
        '연세대학교 사회학과 재학 시절 학보사에 만평을 연재했을 만큼 그림 실력이 뛰어납니다.',
        '〈괴물〉의 한강 괴수 디자인을 구상할 때 고등학교 시절 한강 다리 위에서 보았던 정체불명의 물체 기억에서 영감을 얻었습니다.',
        '마틴 스코세이지 감독에게 보낸 헌정 편지로 아카데미 시상식에서 기립박수를 이끌어냈습니다.'
      ],
      works: [
        {
          title: '기생충',
          year: '2019',
          reviews: [
            { text: '칸 황금종려상 · 아카데미 작품상 수상작', by: 'AI' },
            { text: '상승과 하강으로 빚어낸 계급 우화의 걸작', by: '이동진' },
            { text: '우아하고도 서늘한 계급 우화', by: '박평식' }
          ],
          rt: 99, meta: 96, ldj: 4.5, pps: 4.0
        },
        {
          title: '살인의 추억',
          year: '2003',
          reviews: [
            { text: '한국 범죄 스릴러의 기념비적 걸작', by: 'AI' },
            { text: '한국 영화가 도달한 리얼리즘 스릴러의 정점', by: '이동진' },
            { text: '기억의 심연을 파고드는 집요한 시선', by: '박평식' }
          ],
          rt: 95, meta: 82, ldj: 5.0, pps: 4.5
        },
        {
          title: '설국열차',
          year: '2013',
          reviews: [
            { text: '열차 칸으로 압축한 계급 우화 SF', by: 'AI' },
            { text: '질주하는 열차 안에 압축한 강렬한 디스토피아 우화', by: '이동진' },
            { text: '직진하는 계급 투쟁의 거친 활력', by: '박평식' }
          ],
          rt: 94, meta: 84, ldj: 4.0, pps: 3.5
        }
      ]
    }
  };

  const state = {
    records: [],
    tab: 'home',
    tasteSubtab: 'stampbook',
    challengeCatalog: {
      official: FALLBACK_OFFICIAL_SERIES,
      hidden: FALLBACK_HIDDEN_CHALLENGES
    },
    celebratedChallenges: new Set(),
    currentCertChallenge: null,
    currentCertSerial: 1,
    currentCertVariant: 1,
    ticketFlipped: false,
    isGeneratingTicketArt: false,
    statsSubtab: 'awards',
    statsPeriod: 'all',
    trophyPage: 1,
    collectionTab: 'ticket',
    comicCertVariant: 1,
    pendingDupRecord: null,
    category: 'all',
    status: 'all',
    search: '',
    sort: 'latest',
    sortDir: 'desc',
    yearFilter: { mode: 'all', start: 2020, end: 2026, customText: '' },
    scoreFilter: { mode: 'all', value: 80 },
    sentiment: 'all',
    extraFilters: { ost: false, filmAdapt: false, perk: false, serialDone: false, owned: false, seasonDone: false, noPoster: false },
    flippedIds: new Set(),
    editingId: null,
    memoId: null,
    memoDeleteConfirm: false,
    pageId: null,
    ostActiveId: null,
    ostIsPlaying: false,
    ostExpanded: false,
    settingsSelected: new Set(),
    deleteConfirmId: null,
    wishlistCat: 'all',
    wishlistSelected: new Set(),
    scoreWeights: { my: 70, ext1: 15, ext2: 15 },
    form: {
      category: 'movie',
      venue: 'CGV',
      sentiment: '',
      ost: false,
      series: false,
      perk: false,
      serialDone: false,
      owned: false,
      seasonDone: false,
      filmAdapt: false,
      friendRec: false,
      poster: '',
      fallbackPoster: '',
      driveFileId: '',
      tmdbId: null,
      imdbId: '',
      rawgSlug: '',
      rawgId: null,
      comicMeta: null
    },
    tempFilter: null,
    aiThemePool: [],
    displayedAiThemes: [],
    pinnedThemes: [],
    isAnalyzingAi: false,
    activeThemeDetail: null,
    themeModalTab: 'recorded',
    myFriendCode: 'ARC-7429',
    shareDisabled: false,
    friendsData: { requests: [], friends: [] },
    activeFriendId: null,
    friendBinderPage: 1,
    friendCollectionTab: 'ticket',
    unfriendConfirmId: null,
    cloudUser: null,
    authMode: 'login',
    isCloudSyncing: false
  };

  /* ===== HELPERS ===== */
  function classifyTheme(rec) {
    const text = `${rec.title || ''} ${rec.creator || ''} ${rec.review || ''} ${rec.memo || ''}`.toLowerCase();
    if (/우주|화성|외계|과학|sf|헤일메리|마션|컨택트|듄|인터스텔라|삼체/.test(text)) return '🚀 우주 · 하드 SF 탐험';
    if (/스파이더맨|유니버스|애니|비주얼|프레임|아트|아케인/.test(text)) return '🎨 감각적 비주얼 · 아트워크';
    if (/젤다|발더스|rpg|세계관|판타지|모험|왕국|엘든/.test(text)) return '🗺️ 방대한 세계관 · 판타지 모험';
    if (/기생충|단절|세브란스|미스터리|스릴러|살인|추리|복선|청문회|오펜하이머/.test(text)) return '🧩 치밀한 미스터리 · 서스펜스';
    if (rec.category === 'anime') return '✨ 애니 · 시즌 아카이브';
    if (rec.category === 'comic') return '💬 코믹스 · 단행본 컬렉션';
    if (rec.category === 'book') return '📚 지적 자극 · 독서 노트';
    if (rec.category === 'game') return '🎮 몰입형 게임 아카이브';
    return '✨ 취향 저격 시네마';
  }

  function getScoreWeights() {
    const w = state.scoreWeights || { my: 70, ext1: 15, ext2: 15 };
    return {
      my: Math.max(0, Number(w.my) || 0),
      ext1: Math.max(0, Number(w.ext1) || 0),
      ext2: Math.max(0, Number(w.ext2) || 0)
    };
  }

  function loadScoreWeights() {
    try {
      const raw = localStorage.getItem(SCORE_WEIGHTS_STORAGE);
      if (raw) {
        const p = JSON.parse(raw);
        if (p && typeof p === 'object') {
          state.scoreWeights = {
            my: Math.max(0, Number(p.my) || 0),
            ext1: Math.max(0, Number(p.ext1) || 0),
            ext2: Math.max(0, Number(p.ext2) || 0)
          };
          return;
        }
      }
    } catch (e) {}
    state.scoreWeights = { my: 70, ext1: 15, ext2: 15 };
  }

  function saveScoreWeights() {
    try {
      localStorage.setItem(SCORE_WEIGHTS_STORAGE, JSON.stringify(state.scoreWeights));
    } catch (e) {}
  }

  function calcScore(rec) {
    if (!rec) return 0;
    const w = getScoreWeights();
    const my = Number(rec.myRating) || 0;
    const entries = [];

    if (my > 0) {
      entries.push({ val: (my / 5) * 100, weight: w.my });
    }

    if (rec.category === 'book') {
      const ky = rec.kyobo !== null && rec.kyobo !== '' && !isNaN(Number(rec.kyobo)) ? Number(rec.kyobo) : 0;
      const al = rec.aladin !== null && rec.aladin !== '' && !isNaN(Number(rec.aladin)) ? Number(rec.aladin) : 0;
      if (ky > 0) entries.push({ val: ky * 10, weight: w.ext1 });
      if (al > 0) entries.push({ val: al * 10, weight: w.ext2 });
    } else if (rec.category === 'game') {
      const mt = rec.meta !== null && rec.meta !== '' && !isNaN(Number(rec.meta)) ? Number(rec.meta) : 0;
      if (mt > 0) entries.push({ val: mt, weight: w.ext1 + w.ext2 });
    } else if (rec.category === 'comic' || rec.category === 'anime') {
      // 출판 코믹스·애니는 외부 별점 제외, 내 평점만 100% 반영
    } else {
      const rt = rec.rt !== null && rec.rt !== '' && !isNaN(Number(rec.rt)) ? Number(rec.rt) : 0;
      const mt = rec.meta !== null && rec.meta !== '' && !isNaN(Number(rec.meta)) ? Number(rec.meta) : 0;
      if (rt > 0) entries.push({ val: rt, weight: w.ext1 });
      if (mt > 0) entries.push({ val: mt, weight: w.ext2 });
    }

    if (!entries.length) return 0;
    const totalW = entries.reduce((sum, item) => sum + item.weight, 0);
    if (totalW <= 0) {
      return Math.round(entries.reduce((sum, item) => sum + item.val, 0) / entries.length);
    }
    const weighted = entries.reduce((sum, item) => sum + item.val * (item.weight / totalW), 0);
    return Math.round(weighted);
  }

  /* ===== Q-10 LAYER 2 FAIR SCORE (Z-SCORE) & Q-11 TIE-BREAKER ===== */
  const SENTIMENT_TIER_RANK = {
    masterpiece: 5,
    immersive: 4,
    killing: 3,
    mixed: 2,
    avoid: 1
  };

  function buildCategoryScoreStats_(poolRecords) {
    const byCat = {};
    (poolRecords || []).forEach(r => {
      if (!r || r.status !== 'done') return;
      const sc = calcScore(r);
      if (sc <= 0) return;
      const c = r.category || 'movie';
      if (!byCat[c]) byCat[c] = [];
      byCat[c].push(sc);
    });
    const stats = {};
    Object.keys(byCat).forEach(c => {
      const vals = byCat[c];
      if (vals.length < 3) {
        stats[c] = { valid: false, count: vals.length };
        return;
      }
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      const variance = vals.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / vals.length;
      const std = Math.sqrt(variance);
      stats[c] = { valid: std > 0.0001, count: vals.length, mean, std };
    });
    return stats;
  }

  function calcFairScore(rec, poolRecords, cachedStats) {
    const base = calcScore(rec);
    if (!rec || base <= 0) return base;
    const statsMap = cachedStats || buildCategoryScoreStats_(poolRecords);
    const st = statsMap[rec.category || 'movie'];
    if (!st || !st.valid) return base;
    const z = (base - st.mean) / st.std;
    return Math.round(Math.min(100, Math.max(0, 50 + 15 * z)));
  }

  function compareWithTieBreaker_(a, b, scoreFn) {
    const fn = typeof scoreFn === 'function' ? scoreFn : calcScore;
    const scoreDiff = (fn(b) || 0) - (fn(a) || 0);
    if (scoreDiff !== 0) return scoreDiff;
    const ratingDiff = (Number(b && b.myRating) || 0) - (Number(a && a.myRating) || 0);
    if (ratingDiff !== 0) return ratingDiff;
    const tierDiff = (SENTIMENT_TIER_RANK[b && b.sentiment] || 0) - (SENTIMENT_TIER_RANK[a && a.sentiment] || 0);
    if (tierDiff !== 0) return tierDiff;
    const dateA = String((a && (a.consumedDate || a.date)) || '');
    const dateB = String((b && (b.consumedDate || b.date)) || '');
    return dateB.localeCompare(dateA);
  }

  function getMonthlyPosterWinner_(monthItems, scopedPool, statsMap) {
    if (!Array.isArray(monthItems) || !monthItems.length) return null;
    return [...monthItems].sort((a, b) => {
      const tie = compareWithTieBreaker_(a, b, r => calcFairScore(r, scopedPool, statsMap));
      if (tie !== 0) return tie;
      const doneDiff = Number(b.status === 'done') - Number(a.status === 'done');
      if (doneDiff !== 0) return doneDiff;
      const posterDiff = Number(Boolean((b.poster || '').trim())) - Number(Boolean((a.poster || '').trim()));
      if (posterDiff !== 0) return posterDiff;
      return String(b.consumedDate || b.date || '').localeCompare(String(a.consumedDate || a.date || ''));
    })[0] || null;
  }

  function getPalette(rec) {
    const list = PALETTES[rec && rec.category] || PALETTES.movie;
    const str = (rec && rec.title) ? String(rec.title) : 'default';
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) % 997;
    return list[hash % list.length];
  }

  function getStatusLabel(rec) {
    if (rec.status === 'wish') return '예정';
    if (rec.status === 'done') return '완료';
    if (rec.status === 'drop') return '하차';
    if (rec.category === 'book' || rec.category === 'comic') return '읽는중';
    if (rec.category === 'game') return '플레이중';
    if (rec.category === 'anime') return '시청중';
    return '시청중';
  }

  function getDateSub(rec) {
    if (rec.status === 'wish') return '위시리스트';
    const raw = rec.consumedDate || rec.date || '2026-12-31';
    const d = raw.replace(/-/g, '.');
    if (rec.status === 'in_progress') return `${d} 시작`;
    if (rec.status === 'done') return `${d} 완료`;
    return `${d} 하차`;
  }

  function extractYtId(url) {
    if (!url) return null;
    const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function saveRecords() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.records));
      scheduleCloudSync();
    } catch (e) {
      showToast('저장 공간이 부족합니다.');
    }
  }

  const SAMPLE_CLEARED_KEY = 'hobby_archive_sample_cleared_v1';

  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          if (parsed.length) {
            state.records = parsed.map(r => ({ ...r, theme: r.theme || classifyTheme(r) }));
            return;
          }
          if (localStorage.getItem(SAMPLE_CLEARED_KEY) === '1') {
            state.records = [];
            return;
          }
        }
      }
    } catch (e) {}
    state.records = SAMPLE_RECORDS.map(r => ({ ...r, theme: classifyTheme(r) }));
    saveRecords();
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function upgradePosterUrl(rawUrl) {
    const u = String(rawUrl || '').trim();
    if (!u) return '';
    // 구글 드라이브 lh3 URL은 고화질(w800)로 요청
    if (/^https?:\/\/lh3\.googleusercontent\.com\/d\/[a-zA-Z0-9_-]+$/.test(u)) {
      return u + '=w800';
    }
    // 카카오 120x174 저화질 썸네일이면 원본 고화질(fname) 추출
    if (u.includes('kakaocdn.net/thumb/') && u.includes('fname=')) {
      try {
        const m = u.match(/[?&]fname=([^&]+)/);
        if (m && m[1]) {
          let decoded = decodeURIComponent(m[1]);
          if (decoded.startsWith('http://')) decoded = 'https://' + decoded.slice(7);
          return decoded;
        }
      } catch (e) {}
    }
    return u;
  }

  function buildPosterImgTag(rec, cls, altText) {
    const rawSrc = (rec && rec.poster) ? String(rec.poster).trim() : '';
    if (!rawSrc) return '';
    const src = upgradePosterUrl(rawSrc);
    const rawFb = (rec && rec.fallbackPoster) ? String(rec.fallbackPoster).trim() : '';
    const fb = rawFb && rawFb !== src ? rawFb : (rawSrc !== src ? rawSrc : '');
    const hasFb = !!fb && fb !== src;
    const onerr = hasFb
      ? "if(this.dataset.fallback&&this.src!==this.dataset.fallback){this.src=this.dataset.fallback;this.dataset.fallback='';}else{this.remove();}"
      : 'this.remove();';
    return `<img class="${cls}" src="${escapeHtml(src)}"${hasFb ? ` data-fallback="${escapeHtml(fb)}"` : ''} alt="${escapeHtml(altText || '')}" loading="lazy" onerror="${onerr}" />`;
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('hidden');
  }

  function closeModal(id) {
    if (id === 'accountModal' && !state.cloudUser) {
      showToast('🔐 로그인 후 이용할 수 있습니다.');
      return;
    }
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  }

  function getStatsDateBasis() {
    try {
      const v = localStorage.getItem(STATS_DATE_BASIS_KEY);
      return v === 'release' ? 'release' : 'consumed';
    } catch (e) {
      return 'consumed';
    }
  }

  function applyStatsDateBasis(mode) {
    const valid = mode === 'release' ? 'release' : 'consumed';
    try { localStorage.setItem(STATS_DATE_BASIS_KEY, valid); } catch (e) {}
    syncDisplaySettingsUI();
  }

  function getRecordStatsDate(rec) {
    if (!rec) return '';
    if (getStatsDateBasis() === 'release') {
      return rec.date || rec.consumedDate || '';
    }
    return rec.consumedDate || rec.date || '';
  }

  /* ===== THEME & DEVICE RESPONSIVE DISPLAY ===== */
  function detectAutoDevice() {
    const w = window.innerWidth || document.documentElement.clientWidth || 390;
    if (w >= 1024) return 'desktop';
    if (w >= 680) return 'tablet';
    return 'phone';
  }

  function applyTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    try { localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light'); } catch (e) {}
    syncDisplaySettingsUI();
  }

  function applyDeviceMode(mode) {
    const valid = ['auto', 'phone', 'tablet', 'desktop'].includes(mode) ? mode : 'auto';
    try { localStorage.setItem(DEVICE_MODE_KEY, valid); } catch (e) {}
    const resolved = valid === 'auto' ? detectAutoDevice() : valid;
    document.body.classList.remove('device-phone', 'device-tablet', 'device-desktop');
    document.body.classList.add(`device-${resolved}`);
    syncDisplaySettingsUI();
  }

  function applyUiScale(pct) {
    const num = Math.min(125, Math.max(85, Number(pct) || 100));
    try { localStorage.setItem(UI_SCALE_KEY, String(num)); } catch (e) {}
    document.documentElement.style.zoom = num === 100 ? '' : `${num}%`;
    syncDisplaySettingsUI();
  }

  function syncDisplaySettingsUI() {
    const isDark = document.body.classList.contains('dark');
    document.querySelectorAll('[data-theme-opt]').forEach(btn => {
      btn.classList.toggle('active', (btn.dataset.themeOpt === 'dark') === isDark);
    });
    const savedDevice = localStorage.getItem(DEVICE_MODE_KEY) || 'auto';
    document.querySelectorAll('[data-device-opt]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.deviceOpt === savedDevice);
    });
    const savedScale = Number(localStorage.getItem(UI_SCALE_KEY)) || 100;
    const slider = document.getElementById('uiScaleSlider');
    const valText = document.getElementById('uiScaleValText');
    if (slider) slider.value = String(savedScale);
    if (valText) valText.textContent = `${savedScale}%`;
    const basis = getStatsDateBasis();
    document.querySelectorAll('[data-date-basis-opt]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.dateBasisOpt === basis);
    });
  }

  /* ===== FILTERING & HOME ===== */
  function getRecordYearBounds() {
    const curY = new Date().getFullYear();
    const yrs = (state.records || [])
      .map(r => Number(String(r.date || '').slice(0, 4)))
      .filter(y => y >= 1950 && y <= curY + 2);
    let maxY = yrs.length ? Math.max(...yrs, curY) : curY;
    let minY = yrs.length ? Math.min(...yrs) : maxY - 5;
    if (minY >= maxY) minY = maxY - 5;
    return { minY, maxY };
  }

  function sanitizeCategoryExtraFilters(cat) {
    if (!['movie', 'drama', 'anime'].includes(cat)) state.extraFilters.ost = false;
    if (cat !== 'movie') state.extraFilters.perk = false;
    if (cat !== 'comic') {
      state.extraFilters.serialDone = false;
      state.extraFilters.owned = false;
    }
    if (cat !== 'anime') state.extraFilters.seasonDone = false;
    if (!['book', 'comic'].includes(cat)) state.extraFilters.filmAdapt = false;
  }

  function getFilteredRecords(ignoreStatus) {
    const q = state.search.trim().toLowerCase();
    const list = state.records.filter(r => {
      if (r.status === 'wish') return false;
      if (state.category !== 'all' && r.category !== state.category) return false;
      if (!ignoreStatus && state.status !== 'all' && r.status !== state.status) return false;
      const yf = state.yearFilter || { mode: 'all', start: 2020, end: 2026, customText: '' };
      if (yf.mode !== 'all') {
        const recY = Number(String(r.date || '').slice(0, 4)) || 0;
        if (yf.mode === 'single') {
          if (recY !== Number(yf.start)) return false;
        } else if (yf.mode === 'custom') {
          const parsed = parseCustomYearInput(yf.customText);
          if (parsed) {
            if (recY < parsed.lo || recY > parsed.hi) return false;
          }
        } else {
          const lo = Math.min(Number(yf.start), Number(yf.end));
          const hi = Math.max(Number(yf.start), Number(yf.end));
          if (recY < lo || recY > hi) return false;
        }
      }
      const sf = state.scoreFilter || { mode: 'all', value: 80 };
      if (sf.mode === 'gte' || sf.mode === 'lte') {
        const sc = calcScore(r);
        if (sf.mode === 'gte' && sc < Number(sf.value)) return false;
        if (sf.mode === 'lte' && sc > Number(sf.value)) return false;
      }
      if (state.sentiment !== 'all' && r.sentiment !== state.sentiment) return false;
      if (state.extraFilters.ost && !(['movie', 'drama', 'anime'].includes(r.category) && r.ost)) return false;
      if (state.extraFilters.filmAdapt && !r.filmAdapt) return false;
      if (state.extraFilters.perk && !(r.category === 'movie' && r.perk)) return false;
      if (state.extraFilters.serialDone && !(r.category === 'comic' && r.serialDone)) return false;
      if (state.extraFilters.owned && !(r.category === 'comic' && r.owned)) return false;
      if (state.extraFilters.seasonDone && !(r.category === 'anime' && r.seasonDone)) return false;
      if (state.extraFilters.noPoster && (r.poster || '').trim()) return false;
      if (q) {
        const hay = `${r.title} ${r.creator} ${r.review} ${r.quote} ${r.venue} ${r.theme}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const dirSign = state.sortDir === 'asc' ? 1 : -1;
    list.sort((a, b) => {
      if (state.sort === 'score') {
        return compareWithTieBreaker_(b, a, calcScore) * dirSign;
      }
      if (state.sort === 'title') {
        return (a.title || '').localeCompare(b.title || '', 'ko') * dirSign;
      }
      return (a.date || '').localeCompare(b.date || '') * dirSign;
    });
    return list;
  }

  function parseCustomYearInput(raw) {
    const nums = String(raw || '').match(/\d{4}/g);
    if (!nums || !nums.length) return null;
    const a = Number(nums[0]);
    const b = nums.length > 1 ? Number(nums[1]) : a;
    if (!a || !b) return null;
    return { lo: Math.min(a, b), hi: Math.max(a, b) };
  }

  function syncSortUI() {
    const sortNames = { latest: '최신순', score: '점수순', title: '제목순' };
    const arrow = state.sortDir === 'asc' ? '↑' : '↓';
    const isDefault = state.sort === 'latest' && state.sortDir === 'desc';
    const sortBtn = document.getElementById('openSortBtn');
    const sortLbl = document.getElementById('openSortLabel');
    if (sortBtn) sortBtn.classList.toggle('has-sort', !isDefault);
    if (sortLbl) sortLbl.textContent = isDefault ? '정렬' : `${sortNames[state.sort] || '정렬'} ${arrow}`;
    document.querySelectorAll('#sortPopover [data-sort-dir]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.sortDir === state.sortDir);
    });
    document.querySelectorAll('#sortPopover [data-sort-opt]').forEach(btn => {
      const isAct = btn.dataset.sortOpt === state.sort;
      btn.classList.toggle('active', isAct);
      const chk = btn.querySelector('.sort-check');
      if (chk) chk.textContent = isAct ? `✓ ${arrow}` : '';
    });
  }

  function renderHome() {
    document.getElementById('catRow').innerHTML = CATEGORIES.filter(c => c.id !== 'all').map(c =>
      `<button type="button" class="cat-pill ${state.category === c.id ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`
    ).join('');

    if (state.status === 'wish') state.status = 'all';
    const baseList = getFilteredRecords(true);
    const counts = { all: baseList.length, done: 0, in_progress: 0, drop: 0 };
    baseList.forEach(r => { if (counts[r.status] !== undefined) counts[r.status]++; });
    const statusTabs = [
      { id: 'all', label: '전체' },
      { id: 'done', label: '완료' },
      { id: 'in_progress', label: '진행중' },
      { id: 'drop', label: '하차' }
    ];
    document.getElementById('statusBar').innerHTML = statusTabs.map(s =>
      `<button type="button" class="status-tab ${state.status === s.id ? 'active' : ''}" data-st="${s.id}">${s.label}<span>${counts[s.id]}</span></button>`
    ).join('');

    syncSortUI();
    const yf = state.yearFilter || { mode: 'all' };
    const sf = state.scoreFilter || { mode: 'all' };
    const hasFlt = yf.mode !== 'all' || sf.mode !== 'all' || state.sentiment !== 'all' ||
      state.extraFilters.ost || state.extraFilters.filmAdapt || state.extraFilters.perk || state.extraFilters.serialDone || state.extraFilters.owned || state.extraFilters.seasonDone || state.extraFilters.noPoster;
    document.getElementById('openFilterBtn').classList.toggle('has-filter', hasFlt);

    const list = getFilteredRecords(false);
    const grid = document.getElementById('cardGrid');
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">조건에 맞는 기록이 없습니다.<br />상단 <b>+ 기록하기</b>로 새 작품을 추가해 보세요.</div>`;
      return;
    }

    grid.innerHTML = list.map(r => {
      const [c1, c2] = getPalette(r);
      const score = calcScore(r);
      const scoreCls = score >= 80 ? '' : (score >= 60 ? 'mid' : 'low');
      const sent = SENTIMENTS.find(s => s.id === r.sentiment);
      const isFlipped = state.flippedIds.has(r.id);
      const isPlayingThis = state.ostActiveId === r.id && state.ostIsPlaying;

      let miniIcons = '';
      if (r.category === 'book' || r.category === 'comic') {
        if (r.filmAdapt) miniIcons += `<span class="mini-circle-btn" title="${r.category === 'comic' ? '애니·실사화' : '영화화'}">🎬</span>`;
      } else if (r.category === 'anime') {
        if (r.ost) miniIcons += `<button type="button" class="mini-circle-btn ${isPlayingThis ? 'ost-playing' : ''}" data-action="ost" data-id="${r.id}" title="대표 OP/ED 재생">🎧</button>`;
      } else {
        if (r.ost) miniIcons += `<button type="button" class="mini-circle-btn ${isPlayingThis ? 'ost-playing' : ''}" data-action="ost" data-id="${r.id}" title="대표 OST 재생">🎧</button>`;
      }
      if (r.category === 'comic' && r.serialDone) miniIcons += `<span class="mini-circle-btn" title="연재완료">🏁</span>`;
      if (r.category === 'anime' && r.seasonDone) miniIcons += `<span class="mini-circle-btn" title="완결시즌">🏁</span>`;

      let actionBtn = '';
      let progressBarHtml = '';
      if (state.extraFilters.noPoster && !(r.poster || '').trim()) {
        actionBtn = `<button type="button" class="front-action-btn btn-start" data-action="editPoster" data-id="${r.id}">🖼️ 포스터 등록</button>`;
      } else if (r.status === 'wish') {
        actionBtn = `<button type="button" class="front-action-btn btn-start" data-action="start" data-id="${r.id}">▶ 시작</button>`;
      } else if (r.status === 'in_progress' && (r.category === 'drama' || r.category === 'anime')) {
        const total = Math.max(1, Number(r.total) || 12);
        const cur = Math.min(total, Number(r.progress) || 1);
        const pct = Math.round((cur / total) * 100);
        actionBtn = `<button type="button" class="front-action-btn btn-progress" data-action="incDrama" data-id="${r.id}">${cur}/${total}화</button>`;
        progressBarHtml = `<div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>`;
      } else if (r.status === 'in_progress' && r.category === 'book') {
        const total = Math.max(1, Number(r.total) || 300);
        const cur = Math.min(total, Number(r.progress) || 0);
        const pct = Math.round((cur / total) * 100);
        actionBtn = `<button type="button" class="front-action-btn btn-progress" data-action="editBookPage" data-id="${r.id}">${cur}/${total}p ✎</button>`;
        progressBarHtml = `<div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>`;
      } else if (r.status === 'in_progress' && r.category === 'comic') {
        const total = Math.max(1, Number(r.total) || 10);
        const cur = Math.min(total, Number(r.progress) || 1);
        const pct = Math.round((cur / total) * 100);
        actionBtn = `<button type="button" class="front-action-btn btn-progress" data-action="incComic" data-id="${r.id}">${cur}/${total}권</button>`;
        progressBarHtml = `<div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>`;
      } else if (r.status === 'done' && r.category === 'movie') {
        actionBtn = `<button type="button" class="front-action-btn ${r.perk ? 'btn-perk-on' : 'btn-perk-off'}" data-action="perk" data-id="${r.id}">🖼️ 특전</button>`;
      } else if (r.status === 'done' && r.category === 'comic') {
        actionBtn = `<button type="button" class="front-action-btn ${r.owned ? 'btn-perk-on' : 'btn-perk-off'}" data-action="owned" data-id="${r.id}">📚 소장중</button>`;
      }

      const myChip = r.myRating > 0 ? `★ ${Number(r.myRating).toFixed(1)}` : '★ 미평가';
      let scoreChips = `<span class="score-chip chip-my">${myChip}</span>`;
      if (r.category === 'movie' || r.category === 'drama') {
        if (r.rt !== null && r.rt !== '') scoreChips += `<span class="score-chip chip-rt">🍅 ${r.rt}%</span>`;
        if (r.meta !== null && r.meta !== '') scoreChips += `<span class="score-chip chip-meta">메타 ${r.meta}</span>`;
      } else if (r.category === 'game') {
        if (r.meta !== null && r.meta !== '') scoreChips += `<span class="score-chip chip-meta">메타 ${r.meta}</span>`;
      } else if (r.category === 'book') {
        if (r.kyobo !== null && r.kyobo !== '') scoreChips += `<span class="score-chip chip-kyobo">📗 교보 ${Number(r.kyobo).toFixed(1)}</span>`;
        if (r.aladin !== null && r.aladin !== '') scoreChips += `<span class="score-chip chip-aladin">📘 알라딘 ${Number(r.aladin).toFixed(1)}</span>`;
      }

      let backTags = '';
      if (r.category === 'book' || r.category === 'comic') {
        if (r.filmAdapt) backTags += `<span class="back-tag-pill">${r.category === 'comic' ? '🎬 애니·실사화' : '🎬 영화화'}</span>`;
      } else {
        if (r.ost) backTags += `<button type="button" class="back-tag-pill" data-action="ost" data-id="${r.id}">🎧 귀호강</button>`;
      }
      if (r.category === 'comic' && r.serialDone) backTags += `<span class="back-tag-pill">🏁 연재완료</span>`;
      if (r.category === 'anime' && r.seasonDone) backTags += `<span class="back-tag-pill">🏁 완결시즌</span>`;

      return `
        <div class="flip-scene" data-flip-id="${r.id}">
          <div class="flip-card ${isFlipped ? 'flipped' : ''}">
            <div class="card-face card-front" style="background:linear-gradient(145deg, ${c1}, ${c2});">
              ${buildPosterImgTag(r, 'card-poster-img', r.title)}
              <div class="poster-bg-art">
                <svg width="100%" height="100%" viewBox="0 0 180 280" preserveAspectRatio="none">
                  <circle cx="135" cy="95" r="56" fill="none" stroke="#fff" stroke-width="1.5" />
                  <circle cx="135" cy="95" r="28" fill="rgba(255,255,255,0.12)" />
                  <rect x="18" y="88" width="52" height="72" rx="10" fill="none" stroke="#fff" stroke-width="1.2" />
                </svg>
              </div>
              <div class="poster-overlay"></div>
              <div class="front-top">
                <div class="front-top-left">
                  <div class="front-row-1">
                    <button type="button" class="status-pill-btn" data-action="cycleStatus" data-id="${r.id}">${getStatusLabel(r)}</button>
                    ${sent ? `<span class="sentiment-sticker ${sent.cls}">${sent.label}</span>` : ''}
                  </div>
                  ${miniIcons ? `<div class="front-row-2">${miniIcons}</div>` : ''}
                </div>
                <div class="score-box ${scoreCls}">${score || '-'}</div>
              </div>
              <div class="front-bottom">
                <div class="front-title">${escapeHtml(r.title)}</div>
                <div class="front-bottom-row">
                  <span class="front-sub">${getDateSub(r)}</span>
                  ${actionBtn}
                </div>
              </div>
              ${progressBarHtml}
            </div>
            <div class="card-face card-back">
              <div class="back-title">${escapeHtml(r.title)}</div>
              <div class="back-sub">${escapeHtml(r.category === 'comic' && r.publisher ? `${r.venue || r.creator || '-'} · ${r.publisher}` : (r.venue || r.creator || '-'))}</div>
              <div class="back-release-date">${escapeHtml(getReleaseDateLabel(r))}</div>
              <div class="back-scores">${scoreChips}${r.category === 'game' && Number(r.playtime) > 0 ? `<span class="back-playtime-chip">⏱️ ${Number(r.playtime)}h</span>` : ''}</div>
              <div class="back-review-block">${escapeHtml(r.review || '등록된 한 줄 평이 없습니다.')}</div>
              ${r.quote ? `<div class="back-quote">“${escapeHtml(r.quote)}”</div>` : ''}
              <div class="back-footer">
                <div class="back-tags">${backTags}</div>
                <button type="button" class="detail-memo-btn" data-action="openMemo" data-id="${r.id}">상세 메모</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function getReleaseDateLabel(rec) {
    const prefix = rec.category === 'game' ? '발매일' : ((rec.category === 'book' || rec.category === 'comic') ? '출간일' : (rec.category === 'anime' ? '방영일' : '개봉일'));
    const raw = (rec.date || '').trim();
    if (!raw) return `${prefix} 미입력`;
    return `${prefix} ${raw.replace(/-/g, '.')}`;
  }

  /* ===== CHALLENGE STAMPBOOK ENGINE (Q-13 & Q-14) ===== */
  function normalizeTitleKey(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/파트\s*/g, '')
      .replace(/part\s*/g, '')
      .replace(/[:\-–—·/(),.'’"!?\[\]]/g, ' ')
      .replace(/ iii /g, '3')
      .replace(/ ii /g, '2')
      .replace(/ i /g, '1')
      .replace(/[^a-z0-9가-힣]/g, '');
  }

  const BUILTIN_TITLE_ALIASES = {
    '듄': ['듄1', '듄파트1', 'dune', 'dune1', 'dunepart1'],
    '듄2': ['듄파트2', 'duneparttwo', 'dune2', 'dunepart2'],
    '듄메시아': ['듄3', '듄파트3', 'dunemessiah', 'dune3', 'dunepart3']
  };

  function expandTitleKeys_(rawTitle, extraAliases) {
    const set = new Set();
    const list = [rawTitle, ...(Array.isArray(extraAliases) ? extraAliases : [])];
    list.forEach(t => {
      const k = normalizeTitleKey(t);
      if (!k) return;
      set.add(k);
      if (BUILTIN_TITLE_ALIASES[k]) {
        BUILTIN_TITLE_ALIASES[k].forEach(al => set.add(normalizeTitleKey(al)));
      }
    });
    return Array.from(set);
  }

  function findDuplicateRecord_(cat, title, extIds) {
    const ids = extIds || {};
    const targetKeys = new Set(expandTitleKeys_(title, []));
    for (const r of (state.records || [])) {
      if (!r || r.category !== cat) continue;
      if (ids.tmdbId && r.tmdbId && String(ids.tmdbId) === String(r.tmdbId)) return r;
      if (ids.imdbId && r.imdbId && String(ids.imdbId) === String(r.imdbId)) return r;
      if (ids.rawgSlug && r.rawgSlug && String(ids.rawgSlug) === String(r.rawgSlug)) return r;
      if (ids.isbn && r.comicMeta && r.comicMeta.isbn && String(ids.isbn) === String(r.comicMeta.isbn)) return r;
      const rKeys = expandTitleKeys_(r.title, []);
      if (rKeys.some(k => targetKeys.has(k))) return r;
    }
    return null;
  }

  function resolveCollectionTab_(ch) {
    if (ch && ['ticket', 'comic', 'gamechip'].includes(ch.collectionTab)) {
      return ch.collectionTab;
    }
    const cat = String((ch && ch.category) || '').trim();
    if (cat === '게임' || cat === 'game') return 'gamechip';
    if (cat === '애니' || cat === '애니메이션' || cat === 'anime' || cat === '코믹스' || cat === '만화' || cat === 'comic') {
      return 'comic';
    }
    return 'ticket';
  }

  function normalizeChallengeItem(raw) {
    if (typeof raw === 'string') return { title: raw, year: '', aliases: [] };
    return {
      title: (raw && raw.title) || '',
      year: raw && raw.year ? String(raw.year) : '',
      aliases: Array.isArray(raw && raw.aliases) ? raw.aliases : [],
      tmdbId: raw && raw.tmdbId ? String(raw.tmdbId) : '',
      imdbId: raw && raw.imdbId ? String(raw.imdbId) : '',
      isbn: raw && raw.isbn ? String(raw.isbn) : '',
      rawgSlug: raw && raw.rawgSlug ? String(raw.rawgSlug) : ''
    };
  }

  function mergeChallengeLists(baseList, extraList) {
    const map = new Map();
    (baseList || []).forEach(item => { if (item && item.id) map.set(item.id, item); });
    (extraList || []).forEach(item => { if (item && item.id) map.set(item.id, item); });
    return Array.from(map.values());
  }

  async function loadExternalChallengeCatalog() {
    try {
      const res = await fetch('./series.json', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length) {
          state.challengeCatalog.official = mergeChallengeLists(FALLBACK_OFFICIAL_SERIES, data);
        }
      }
    } catch (e) {}
    try {
      const res = await fetch('./hidden_challenges.json', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length) {
          state.challengeCatalog.hidden = mergeChallengeLists(FALLBACK_HIDDEN_CHALLENGES, data);
        }
      }
    } catch (e) {}
    evaluateStampbookChallenges(false);
    renderHeaderTierBadges();
    if (state.tab === 'taste' || (state.tab === 'stats' && state.statsSubtab === 'trophies')) {
      renderAll();
    }
  }

  function evaluateStampbookChallenges(celebrateNew) {
    const recordByKey = new Map();
    const recordByExtId = new Map();
    const statusRank = st => (st === 'done' ? 4 : st === 'drop' ? 3 : st === 'in_progress' ? 2 : st === 'wish' ? 1 : 0);

    state.records.forEach(r => {
      if (r.tmdbId) {
        const k = `tmdb:${r.tmdbId}`;
        const p = recordByExtId.get(k);
        if (!p || statusRank(r.status) > statusRank(p.status)) recordByExtId.set(k, r);
      }
      if (r.imdbId) {
        const k = `imdb:${r.imdbId}`;
        const p = recordByExtId.get(k);
        if (!p || statusRank(r.status) > statusRank(p.status)) recordByExtId.set(k, r);
      }
      if (r.rawgSlug) {
        const k = `rawg:${r.rawgSlug}`;
        const p = recordByExtId.get(k);
        if (!p || statusRank(r.status) > statusRank(p.status)) recordByExtId.set(k, r);
      }
      if (r.comicMeta && r.comicMeta.isbn) {
        const k = `isbn:${r.comicMeta.isbn}`;
        const p = recordByExtId.get(k);
        if (!p || statusRank(r.status) > statusRank(p.status)) recordByExtId.set(k, r);
      }
      expandTitleKeys_(r.title, []).forEach(key => {
        if (!key) return;
        const prev = recordByKey.get(key);
        if (!prev || statusRank(r.status) > statusRank(prev.status)) {
          recordByKey.set(key, r);
        }
      });
    });

    const combinedRaw = [
      ...state.challengeCatalog.official.map(c => ({ ...c, isHidden: !!c.isHidden })),
      ...state.challengeCatalog.hidden.map(c => ({ ...c, isHidden: true }))
    ];

    const tabBuckets = { ticket: [], comic: [], gamechip: [] };
    combinedRaw.forEach(ch => {
      const tab = resolveCollectionTab_(ch);
      if (tab === 'ticket' && tabBuckets.ticket.length < 150) {
        tabBuckets.ticket.push({ ...ch, collectionTab: 'ticket', catalogNo: tabBuckets.ticket.length + 1 });
      } else if (tab === 'comic' && tabBuckets.comic.length < 50) {
        tabBuckets.comic.push({ ...ch, collectionTab: 'comic', catalogNo: tabBuckets.comic.length + 1 });
      } else if (tab === 'gamechip' && tabBuckets.gamechip.length < 25) {
        tabBuckets.gamechip.push({ ...ch, collectionTab: 'gamechip', catalogNo: tabBuckets.gamechip.length + 1 });
      }
    });

    const rawList = [
      ...tabBuckets.ticket,
      ...tabBuckets.comic,
      ...tabBuckets.gamechip
    ];

    const evaluated = rawList.map(ch => {
      const items = (ch.items || []).map(normalizeChallengeItem);
      const usedRecordIds = new Set();
      const slots = items.map(it => {
        let matched = null;
        if (it.tmdbId && recordByExtId.has(`tmdb:${it.tmdbId}`)) matched = recordByExtId.get(`tmdb:${it.tmdbId}`);
        else if (it.imdbId && recordByExtId.has(`imdb:${it.imdbId}`)) matched = recordByExtId.get(`imdb:${it.imdbId}`);
        else if (it.rawgSlug && recordByExtId.has(`rawg:${it.rawgSlug}`)) matched = recordByExtId.get(`rawg:${it.rawgSlug}`);
        else if (it.isbn && recordByExtId.has(`isbn:${it.isbn}`)) matched = recordByExtId.get(`isbn:${it.isbn}`);

        if (!matched) {
          const candidateKeys = expandTitleKeys_(it.title, it.aliases);
          for (const ck of candidateKeys) {
            const hit = recordByKey.get(ck);
            if (hit && !usedRecordIds.has(hit.id)) {
              if (!matched || statusRank(hit.status) > statusRank(matched.status)) {
                matched = hit;
              }
            }
          }
        }
        if (matched && matched.id) usedRecordIds.add(matched.id);

        return {
          title: it.title,
          year: it.year,
          record: matched,
          collected: !!matched && (matched.status === 'done' || matched.status === 'drop'),
          isWish: !!matched && matched.status === 'wish',
          isInProgress: !!matched && matched.status === 'in_progress'
        };
      });
      const collectedCount = slots.filter(s => s.collected).length;
      const totalCount = slots.length;
      const remaining = Math.max(0, totalCount - collectedCount);
      const pct = totalCount > 0 ? Math.round((collectedCount / totalCount) * 100) : 0;
      const isComplete = totalCount > 0 && remaining === 0;
      const badge = ch.badge || (ch.isHidden ? `${ch.title} 탐험가` : `${ch.title} 마스터`);
      const collectedRecords = slots.filter(s => s.collected && s.record).map(s => s.record);
      const scores = collectedRecords.map(r => calcScore(r)).filter(v => v > 0);
      const avgScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const topRecord = [...collectedRecords].sort((a, b) => compareWithTieBreaker_(a, b, calcScore))[0] || null;
      const latestDate = collectedRecords
        .map(r => r.date || '')
        .filter(Boolean)
        .sort((a, b) => b.localeCompare(a))[0] || new Date().toISOString().slice(0, 10);

      return {
        id: ch.id,
        collectionTab: ch.collectionTab || 'ticket',
        catalogNo: ch.catalogNo || 1,
        emoji: ch.emoji || (ch.collectionTab === 'gamechip' ? '🎮' : (ch.collectionTab === 'comic' ? '📚' : '🎬')),
        title: ch.title,
        category: ch.category || '영화',
        isHidden: !!ch.isHidden,
        badge,
        slots,
        collectedCount,
        totalCount,
        remaining,
        pct,
        isComplete,
        avgScore,
        topTitle: topRecord ? topRecord.title : '-',
        completedDate: latestDate.replace(/-/g, '.')
      };
    });

    let newlyCompleted = null;
    evaluated.forEach(ev => {
      if (ev.isComplete && !state.celebratedChallenges.has(ev.id)) {
        state.celebratedChallenges.add(ev.id);
        if (celebrateNew && !newlyCompleted) {
          newlyCompleted = ev;
        }
      }
    });

    if (newlyCompleted) {
      showToast(`🎉 [${newlyCompleted.badge}] 완주! 수집품이 발급되었습니다.`);
      openCertModal(newlyCompleted, newlyCompleted.catalogNo || 1);
    }

    return evaluated;
  }

  /* ===== ORIGINAL TICKET 3D CANVAS & AI ILLUSTRATION RENDERER ===== */
  function drawTicketPath(ctx, x, y, w, h, r, notchY, notchR) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, notchY - notchR);
    ctx.arc(x + w, notchY, notchR, -Math.PI / 2, Math.PI / 2, true);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, notchY + notchR);
    ctx.arc(x, notchY, notchR, Math.PI / 2, -Math.PI / 2, true);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function truncateCanvasText(ctx, text, maxW) {
    const str = String(text || '');
    if (ctx.measureText(str).width <= maxW) return str;
    let out = str;
    while (out.length > 1 && ctx.measureText(out + '…').width > maxW) {
      out = out.slice(0, -1);
    }
    return out + '…';
  }

  function getTopChallengeWork(challenge) {
    const collected = (challenge?.slots || [])
      .filter(s => s.collected && s.record)
      .map(s => s.record);
    if (!collected.length) {
      const first = (challenge?.slots || [])[0];
      return first ? { title: first.title, year: first.year || '', category: challenge.category || '' } : null;
    }
    collected.sort((a, b) =>
      (calcScore(b) - calcScore(a)) ||
      ((Number(b.myRating) || 0) - (Number(a.myRating) || 0)) ||
      String(b.date || '').localeCompare(String(a.date || ''))
    );
    const best = collected[0];
    return {
      title: best.title,
      year: (best.date || '').slice(0, 4),
      category: best.category || challenge.category || ''
    };
  }

  function getTicketArtCache() {
    try {
      const raw = localStorage.getItem(TICKET_ART_STORAGE);
      if (raw) return JSON.parse(raw) || {};
    } catch (e) {}
    return {};
  }

  function getTicketArtCacheKey(challengeOrId, variant) {
    const v = Number(variant) === 2 ? 2 : 1;
    const isObj = challengeOrId && typeof challengeOrId === 'object';
    const id = isObj ? challengeOrId.id : String(challengeOrId || '');
    if (v === 1) return id;
    const top = isObj ? getTopChallengeWork(challengeOrId) : null;
    const topKey = top && top.title ? normalizeTitleKey(top.title) : '';
    return topKey ? `${id}_v2_${topKey}` : `${id}_v2`;
  }

  function getSavedTicketVariant(challengeId) {
    try {
      const raw = localStorage.getItem(TICKET_ART_CHOICE_STORAGE);
      if (raw) {
        const map = JSON.parse(raw) || {};
        return Number(map[challengeId]) === 2 ? 2 : 1;
      }
    } catch (e) {}
    return 1;
  }

  function saveTicketVariantChoice(challengeId, variant) {
    try {
      const raw = localStorage.getItem(TICKET_ART_CHOICE_STORAGE);
      const map = raw ? (JSON.parse(raw) || {}) : {};
      map[challengeId] = Number(variant) === 2 ? 2 : 1;
      localStorage.setItem(TICKET_ART_CHOICE_STORAGE, JSON.stringify(map));
    } catch (e) {}
  }

  function saveTicketArtToCache(challengeOrId, variant, dataUrl) {
    try {
      const cache = getTicketArtCache();
      const k = getTicketArtCacheKey(challengeOrId, variant);
      cache[k] = dataUrl;
      const keys = Object.keys(cache);
      if (keys.length > 24) {
        delete cache[keys[0]];
      }
      localStorage.setItem(TICKET_ART_STORAGE, JSON.stringify(cache));
    } catch (e) {}
  }

  function getTicketStyleSeed(challengeOrId, variant) {
    try {
      const raw = localStorage.getItem(TICKET_STYLE_SEED_STORAGE);
      const map = raw ? (JSON.parse(raw) || {}) : {};
      const key = getTicketArtCacheKey(challengeOrId, variant);
      return Number(map[key]) || 0;
    } catch (e) {
      return 0;
    }
  }

  function bumpTicketStyleSeed(challengeOrId, variant) {
    try {
      const raw = localStorage.getItem(TICKET_STYLE_SEED_STORAGE);
      const map = raw ? (JSON.parse(raw) || {}) : {};
      const key = getTicketArtCacheKey(challengeOrId, variant);
      const next = (Number(map[key]) || 0) + 1;
      map[key] = next;
      localStorage.setItem(TICKET_STYLE_SEED_STORAGE, JSON.stringify(map));
      return next;
    } catch (e) {
      return 1;
    }
  }

  function loadCorsImage(src) {
    return new Promise(resolve => {
      if (!src) return resolve(null);
      const img = new Image();
      if (!String(src).startsWith('data:')) img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => {
        if (img.crossOrigin) {
          const fallback = new Image();
          fallback.onload = () => resolve(fallback);
          fallback.onerror = () => resolve(null);
          fallback.src = src;
        } else {
          resolve(null);
        }
      };
      img.src = src;
    });
  }

  function compressImageDataUrl(srcDataUrl, maxW, maxH, quality) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const off = document.createElement('canvas');
        const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
        off.width = Math.max(1, Math.round(img.width * ratio));
        off.height = Math.max(1, Math.round(img.height * ratio));
        const octx = off.getContext('2d');
        octx.drawImage(img, 0, 0, off.width, off.height);
        resolve({ img, dataUrl: off.toDataURL('image/jpeg', quality || 0.82) });
      };
      img.onerror = reject;
      img.src = srcDataUrl;
    });
  }

  function getTicketThemeStyle(challenge) {
    const hay = `${challenge.title || ''} ${challenge.badge || ''} ${(challenge.slots || []).map(s => s.title).join(' ')}`.toLowerCase();
    if (/듄|사막|빌뇌브|아라키스/.test(hay)) {
      return { kind: 'desert', stubTop: '#3B2312', stubBottom: '#1F1209', gold: '#F3D98B', sub: '#E5C76B' };
    }
    if (/봉준호|기생충|살인의|설국열차|봉테일/.test(hay)) {
      return { kind: 'noir', stubTop: '#161D24', stubBottom: '#0B0F14', gold: '#E8D5A3', sub: '#94A3B8' };
    }
    if (/사이버|네온|블레이드|공각/.test(hay)) {
      return { kind: 'cyberpunk', stubTop: '#1B1130', stubBottom: '#0C071A', gold: '#F3D98B', sub: '#C4B5FD' };
    }
    if (/우주|화성|마션|외계|헤일메리|인터스텔라|앤디|sf/.test(hay)) {
      return { kind: 'space', stubTop: '#111B33', stubBottom: '#080D1A', gold: '#F3D98B', sub: '#93C5FD' };
    }
    if (/젤다|발더스|엘든|오픈월드|판타지|왕국/.test(hay)) {
      return { kind: 'fantasy', stubTop: '#162825', stubBottom: '#0A1413', gold: '#F3D98B', sub: '#A7F3D0' };
    }
    return { kind: 'cinema', stubTop: '#161E31', stubBottom: '#0B101D', gold: '#F3D98B', sub: '#CBD5E1' };
  }

  function drawFallbackArtwork(ctx, x, y, w, h, kind, variant) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    if (kind === 'desert') {
      const sky = ctx.createLinearGradient(x, y, x, y + h);
      sky.addColorStop(0, '#5E3417');
      sky.addColorStop(0.38, '#C97B36');
      sky.addColorStop(0.68, '#F2C078');
      sky.addColorStop(1, '#3B2312');
      ctx.fillStyle = sky;
      ctx.fillRect(x, y, w, h);

      ctx.fillStyle = 'rgba(255, 244, 214, 0.35)';
      ctx.beginPath();
      ctx.arc(x + w * 0.28, y + h * 0.26, 86, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 236, 195, 0.52)';
      ctx.beginPath();
      ctx.arc(x + w * 0.72, y + h * 0.29, 34, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#B86A28';
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.62);
      ctx.quadraticCurveTo(x + w * 0.35, y + h * 0.48, x + w * 0.72, y + h * 0.6);
      ctx.quadraticCurveTo(x + w * 0.88, y + h * 0.65, x + w, y + h * 0.58);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#7A4016';
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.76);
      ctx.quadraticCurveTo(x + w * 0.42, y + h * 0.64, x + w, y + h * 0.78);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();

      const px = x + w * 0.46;
      const py = y + h * 0.67;
      ctx.fillStyle = '#1E1108';
      ctx.beginPath();
      ctx.arc(px, py - 34, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(px - 10, py - 24);
      ctx.lineTo(px + 10, py - 24);
      ctx.lineTo(px + 20, py + 18);
      ctx.lineTo(px - 28, py + 16);
      ctx.closePath();
      ctx.fill();
    } else if (kind === 'noir') {
      const bg = ctx.createLinearGradient(x, y, x, y + h);
      bg.addColorStop(0, '#2B3A42');
      bg.addColorStop(0.5, '#4A5D66');
      bg.addColorStop(0.75, '#1D2930');
      bg.addColorStop(1, '#0F151A');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);

      ctx.fillStyle = 'rgba(15, 23, 30, 0.55)';
      ctx.fillRect(x + 28, y + h * 0.16, w * 0.42, h * 0.34);
      ctx.fillStyle = 'rgba(255, 226, 150, 0.28)';
      ctx.fillRect(x + 48, y + h * 0.24, w * 0.24, 18);

      ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)';
      ctx.lineWidth = 4;
      for (let i = 0; i < 8; i++) {
        ctx.beginPath();
        ctx.moveTo(x + 20 + i * 28, y + h * 0.46 + i * 14);
        ctx.lineTo(x + 120 + i * 28, y + h * 0.46 + i * 14);
        ctx.stroke();
      }

      const beam = ctx.createRadialGradient(x + w * 0.44, y + h * 0.78, 8, x + w * 0.44, y + h * 0.78, 170);
      beam.addColorStop(0, 'rgba(226, 242, 255, 0.72)');
      beam.addColorStop(0.45, 'rgba(148, 185, 210, 0.22)');
      beam.addColorStop(1, 'rgba(15, 23, 30, 0)');
      ctx.fillStyle = beam;
      ctx.fillRect(x, y + h * 0.55, w, h * 0.45);
    } else if (kind === 'cyberpunk') {
      const bg = ctx.createLinearGradient(x, y, x, y + h);
      bg.addColorStop(0, '#0D0624');
      bg.addColorStop(0.48, '#2C1154');
      bg.addColorStop(0.8, '#0D2A4A');
      bg.addColorStop(1, '#120A24');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);

      const g1 = ctx.createRadialGradient(x + w * 0.28, y + h * 0.42, 10, x + w * 0.28, y + h * 0.42, 180);
      g1.addColorStop(0, 'rgba(236, 72, 153, 0.58)');
      g1.addColorStop(1, 'rgba(236, 72, 153, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(x, y, w, h);

      const g2 = ctx.createRadialGradient(x + w * 0.76, y + h * 0.54, 10, x + w * 0.76, y + h * 0.54, 180);
      g2.addColorStop(0, 'rgba(34, 211, 238, 0.55)');
      g2.addColorStop(1, 'rgba(34, 211, 238, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(x, y, w, h);

      ctx.fillStyle = '#090617';
      const towers = [[20, 0.44, 66], [96, 0.34, 78], [186, 0.5, 62], [260, 0.28, 92], [364, 0.42, 74], [450, 0.36, 86], [540, 0.48, 70]];
      towers.forEach(([tx, ty, tw]) => {
        ctx.fillRect(x + tx, y + h * ty, tw, h * (1 - ty));
      });
    } else if (kind === 'space') {
      const bg = ctx.createLinearGradient(x, y, x + w, y + h);
      bg.addColorStop(0, '#040814');
      bg.addColorStop(0.5, '#0F224A');
      bg.addColorStop(1, '#1B1438');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);

      const neb = ctx.createRadialGradient(x + w * 0.62, y + h * 0.46, 20, x + w * 0.62, y + h * 0.46, 240);
      neb.addColorStop(0, 'rgba(99, 179, 237, 0.52)');
      neb.addColorStop(0.5, 'rgba(139, 92, 246, 0.26)');
      neb.addColorStop(1, 'rgba(4, 8, 20, 0)');
      ctx.fillStyle = neb;
      ctx.fillRect(x, y, w, h);

      const px = x + w * 0.52;
      const py = y + h * 0.48;
      const pGrad = ctx.createRadialGradient(px - 32, py - 32, 12, px, py, 94);
      pGrad.addColorStop(0, '#FDE68A');
      pGrad.addColorStop(0.5, '#D97706');
      pGrad.addColorStop(1, '#1E1B4B');
      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(px, py, 86, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.32);
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.58)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.ellipse(0, 0, 152, 30, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      for (let i = 0; i < 42; i++) {
        const sx = x + ((i * 137) % w);
        const sy = y + ((i * 89) % (h * 0.85));
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3 === 0 ? 2 : 1.1), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (kind === 'fantasy') {
      const bg = ctx.createLinearGradient(x, y, x, y + h);
      bg.addColorStop(0, '#0D2926');
      bg.addColorStop(0.45, '#1F5C52');
      bg.addColorStop(0.75, '#D6B16A');
      bg.addColorStop(1, '#0F1F1D');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);

      const sun = ctx.createRadialGradient(x + w * 0.5, y + h * 0.42, 10, x + w * 0.5, y + h * 0.42, 160);
      sun.addColorStop(0, 'rgba(254, 243, 199, 0.85)');
      sun.addColorStop(0.5, 'rgba(245, 194, 107, 0.28)');
      sun.addColorStop(1, 'rgba(15, 31, 29, 0)');
      ctx.fillStyle = sun;
      ctx.fillRect(x, y, w, h);

      ctx.fillStyle = '#153631';
      ctx.beginPath();
      ctx.moveTo(x, y + h * 0.72);
      ctx.lineTo(x + w * 0.25, y + h * 0.46);
      ctx.lineTo(x + w * 0.5, y + h * 0.62);
      ctx.lineTo(x + w * 0.78, y + h * 0.42);
      ctx.lineTo(x + w, y + h * 0.68);
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fill();
    } else {
      const bg = ctx.createLinearGradient(x, y, x + w, y + h);
      bg.addColorStop(0, '#10192D');
      bg.addColorStop(0.5, '#243456');
      bg.addColorStop(1, '#0C1220');
      ctx.fillStyle = bg;
      ctx.fillRect(x, y, w, h);

      const spot = ctx.createRadialGradient(x + w * 0.5, y + h * 0.42, 14, x + w * 0.5, y + h * 0.42, 230);
      spot.addColorStop(0, 'rgba(243, 217, 139, 0.42)');
      spot.addColorStop(1, 'rgba(243, 217, 139, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(x, y, w, h);
    }

    ctx.restore();
  }

  function renderTicketFrontToCanvas(canvas, challenge, serialNo, artImg, variant) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const pad = 16;
    const tw = w - pad * 2;
    const th = h - pad * 2;
    const notchY = pad + Math.round(th * 0.735);
    const notchR = 24;
    const themeStyle = getTicketThemeStyle(challenge);

    ctx.clearRect(0, 0, w, h);

    ctx.save();
    drawTicketPath(ctx, pad, pad, tw, th, 26, notchY, notchR);
    ctx.clip();

    const stubGrad = ctx.createLinearGradient(pad, pad, pad, pad + th);
    stubGrad.addColorStop(0, themeStyle.stubTop);
    stubGrad.addColorStop(1, themeStyle.stubBottom);
    ctx.fillStyle = stubGrad;
    ctx.fillRect(pad, pad, tw, th);

    const artH = notchY - pad + 18;
    if (artImg) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad, pad, tw, artH);
      ctx.clip();
      const imgRatio = artImg.width / artImg.height;
      const boxRatio = tw / artH;
      let dw, dh, dx, dy;
      if (imgRatio > boxRatio) {
        dh = artH;
        dw = dh * imgRatio;
        dx = pad + (tw - dw) / 2;
        dy = pad;
      } else {
        dw = tw;
        dh = dw / imgRatio;
        dx = pad;
        dy = pad + (artH - dh) / 2;
      }
      ctx.drawImage(artImg, dx, dy, dw, dh);
      ctx.restore();
    } else {
      drawFallbackArtwork(ctx, pad, pad, tw, artH, themeStyle.kind, variant);
    }

    const topScrim = ctx.createLinearGradient(0, pad, 0, pad + 175);
    topScrim.addColorStop(0, 'rgba(8, 10, 16, 0.78)');
    topScrim.addColorStop(0.65, 'rgba(8, 10, 16, 0.34)');
    topScrim.addColorStop(1, 'rgba(8, 10, 16, 0)');
    ctx.fillStyle = topScrim;
    ctx.fillRect(pad, pad, tw, 175);

    const blendScrim = ctx.createLinearGradient(0, notchY - 110, 0, notchY + 26);
    blendScrim.addColorStop(0, 'rgba(15, 12, 10, 0)');
    blendScrim.addColorStop(0.65, themeStyle.stubTop);
    blendScrim.addColorStop(1, themeStyle.stubTop);
    ctx.fillStyle = blendScrim;
    ctx.fillRect(pad, notchY - 110, tw, 140);

    ctx.strokeStyle = 'rgba(243, 217, 139, 0.62)';
    ctx.lineWidth = 2;
    ctx.strokeRect(pad + 18, pad + 18, tw - 36, th - 36);
    ctx.strokeStyle = 'rgba(243, 217, 139, 0.24)';
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 26, pad + 26, tw - 52, th - 52);

    const num = challenge.catalogNo || serialNo || 1;
    const serialText = challenge.isHidden
      ? `HIDDEN.${String(num).padStart(2, '0')}`
      : `NO. ${String(num).padStart(3, '0')}`;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#F8E7B9';
    ctx.font = '800 20px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('ORIGINAL TICKET', pad + 40, pad + 62);

    ctx.fillStyle = 'rgba(248, 231, 185, 0.78)';
    ctx.font = '600 13px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('HOBBY ARCHIVE · COLLECTOR EDITION', pad + 40, pad + 86);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#F8E7B9';
    ctx.font = '700 20px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(serialText, w - pad - 40, pad + 62);

    ctx.save();
    ctx.setLineDash([7, 7]);
    ctx.strokeStyle = 'rgba(243, 217, 139, 0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pad + notchR + 14, notchY);
    ctx.lineTo(w - pad - notchR - 14, notchY);
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = 'center';
    ctx.fillStyle = themeStyle.gold;
    ctx.font = '900 36px -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif';
    ctx.fillText(truncateCanvasText(ctx, `[${challenge.badge}]`, tw - 84), w / 2, notchY + 84);

    ctx.fillStyle = '#F1F5F9';
    ctx.font = '600 22px -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif';
    ctx.fillText(truncateCanvasText(ctx, challenge.title, tw - 88), w / 2, notchY + 126);

    ctx.fillStyle = 'rgba(248, 231, 185, 0.78)';
    ctx.font = '600 17px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(challenge.completedDate || '2026.12.31', w / 2, notchY + 162);

    const footerY = pad + th - 64;
    ctx.strokeStyle = 'rgba(243, 217, 139, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad + 46, footerY - 24);
    ctx.lineTo(w - pad - 46, footerY - 24);
    ctx.stroke();

    ctx.fillStyle = themeStyle.sub;
    ctx.font = '700 15px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('★  ADMIT ONE · ALL CLEAR  ★', w / 2, footerY + 2);

    ctx.fillStyle = themeStyle.gold;
    ctx.font = '700 16px sans-serif';
    ctx.fillText('✦', pad + 54, footerY + 2);
    ctx.fillText('✦', w - pad - 54, footerY + 2);

    ctx.restore();

    drawTicketPath(ctx, pad, pad, tw, th, 26, notchY, notchR);
    ctx.strokeStyle = 'rgba(243, 217, 139, 0.68)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  function renderTicketFront(challenge, serialNo, artImg, variant) {
    const canvas = document.getElementById('certCanvasFront');
    if (!canvas) return;
    renderTicketFrontToCanvas(canvas, challenge, serialNo, artImg, variant);
  }

  const miniTicketThumbCache = new Map();

  function buildMiniTicketThumbDataUrl(challenge, serialNo, artImg, variant) {
    const off = document.createElement('canvas');
    off.width = 160;
    off.height = 280;
    renderTicketFrontToCanvas(off, challenge, serialNo, artImg, variant);
    return off.toDataURL('image/png');
  }

  function hydrateMiniTicketThumbnails() {
    const imgs = document.querySelectorAll('img[data-mini-ticket-ch]');
    if (!imgs.length) return;
    const artCache = getTicketArtCache();
    const allEv = evaluateStampbookChallenges(false);
    const chMap = new Map(allEv.map(c => [c.id, c]));

    imgs.forEach(imgEl => {
      const chId = imgEl.dataset.miniTicketCh;
      const serialNo = Number(imgEl.dataset.miniTicketSerial) || 1;
      const ch = chMap.get(chId);
      if (!ch) return;

      const prefVar = getSavedTicketVariant(ch.id);
      const cachedArtUrl = artCache[getTicketArtCacheKey(ch, prefVar)] || (prefVar === 1 ? artCache[ch.id] : '') || '';
      const memKey = `${ch.id}|${prefVar}|${cachedArtUrl ? cachedArtUrl.slice(0, 48) : 'fb'}`;

      if (miniTicketThumbCache.has(memKey)) {
        imgEl.src = miniTicketThumbCache.get(memKey);
        return;
      }

      if (cachedArtUrl) {
        loadCorsImage(cachedArtUrl).then(rawImg => {
          const thumbUrl = buildMiniTicketThumbDataUrl(ch, serialNo, rawImg, prefVar);
          miniTicketThumbCache.set(memKey, thumbUrl);
          imgEl.src = thumbUrl;
        });
      } else {
        const thumbUrl = buildMiniTicketThumbDataUrl(ch, serialNo, null, prefVar);
        miniTicketThumbCache.set(memKey, thumbUrl);
        imgEl.src = thumbUrl;
      }
    });
  }

  function renderTicketBack(challenge, serialNo) {
    const canvas = document.getElementById('certCanvasBack');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const pad = 16;
    const tw = w - pad * 2;
    const th = h - pad * 2;
    const notchY = pad + Math.round(th * 0.735);
    const notchR = 24;

    ctx.clearRect(0, 0, w, h);

    ctx.save();
    drawTicketPath(ctx, pad, pad, tw, th, 26, notchY, notchR);
    ctx.clip();

    const paperGrad = ctx.createLinearGradient(pad, pad, pad, pad + th);
    paperGrad.addColorStop(0, '#FBF5E6');
    paperGrad.addColorStop(0.55, '#F6ECD6');
    paperGrad.addColorStop(1, '#EFE2C6');
    ctx.fillStyle = paperGrad;
    ctx.fillRect(pad, pad, tw, th);

    ctx.strokeStyle = 'rgba(174, 138, 76, 0.52)';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(pad + 20, pad + 20, tw - 40, notchY - pad - 34);
    ctx.strokeRect(pad + 20, notchY + 18, tw - 40, pad + th - notchY - 38);

    const innerX = pad + 44;
    const innerW = tw - 88;
    const num = challenge.catalogNo || serialNo || 1;
    const serialCode = challenge.isHidden
      ? `HIDDEN.${String(num).padStart(2, '0')}`
      : `NO. ${String(num).padStart(3, '0')}`;
    const serialText = `ORIGINAL TICKET · ${serialCode}`;

    ctx.textAlign = 'center';
    ctx.fillStyle = '#2B2118';
    ctx.font = '900 22px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('HOBBY ARCHIVE CINEMA · ADMIT ONE', w / 2, pad + 78);

    ctx.fillStyle = '#7C684E';
    ctx.font = '700 16px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(serialText, w / 2, pad + 112);

    ctx.strokeStyle = 'rgba(166, 134, 84, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(innerX, pad + 142);
    ctx.lineTo(innerX + innerW, pad + 142);
    ctx.stroke();

    const stripY = pad + 158;
    const stripH = 114;
    const colW = innerW / 3;

    ctx.beginPath();
    ctx.moveTo(innerX + colW, stripY + 12);
    ctx.lineTo(innerX + colW, stripY + stripH - 12);
    ctx.moveTo(innerX + colW * 2, stripY + 12);
    ctx.lineTo(innerX + colW * 2, stripY + stripH - 12);
    ctx.stroke();

    const metaCols = [
      { lbl: 'AVG', val: `${challenge.avgScore || 0}점` },
      { lbl: 'BEST', val: truncateCanvasText(ctx, challenge.topTitle || '-', colW - 14) },
      { lbl: 'DATE', val: challenge.completedDate || '2026.12.31' }
    ];
    metaCols.forEach((m, idx) => {
      const cx = innerX + colW * idx + colW / 2;
      ctx.fillStyle = '#7C684E';
      ctx.font = '700 15px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(m.lbl, cx, stripY + 38);
      ctx.fillStyle = '#231A12';
      ctx.font = '800 22px -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif';
      ctx.fillText(m.val, cx, stripY + 80);
    });

    ctx.beginPath();
    ctx.moveTo(innerX, stripY + stripH + 14);
    ctx.lineTo(innerX + innerW, stripY + stripH + 14);
    ctx.stroke();

    const filmTitleY = stripY + stripH + 66;
    ctx.fillStyle = '#3B2E22';
    ctx.font = '800 18px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('COLLECTED FILMOGRAPHY', w / 2, filmTitleY);

    const listStartY = filmTitleY + 52;
    const slots = (challenge.slots || []).slice(0, 5);
    const rowStep = slots.length > 4 ? 44 : 52;
    slots.forEach((s, i) => {
      const rowY = listStartY + i * rowStep;
      const num = String(i + 1).padStart(2, '0');
      const sc = s.record ? calcScore(s.record) : 0;
      const scText = sc > 0 ? `${sc}점` : 'CLEAR';

      ctx.fillStyle = '#B8893A';
      ctx.beginPath();
      ctx.arc(innerX + 12, rowY - 6, 4.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#2B2118';
      ctx.font = '700 21px -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif';
      const lineText = `${num}. ${s.title}`;
      ctx.fillText(truncateCanvasText(ctx, lineText, innerW - 120), innerX + 28, rowY);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#6E5738';
      ctx.font = '800 21px -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif';
      ctx.fillText(`— ${scText}`, innerX + innerW, rowY);
    });

    const quoteRecord = (challenge.slots || [])
      .map(s => s.record)
      .filter(r => r && r.quote)
      .sort((a, b) => calcScore(b) - calcScore(a))[0];

    const quoteY = notchY - 64;
    ctx.strokeStyle = 'rgba(166, 134, 84, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(innerX + 24, quoteY - 40);
    ctx.lineTo(innerX + innerW - 24, quoteY - 40);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#5C4A36';
    ctx.font = 'italic 600 17px -apple-system, BlinkMacSystemFont, "Noto Sans KR", sans-serif';
    const quoteStr = quoteRecord
      ? `“${quoteRecord.quote}” — ${quoteRecord.title}`
      : `“${challenge.title} 완주 달성”`;
    ctx.fillText(truncateCanvasText(ctx, quoteStr, innerW - 10), w / 2, quoteY);

    ctx.save();
    ctx.setLineDash([8, 8]);
    ctx.strokeStyle = 'rgba(145, 114, 68, 0.58)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad + notchR + 10, notchY);
    ctx.lineTo(w - pad - notchR - 10, notchY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#6E5738';
    ctx.font = '700 16px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('ADMIT ONE · ALL CLEAR', w / 2, notchY + 62);

    ctx.fillStyle = '#B8893A';
    ctx.font = '700 16px sans-serif';
    ctx.fillText('✦', innerX + 18, notchY + 62);
    ctx.fillText('✦', innerX + innerW - 18, notchY + 62);

    const bcX = pad + 82;
    const bcY = notchY + 86;
    const bcW = tw - 164;
    const bcH = 92;
    const pattern = [4, 2, 6, 3, 2, 5, 2, 3, 7, 2, 4, 2, 5, 3, 2, 6, 2, 4, 3, 5, 2, 2, 6, 3, 4, 2, 5, 2, 3, 6, 2, 4, 3, 5, 2, 4];
    const totalUnits = pattern.reduce((a, b) => a + b, 0);
    let curX = bcX;
    pattern.forEach((u, idx) => {
      const barW = (u / totalUnits) * bcW;
      if (idx % 2 === 0) {
        ctx.fillStyle = '#2B2118';
        ctx.fillRect(curX, bcY, Math.max(1.8, barW - 1), bcH);
      }
      curX += barW;
    });

    ctx.fillStyle = '#7C684E';
    ctx.font = '700 14px monospace';
    const certCode = challenge.isHidden
      ? `HOBBY-ARCHIVE-HIDDEN-${String(num).padStart(2, '0')}-CERTIFIED`
      : `HOBBY-ARCHIVE-${String(num).padStart(4, '0')}-CERTIFIED`;
    ctx.fillText(certCode, w / 2, bcY + bcH + 34);

    ctx.restore();

    drawTicketPath(ctx, pad, pad, tw, th, 26, notchY, notchR);
    ctx.strokeStyle = 'rgba(186, 152, 92, 0.72)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  async function callGeminiImageEndpoint(apiKey, modelId, prompt) {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ['IMAGE']
        }
      })
    });
    if (!res.ok) {
      let errMsg = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error?.message) errMsg = errJson.error.message;
      } catch (e) {}
      throw new Error(errMsg);
    }
    const json = await res.json();
    const parts = json?.candidates?.[0]?.content?.parts || [];
    const imgPart = parts.find(p => p.inlineData?.data || p.inline_data?.data);
    const inline = imgPart ? (imgPart.inlineData || imgPart.inline_data) : null;
    if (!inline || !inline.data) throw new Error('이미지 데이터가 비어 있습니다.');
    const mime = inline.mimeType || inline.mime_type || 'image/png';
    return `data:${mime};base64,${inline.data}`;
  }

  function updateTicketVariantButtons(variant) {
    const v = Number(variant) === 2 ? 2 : 1;
    document.querySelectorAll('[data-ticket-variant]').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.ticketVariant) === v);
    });
  }

  function detectChallengeMoodKey(challenge) {
    const text = [
      challenge?.title || '',
      challenge?.badge || '',
      challenge?.category || '',
      ...(challenge?.slots || []).map(s => s.title || '')
    ].join(' ').toLowerCase();

    if (/요리|미식|맛집|고독|식당|코미디|유쾌|브로커|여행|로드/.test(text)) {
      if (/차|길|바다|가족|동행|브로커/.test(text)) return 'road_slice_of_life';
      return 'gourmet_comedy';
    }
    if (/사랑|로맨스|연애|고백|기억|외로움|her|그녀/.test(text)) return 'melancholy_romance';
    if (/숲|자연|괴물|소년|성장|비밀|문/.test(text)) return 'nature_mystery';
    if (/우주|외계|별|행성|sf|타임|미래/.test(text)) return 'retro_scifi';
    if (/신화|왕|전설|제국|사막|모험|판타지/.test(text)) return 'epic_emblem';
    if (/스릴러|범죄|광기|블랙|누아르|심리|추격/.test(text)) return 'dark_thriller';
    if (/전쟁|소녀|아이|우화|풍자|아이러니/.test(text)) return 'mondo_ink';
    if (/애니|시리즈|컬렉션|유니버스|히어로/.test(text)) return 'ensemble_pop';
    if (/경계|민속|기담|오컬트/.test(text)) return 'folk_dark_fantasy';
    return 'ensemble_pop';
  }

  function buildTicketIllustrationPrompt(challenge, variant, styleOffset) {
    const v = Number(variant) === 2 ? 2 : 1;
    const workList = (challenge.slots || [])
      .map((s, idx) => `${idx + 1}. ${s.title}${s.year ? ` (${s.year})` : ''}`)
      .join(', ');

    if (v === 1) {
      const moodKey = detectChallengeMoodKey(challenge);
      const moodStyle = TICKET_V1_POSTER_STYLES[moodKey] || TICKET_V1_POSTER_STYLES.ensemble_pop;
      const v1Pools = [
        moodStyle,
        `${moodStyle}, dramatic central emblem composition`,
        `${moodStyle}, orbiting symbolic objects and props`,
        `${moodStyle}, layered foreground and background depth`,
        `${moodStyle}, bold duotone poster contrast`,
        `${moodStyle}, textured risograph and screenprint finish`,
        `${moodStyle}, cinematic frame-within-a-frame layout`,
        `${moodStyle}, poetic negative space and silhouette focus`,
        `${moodStyle}, tactile illustrated storybook grain`,
        `${moodStyle}, iconic key-scene mashup composition`
      ];
      const seed = Array.from(String(challenge.id || challenge.title || '')).reduce((a, c) => a + c.charCodeAt(0), 0);
      const offset = typeof styleOffset === 'number' ? styleOffset : getTicketStyleSeed(challenge, v);
      const chosenStyle = v1Pools[(seed + offset) % v1Pools.length];

      return `Create a vertical collector's ticket cover illustration for the achievement "[${challenge.badge}] - ${challenge.title}" (${challenge.category}). Style: ${chosenStyle}. Harmoniously blend the emotional tone, themes, and signature motifs of ALL works in this badge: ${workList}. Depict only actual canon characters, creatures, or motifs from those listed works—never invent unfeatured characters. Keep the composition clean and refined with generous negative space. Strictly NO text, NO titles, NO letters, NO numbers, NO logos, NO borders, NO watermarks.`;
    }

    const topWork = getTopChallengeWork(challenge);
    const focusTitle = topWork ? `${topWork.title}${topWork.year ? ` (${topWork.year})` : ''}` : challenge.title;
    const v2Styles = [
      'Criterion Collection cover art style, minimalist editorial poster, single iconic focal point, limited 3-color screenprint palette, generous negative space, fine cotton paper grain',
      'Mondo collector screenprint poster, dramatic silhouette and symbolic relic motif, deep charcoal and warm gold foil accents, clean geometric framing',
      'vintage cinema lobby card illustration, painterly gouache texture, muted archival colors, atmospheric lighting and poetic stillness'
    ];
    const seed = Array.from(String(focusTitle)).reduce((a, c) => a + c.charCodeAt(0), 0);
    const offset = typeof styleOffset === 'number' ? styleOffset : getTicketStyleSeed(challenge, v);
    const chosenV2 = v2Styles[(seed + offset) % v2Styles.length];

    return `Create a vertical collector's original ticket cover illustration dedicated EXCLUSIVELY to the single masterpiece "${focusTitle}" (top-rated highlight from "${challenge.title}"). Style: ${chosenV2}. Focus strictly on one iconic scene, silhouette, or signature object from "${focusTitle}" alone—do NOT include characters or elements from any other work. Depict only canon characters or motifs from "${focusTitle}". Strictly NO text, NO titles, NO letters, NO numbers, NO borders, NO watermarks.`;
  }

  function hasAiCapability() {
    return !!state.cloudUser || !!getGeminiApiKey();
  }

  async function generateTicketIllustration(challenge, serialNo, variant, forceRegen) {
    const v = Number(variant) === 2 ? 2 : 1;
    const apiKey = getGeminiApiKey();
    if (!state.cloudUser && !apiKey) return;
    if (state.isGeneratingTicketArt) return;

    const cache = getTicketArtCache();
    const cacheKey = getTicketArtCacheKey(challenge, v);
    if (!forceRegen && cache[cacheKey]) return;

    state.isGeneratingTicketArt = true;
    const loadingEl = document.getElementById('ticketArtLoading');
    if (loadingEl) loadingEl.classList.remove('hidden');

    const styleOffset = forceRegen
      ? bumpTicketStyleSeed(challenge, v)
      : getTicketStyleSeed(challenge, v);
    const prompt = buildTicketIllustrationPrompt(challenge, v, styleOffset);
    const topWork = v === 2 ? getTopChallengeWork(challenge) : null;
    const imageModels = ['gemini-3.1-flash-image', 'gemini-3.1-flash-image-preview', 'gemini-2.5-flash-image'];

    try {
      let rawDataUrl = null;
      let alreadyCompressed = false;

      if (state.cloudUser) {
        const srv = await callCloudApi({
          action: 'generateTicketArt',
          userId: state.cloudUser.userId,
          pin: state.cloudUser.pin,
          artKey: cacheKey,
          challengeId: challenge.id,
          variant: v,
          topTitle: topWork ? topWork.title : '',
          title: challenge.title,
          badge: challenge.badge,
          category: challenge.category,
          prompt: prompt
        });
        if (srv && srv.dataUrl) {
          rawDataUrl = srv.dataUrl;
          alreadyCompressed = !!srv.cached;
        }
      } else if (apiKey) {
        let lastErr = null;
        for (const modelId of imageModels) {
          try {
            rawDataUrl = await callGeminiImageEndpoint(apiKey, modelId, prompt);
            if (rawDataUrl) break;
          } catch (err) {
            lastErr = err;
          }
        }
        if (!rawDataUrl) throw lastErr || new Error('이미지 생성 실패');
      }

      if (!rawDataUrl) throw new Error('이미지 데이터를 가져오지 못했습니다.');

      let img = null;
      let dataUrl = rawDataUrl;
      if (String(rawDataUrl).startsWith('data:')) {
        const compressed = await compressImageDataUrl(rawDataUrl, 440, 620, 0.74);
        img = compressed.img;
        dataUrl = compressed.dataUrl;
      } else {
        img = await loadCorsImage(rawDataUrl);
      }

      saveTicketArtToCache(challenge, v, dataUrl);
      miniTicketThumbCache.clear();
      if (state.cloudUser && !alreadyCompressed && String(dataUrl).startsWith('data:')) {
        uploadSharedTicketArt(challenge, v, dataUrl);
      }
      if (
        state.currentCertChallenge &&
        state.currentCertChallenge.id === challenge.id &&
        state.currentCertVariant === v
      ) {
        renderTicketFront(challenge, serialNo, img, v);
      }
      if (state.tab === 'stats' && state.statsSubtab === 'trophies') {
        renderStats();
      }
      showToast(v === 2 && topWork
        ? `🎨 [${topWork.title}] 버전 2 티켓이 적용되었습니다!`
        : `🎨 버전 ${v} 티켓 일러스트가 적용되었습니다!`);
    } catch (err) {
      console.error(err);
    } finally {
      state.isGeneratingTicketArt = false;
      if (loadingEl) loadingEl.classList.add('hidden');
    }
  }

  function applyTicketVariantView(challenge, serialNo, variant) {
    const v = Number(variant) === 2 ? 2 : 1;
    state.currentCertVariant = v;
    updateTicketVariantButtons(v);
    saveTicketVariantChoice(challenge.id, v);

    const canAi = hasAiCapability();
    const loadingEl = document.getElementById('ticketArtLoading');
    if (loadingEl && !state.isGeneratingTicketArt) loadingEl.classList.add('hidden');

    const cache = getTicketArtCache();
    const cachedUrl = cache[getTicketArtCacheKey(challenge, v)];
    if (cachedUrl) {
      loadCorsImage(cachedUrl).then(img => {
        if (
          state.currentCertChallenge &&
          state.currentCertChallenge.id === challenge.id &&
          state.currentCertVariant === v
        ) {
          renderTicketFront(challenge, serialNo, img, v);
        }
      });
    } else {
      renderTicketFront(challenge, serialNo, null, v);
      if (canAi) {
        generateTicketIllustration(challenge, serialNo, v, false);
      }
    }
    if (state.tab === 'stats' && state.statsSubtab === 'trophies') {
      hydrateMiniTicketThumbnails();
    }
  }

  function setTicketFlipped(isFlipped) {
    state.ticketFlipped = !!isFlipped;
    const card = document.getElementById('ticketFlipCard');
    if (card) card.classList.toggle('flipped', state.ticketFlipped);
  }

  function openCertModal(challenge, serialNo) {
    state.currentCertChallenge = challenge;
    state.currentCertSerial = serialNo || 1;
    setTicketFlipped(false);

    renderTicketBack(challenge, state.currentCertSerial);
    const isComicTab = challenge && challenge.collectionTab === 'comic';
    const preferredVariant = isComicTab
      ? (Number(state.comicCertVariant) === 2 ? 2 : 1)
      : getSavedTicketVariant(challenge.id);
    applyTicketVariantView(challenge, state.currentCertSerial, preferredVariant);
    const flipScene = document.getElementById('ticketFlipScene');
    if (flipScene) {
      flipScene.classList.toggle('holo-v2', isComicTab && preferredVariant === 2);
    }

    openModal('certModal');
  }

  /* ===== RENDER STATS ===== */
  function renderStats() {
    const container = document.getElementById('statsContent');
    document.querySelectorAll('.subtab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.subtab === state.statsSubtab);
    });

    if (state.statsSubtab === 'awards') {
      const doneRecords = state.records.filter(r => r.status === 'done');
      const currentYear = String(new Date().getFullYear());
      const years = Array.from(new Set(
        doneRecords.map(r => getRecordStatsDate(r).slice(0, 4)).filter(y => /^\d{4}$/.test(y))
      )).sort((a, b) => b.localeCompare(a));

      const validPeriods = ['all', 'this_year', '2000s', '2010s', '2020s'];
      if (!validPeriods.includes(state.statsPeriod) && !years.includes(state.statsPeriod)) {
        state.statsPeriod = 'all';
      }

      const isDecadeSelected = ['2000s', '2010s', '2020s'].includes(state.statsPeriod);
      const isYearSelected = /^\d{4}$/.test(state.statsPeriod);
      const periodPillsHtml = `
        <button type="button" class="period-pill ${state.statsPeriod === 'all' ? 'active' : ''}" data-period="all">✨ 올타임 아카이브</button>
        <button type="button" class="period-pill ${state.statsPeriod === 'this_year' ? 'active' : ''}" data-period="this_year">📅 올해의 아카이브</button>
        <select id="statsDecadeSelect" class="period-year-select ${isDecadeSelected ? 'active' : ''}" aria-label="시대별 선택">
          <option value="">시대별 ▾</option>
          <option value="2000s" ${state.statsPeriod === '2000s' ? 'selected' : ''}>2000년대</option>
          <option value="2010s" ${state.statsPeriod === '2010s' ? 'selected' : ''}>2010년대</option>
          <option value="2020s" ${state.statsPeriod === '2020s' ? 'selected' : ''}>2020년대</option>
        </select>
        <select id="statsYearSelect" class="period-year-select ${isYearSelected ? 'active' : ''}" aria-label="연도별 선택">
          <option value="">연도별 ▾</option>
          ${years.map(y => `<option value="${y}" ${state.statsPeriod === y ? 'selected' : ''}>${y}년</option>`).join('')}
        </select>
      `;

      const yearStart = `${currentYear}-01-01`;
      const yearEnd = `${currentYear}-12-31`;
      const getScopedDate = rec => {
        if (state.statsPeriod === 'this_year') {
          return (rec && (rec.consumedDate || rec.date)) || '';
        }
        return getRecordStatsDate(rec);
      };

      const scoped = doneRecords.filter(r => {
        if (state.statsPeriod === 'all') return true;
        if (state.statsPeriod === 'this_year') {
          const d = getScopedDate(r);
          return !!d && d >= yearStart && d <= yearEnd;
        }
        const yrStr = getScopedDate(r).slice(0, 4);
        const yr = Number(yrStr) || 0;
        if (state.statsPeriod === '2000s') return yr >= 2000 && yr <= 2009;
        if (state.statsPeriod === '2010s') return yr >= 2010 && yr <= 2019;
        if (state.statsPeriod === '2020s') return yr >= 2020 && yr <= 2029;
        return yrStr === state.statsPeriod;
      });

      const cats = [
        { id: 'movie', label: '🎬 영화 대상' },
        { id: 'drama', label: '📺 드라마 대상' },
        { id: 'game', label: '🎮 게임 대상' },
        { id: 'book', label: '📚 책 대상' },
        { id: 'comic', label: '💬 코믹스 대상' },
        { id: 'anime', label: '✨ 애니 대상' }
      ];

      const plaquesHtml = cats.map(c => {
        const best = scoped
          .filter(r => r.category === c.id && calcScore(r) > 0)
          .sort((a, b) => compareWithTieBreaker_(a, b, calcScore))[0];

        if (!best) {
          return `
            <div class="award-plaque">
              <div class="mini-poster-thumb" style="background:rgba(255,255,255,0.08);"></div>
              <div class="award-info">
                <div class="award-cat">${c.label}</div>
                <div class="award-title" style="color:#94A3B8;">수상작 없음</div>
                <div class="award-score">기록을 추가해 보세요</div>
              </div>
            </div>
          `;
        }

        const [c1, c2] = getPalette(best);
        return `
          <div class="award-plaque">
            <div class="mini-poster-thumb" style="background:linear-gradient(155deg, ${c1}, ${c2});">
              ${best.poster ? `${buildPosterImgTag(best, 'mini-poster-img', '')}<div class="poster-overlay"></div>` : ''}
              <div class="mini-poster-text">${escapeHtml(best.title)}</div>
            </div>
            <div class="award-info">
              <div class="award-cat">${c.label}</div>
              <div class="award-title">${escapeHtml(best.title)}</div>
              <div class="award-score">${calcScore(best)}점 · ${escapeHtml(best.creator || '')}</div>
            </div>
          </div>
        `;
      }).join('');

      const showYearBadge = ['all', '2000s', '2010s', '2020s'].includes(state.statsPeriod);
      const fairStatsMap = buildCategoryScoreStats_(scoped);
      const monthsHtml = Array.from({ length: 12 }, (_, idx) => {
        const m = idx + 1;
        const mm = String(m).padStart(2, '0');
        const monthItems = scoped.filter(r => r.category !== 'game' && getScopedDate(r).slice(5, 7) === mm);
        const monthBest = getMonthlyPosterWinner_(monthItems, scoped, fairStatsMap);

        if (!monthBest) {
          return `
            <div class="month-slot">
              <span class="month-label">${m}월</span>
              <div class="month-poster-card">+</div>
            </div>
          `;
        }

        const [c1, c2] = getPalette(monthBest);
        const yr = getScopedDate(monthBest).slice(0, 4);
        const sc = calcScore(monthBest);
        return `
          <div class="month-slot">
            <span class="month-label">${m}월</span>
            <div class="month-poster-card filled" style="background:linear-gradient(155deg, ${c1}, ${c2});">
              ${monthBest.poster ? `${buildPosterImgTag(monthBest, 'card-poster-img', '')}<div class="poster-overlay"></div>` : ''}
              ${showYearBadge && yr ? `<span class="month-year-badge">${yr}년</span>` : ''}
              <span class="month-poster-name">${escapeHtml(monthBest.title)}</span>
              <span class="month-poster-score">${sc > 0 ? sc + '점' : ''}</span>
            </div>
          </div>
        `;
      }).join('');

      const periodLabelMap = {
        all: '올타임 월별 포스터',
        this_year: '올해의 월별 포스터',
        '2000s': '2000년대 월별 포스터',
        '2010s': '2010년대 월별 포스터',
        '2020s': '2020년대 월별 포스터'
      };
      const periodText = periodLabelMap[state.statsPeriod] || `${state.statsPeriod}년 월별 포스터`;
      const basisBadge = state.statsPeriod === 'this_year'
        ? '본 날짜 기준'
        : (getStatsDateBasis() === 'release' ? '개봉·발매일 기준' : '본 날짜 기준');
      const wNow = getScoreWeights();

      container.innerHTML = `
        <div class="period-bar">${periodPillsHtml}</div>
        <div class="awards-showcase">
          <div class="awards-header">🏆 MY AWARDS</div>
          <div class="award-grid">${plaquesHtml}</div>
        </div>
        <div class="section-card">
          <div class="section-title">
            <span class="section-title-left">
              <span>📅 ${periodText}</span>
              <span class="section-basis-note">(${basisBadge})</span>
            </span>
            <span class="section-basis-note" style="display:inline-flex;align-items:center;">
              <span>게임 제외</span>
              <button type="button" id="monthlyScoreInfoBtn" class="info-chip-btn" aria-label="점수 계산법 안내" title="점수 계산법 안내">i</button>
            </span>
            <div id="monthlyScoreInfoPopover" class="score-info-popover hidden" role="dialog" aria-label="점수 계산법 안내">
              <div class="score-info-popover-title">⚖️ 점수 계산 & 선정 기준</div>
              <div>• <b>기본 점수:</b> 내 평점 ${wNow.my}% + 외부점수 ${wNow.ext1 + wNow.ext2}% (미입력 시 존재하는 항목끼리 자동 재분배)</div>
              <div>• <b>월별 포스터 보정:</b> 분야별 점수 편차를 줄이는 Z-Score 환산 적용 (3편 미만 분야는 기본 점수 유지)</div>
              <div>• <b>동점 기준:</b> 점수 → 내 평점 → 감상 평가 등급 → 최신 날짜(완주·포스터 보유 우선)</div>
            </div>
          </div>
          <div class="month-grid">${monthsHtml}</div>
        </div>
      `;
    } else if (state.statsSubtab === 'creators') {
      const map = {};
      state.records.forEach(r => {
        if (r.status !== 'done') return;
        if (!['movie', 'drama', 'book', 'comic', 'anime'].includes(r.category)) return;
        const name = (r.creator || '').trim();
        if (!name) return;
        if (!map[name]) map[name] = [];
        map[name].push(r);
      });

      const list = Object.entries(map)
        .filter(([, works]) => works.length >= 3)
        .map(([name, works]) => {
          const rated = works.map(calcScore).filter(v => v > 0);
          const avg = rated.length ? Math.round(rated.reduce((a, b) => a + b, 0) / rated.length) : 0;
          const topWorks = [...works].sort((a, b) => calcScore(b) - calcScore(a)).slice(0, 3);
          return { name, works, topWorks, avg };
        })
        .sort((a, b) => b.works.length - a.works.length || b.avg - a.avg);

      const bannerHtml = `
        <div class="creator-criteria-note">
          <span>ℹ️</span>
          <span>영화 · 드라마 · 책 · 코믹스 · 애니 분야 <b>3작품 이상</b> 기록한 크리에이터가 자동 집계됩니다</span>
        </div>
      `;

      if (!list.length) {
        container.innerHTML = bannerHtml + `<div class="empty-state">아직 3작품 이상 기록된 영화·드라마·책·코믹스·애니 크리에이터가 없습니다.</div>`;
        return;
      }

      container.innerHTML = bannerHtml + list.map(item => {
        const roleLabel = item.works[0].category === 'comic' ? '만화가' : (item.works[0].category === 'book' ? '작가' : '감독');
        const chipsHtml = item.topWorks.map(w => {
          const [c1, c2] = getPalette(w);
          const sc = calcScore(w);
          return `
            <div class="film-chip">
              <div class="film-chip-thumb" style="background:linear-gradient(155deg, ${c1}, ${c2});">${buildPosterImgTag(w, 'mini-poster-img', '')}</div>
              <div class="film-chip-info">
                <div class="film-chip-title">${escapeHtml(w.title)}</div>
                <div class="film-chip-score">${sc > 0 ? sc + '점' : '미평가'}</div>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div class="creator-card" data-creator="${escapeHtml(item.name)}">
            <div class="creator-top">
              <div class="creator-avatar" data-creator-avatar="${escapeHtml(item.name)}">
                <div class="creator-avatar-img-wrap">
                  ${(() => {
                    const cPhoto = getCreatorPhotoCache()[item.name] || (CREATOR_KNOWLEDGE[item.name] && CREATOR_KNOWLEDGE[item.name].photo) || '';
                    const fallbackIcon = item.works[0].category === 'comic' ? '💬' : (item.works[0].category === 'book' ? '✍️' : '🎬');
                    return cPhoto
                      ? `<img class="creator-avatar-img" src="${escapeHtml(cPhoto)}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='inline';" /><span style="font-size:17px;display:none;">${fallbackIcon}</span>`
                      : `<span style="font-size:17px;">${fallbackIcon}</span>`;
                  })()}
                </div>
                <span class="creator-role-pill">${roleLabel}</span>
              </div>
              <div class="creator-head-main">
                <div class="creator-name-row">
                  <span class="creator-name">${escapeHtml(item.name)}</span>
                  <span class="creator-stat-pill">평균 ${item.avg}점 · ${item.works.length}작품 ›</span>
                </div>
                <div class="creator-bar-track">
                  <div class="creator-bar-fill" style="width:${Math.min(100, item.avg)}%;"></div>
                </div>
              </div>
            </div>
            <div class="creator-works-row">${chipsHtml}</div>
          </div>
        `;
      }).join('');
      hydrateCreatorListAvatars(list.map(i => i.name));
      prewarmNewCreatorsAi();
    } else {
      const allEvaluated = evaluateStampbookChallenges(false);
      const ticketList = allEvaluated.filter(c => c.collectionTab === 'ticket').slice(0, 150);
      const comicList = allEvaluated.filter(c => c.collectionTab === 'comic').slice(0, 50);
      const gamechipList = allEvaluated.filter(c => c.collectionTab === 'gamechip').slice(0, 25);

      const ticketDone = ticketList.filter(c => c.isComplete).length;
      const comicDone = comicList.filter(c => c.isComplete).length;
      const gamechipDone = gamechipList.filter(c => c.isComplete).length;
      const totalDone = ticketDone + comicDone + gamechipDone;

      const activeTab = ['ticket', 'comic', 'gamechip'].includes(state.collectionTab) ? state.collectionTab : 'ticket';
      const tabMetaMap = {
        ticket: {
          title: '오리지날티켓',
          combo: '영화 / 드라마',
          totalSlots: 150,
          perPage: 25,
          pages: 6,
          list: ticketList,
          done: ticketDone,
          prefix: ''
        },
        comic: {
          title: '만화책 / 특전',
          combo: '애니 / 코믹스',
          totalSlots: 50,
          perPage: 25,
          pages: 2,
          list: comicList,
          done: comicDone,
          prefix: 'C.'
        },
        gamechip: {
          title: '게임칩',
          combo: '게임 단독',
          totalSlots: 25,
          perPage: 25,
          pages: 1,
          list: gamechipList,
          done: gamechipDone,
          prefix: 'G.'
        }
      };

      const meta = tabMetaMap[activeTab];
      const curPage = Math.min(meta.pages, Math.max(1, Number(state.trophyPage) || 1));
      const isHoloComic = activeTab === 'comic' && Number(state.comicCertVariant) === 2;

      const headerHtml = `
        <div class="trophy-header-bar">
          <div class="trophy-header-left">
            <span>🎟️</span>
            <span>전체 수집 ${totalDone}/225 · ${meta.title} ${meta.done}/${meta.totalSlots}</span>
          </div>
          <span class="trophy-header-hint">${meta.pages > 1 ? '좌우 스와이프 전환' : '5×5 컬렉션'}</span>
        </div>
      `;

      const startNo = (curPage - 1) * meta.perPage + 1;
      const endNo = curPage * meta.perPage;
      const padLen = meta.totalSlots >= 100 ? 3 : 2;
      const rangeLabel = `${meta.prefix}${String(startNo).padStart(padLen, '0')} ~ ${meta.prefix}${String(endNo).padStart(padLen, '0')} (${curPage}/${meta.pages}P)`;

      const comicVerHtml = activeTab === 'comic' ? `
        <div class="comic-ver-switch" role="group" aria-label="만화책 특전 버전">
          <button type="button" class="comic-ver-btn ${!isHoloComic ? 'active' : ''}" data-comic-ver="1">v1 만화책</button>
          <button type="button" class="comic-ver-btn ${isHoloComic ? 'active' : ''}" data-comic-ver="2">v2 홀로그램</button>
        </div>
      ` : `<span style="font-size:11px;font-weight:700;color:var(--text-muted);">${meta.combo}</span>`;

      const pagesHtml = Array.from({ length: meta.pages }, (_, pIdx) => {
        const baseIdx = pIdx * meta.perPage;
        const pageSlotsHtml = Array.from({ length: meta.perPage }, (_, i) => {
          const num = baseIdx + i + 1;
          const codeLabel = `${meta.prefix}${String(num).padStart(padLen, '0')}`;
          const ch = meta.list[num - 1] || null;
          if (ch && ch.isComplete) {
            const serial = ch.catalogNo || num;
            return `
              <button type="button"
                class="mini-ticket-slot collected ${isHoloComic ? 'holo-card-badge' : ''}"
                data-trophy-cert="${escapeHtml(ch.id)}"
                data-trophy-serial="${serial}"
                title="[${escapeHtml(ch.badge)}] ${escapeHtml(ch.title)}">
                <img class="mini-ticket-full-img" data-mini-ticket-ch="${escapeHtml(ch.id)}" data-mini-ticket-serial="${serial}" alt="[${escapeHtml(ch.badge)}]" />
              </button>
            `;
          }
          const lockedHint = !ch
            ? `${meta.title} ${codeLabel} · 리스트 준비중`
            : `${ch.title} (${ch.collectedCount}/${ch.totalCount})`;
          return `
            <button type="button"
              class="mini-ticket-slot empty"
              data-empty-slot-hint="${escapeHtml(lockedHint)}"
              title="${escapeHtml(lockedHint)}">
              <span class="mini-ticket-num">${codeLabel}</span>
              <span class="mini-ticket-perf"></span>
            </button>
          `;
        }).join('');
        return `<div class="collection-page-grid tab-${activeTab}" data-page-idx="${pIdx + 1}">${pageSlotsHtml}</div>`;
      }).join('');

      const dotsHtml = meta.pages > 1 ? `
        <div class="collection-dots-row" id="collectionDotsRow">
          ${Array.from({ length: meta.pages }, (_, idx) => `<span class="collection-dot ${curPage === idx + 1 ? 'active' : ''}"></span>`).join('')}
        </div>
      ` : '';

      const bottomTabsHtml = `
        <div class="collection-bottom-tabs" role="tablist" aria-label="수집품 카테고리">
          <button type="button" class="collection-tab-btn ${activeTab === 'ticket' ? 'active' : ''}" data-collection-tab="ticket">
            <span>🎟️ 오리지날티켓</span>
            <span class="collection-tab-sub">${ticketDone}/150 · 영화/드라마</span>
          </button>
          <button type="button" class="collection-tab-btn ${activeTab === 'comic' ? 'active' : ''}" data-collection-tab="comic">
            <span>📚 만화책 / 특전</span>
            <span class="collection-tab-sub">${comicDone}/50 · 애니/코믹스</span>
          </button>
          <button type="button" class="collection-tab-btn ${activeTab === 'gamechip' ? 'active' : ''}" data-collection-tab="gamechip">
            <span>🎮 게임칩</span>
            <span class="collection-tab-sub">${gamechipDone}/25 · 게임</span>
          </button>
        </div>
      `;

      container.innerHTML = `
        ${headerHtml}
        <div class="ticket-binder-sheet">
          <div class="binder-sheet-meta" style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span id="collectionRangeLabel" class="binder-sheet-range">${rangeLabel}</span>
            ${comicVerHtml}
          </div>
          <div id="collectionSwipePager" class="collection-swipe-pager" data-pages="${meta.pages}" data-per-page="${meta.perPage}" data-prefix="${meta.prefix}" data-pad="${padLen}">
            ${pagesHtml}
          </div>
          ${dotsHtml}
        </div>
        ${bottomTabsHtml}
      `;

      const pagerEl = document.getElementById('collectionSwipePager');
      if (pagerEl) {
        if (curPage > 1) {
          pagerEl.scrollLeft = (curPage - 1) * pagerEl.clientWidth;
        }
        let scrollRaf = 0;
        pagerEl.addEventListener('scroll', () => {
          cancelAnimationFrame(scrollRaf);
          scrollRaf = requestAnimationFrame(() => {
            const w = pagerEl.clientWidth || 1;
            const pg = Math.min(meta.pages, Math.max(1, Math.round(pagerEl.scrollLeft / w) + 1));
            if (state.trophyPage !== pg) {
              state.trophyPage = pg;
              const sNo = (pg - 1) * meta.perPage + 1;
              const eNo = pg * meta.perPage;
              const lbl = document.getElementById('collectionRangeLabel');
              if (lbl) lbl.textContent = `${meta.prefix}${String(sNo).padStart(padLen, '0')} ~ ${meta.prefix}${String(eNo).padStart(padLen, '0')} (${pg}/${meta.pages}P)`;
              document.querySelectorAll('#collectionDotsRow .collection-dot').forEach((d, i) => {
                d.classList.toggle('active', i + 1 === pg);
              });
            }
          });
        }, { passive: true });
      }

      hydrateMiniTicketThumbnails();
    }
  }

  /* ===== CREATOR PROFILE DOSSIER ===== */
  function getCreatorPhotoCache() {
    try { return JSON.parse(localStorage.getItem(CREATOR_PHOTO_CACHE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }

  function saveCreatorPhotoCache(name, url) {
    if (!name || !url) return;
    try {
      const cache = getCreatorPhotoCache();
      cache[name] = url;
      localStorage.setItem(CREATOR_PHOTO_CACHE_KEY, JSON.stringify(cache));
    } catch (e) {}
  }

  async function fetchCreatorPhotoFromWiki(name) {
    const clean = String(name || '').split(',')[0].trim();
    if (!clean) return '';
    const endpoints = [
      `https://ko.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(clean)}&gsrlimit=3&prop=pageimages&piprop=thumbnail&pithumbsize=400`,
      `https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(clean)}&gsrlimit=3&prop=pageimages&piprop=thumbnail&pithumbsize=400`
    ];
    for (const url of endpoints) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const data = await res.json();
        const pages = data && data.query && data.query.pages ? Object.values(data.query.pages) : [];
        pages.sort((a, b) => (a.index || 99) - (b.index || 99));
        for (const p of pages) {
          const src = p && p.thumbnail && p.thumbnail.source;
          if (src) return src;
        }
      } catch (e) {}
    }
    return '';
  }

  function hydrateCreatorPortrait(name) {
    const box = document.getElementById('dossierPortraitBox');
    if (!box || box.dataset.creatorName !== name) return;
    const cache = getCreatorPhotoCache();
    if (cache[name]) return;
    fetchCreatorPhotoFromWiki(name).then(url => {
      if (!url) return;
      saveCreatorPhotoCache(name, url);
      const curBox = document.getElementById('dossierPortraitBox');
      if (!curBox || curBox.dataset.creatorName !== name) return;
      const monogram = escapeHtml((name || '?').replace(/\s+/g, '').slice(0, 2));
      curBox.innerHTML = `
        <img src="${escapeHtml(url)}" alt="${escapeHtml(name)}" loading="lazy"
             onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
        <div class="dossier-portrait-fallback" style="display:none;">${monogram}</div>
      `;
    });
  }

  function hydrateCreatorListAvatars(names) {
    const cache = getCreatorPhotoCache();
    (names || []).forEach(name => {
      if (cache[name] || (CREATOR_KNOWLEDGE[name] && CREATOR_KNOWLEDGE[name].photo)) return;
      fetchCreatorPhotoFromWiki(name).then(url => {
        if (!url) return;
        saveCreatorPhotoCache(name, url);
        document.querySelectorAll(`[data-creator-avatar="${CSS.escape(name)}"] .creator-avatar-img-wrap`).forEach(wrap => {
          wrap.innerHTML = `<img class="creator-avatar-img" src="${escapeHtml(url)}" alt="${escapeHtml(name)}" loading="lazy" onerror="this.remove();" />`;
        });
      });
    });
  }

  function buildCreatorPortraitHtml(name, info) {
    const monogram = escapeHtml((name || '?').replace(/\s+/g, '').slice(0, 2));
    const cache = getCreatorPhotoCache();
    const photoUrl = cache[name] || (info && info.photo) || '';
    if (photoUrl) {
      return `
        <div id="dossierPortraitBox" class="dossier-portrait" data-creator-name="${escapeHtml(name)}">
          <img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(name)}" loading="lazy"
               onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
          <div class="dossier-portrait-fallback" style="display:none;">${monogram}</div>
        </div>
      `;
    }
    return `<div id="dossierPortraitBox" class="dossier-portrait" data-creator-name="${escapeHtml(name)}"><div class="dossier-portrait-fallback">${monogram}</div></div>`;
  }

  const CREATOR_AI_CACHE_KEY = 'hobby_archive_creator_ai_v1';
  const creatorAiInflight = new Set();

  function getCreatorAiCache() {
    try { return JSON.parse(localStorage.getItem(CREATOR_AI_CACHE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }

  function saveCreatorAiCache(name, infoObj) {
    if (!name || !infoObj) return;
    try {
      const cache = getCreatorAiCache();
      cache[name] = infoObj;
      localStorage.setItem(CREATOR_AI_CACHE_KEY, JSON.stringify(cache));
    } catch (e) {}
  }

  async function ensureCreatorAiInfo(name, worksList) {
    const clean = String(name || '').trim();
    if (!clean) return null;
    if (CREATOR_KNOWLEDGE[clean]) return CREATOR_KNOWLEDGE[clean];
    const cached = getCreatorAiCache()[clean];
    if (cached && Array.isArray(cached.trivia) && cached.trivia.length) return cached;
    if (creatorAiInflight.has(clean)) return null;

    creatorAiInflight.add(clean);
    const sampleWorks = (worksList || []).slice(0, 5).map(w => w.title);
    const categoryHint = (worksList && worksList[0] && worksList[0].category) || 'movie';

    try {
      let infoObj = null;
      if (getProxyUrl()) {
        const res = await callCloudApi({
          action: 'getCreatorInfo',
          creatorName: clean,
          categoryHint: categoryHint,
          sampleWorks: sampleWorks
        });
        if (res && res.info && Array.isArray(res.info.trivia) && res.info.trivia.length) {
          infoObj = res.info;
        }
      } else if (getGeminiApiKey()) {
        const prompt = `크리에이터 "${clean}" (${categoryHint === 'book' ? '작가' : '감독/연출가'}, 관련 작품: ${JSON.stringify(sampleWorks)})의 프로필과 흥미로운 실제 여담 5개를 한국어로 JSON 반환하세요: {"role":"영화감독","origin":"국적 · 출생연도","genre":"대표 장르","bio":"2문장 인물 개요","trivia":["여담1","여담2","여담3","여담4","여담5"],"works":[{"title":"대표작1","year":"2020","reviews":[{"text":"작품 특징 한줄 요약","by":"AI"}]}]}`;
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(getGeminiApiKey())}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json', temperature: 0.5 }
          })
        });
        if (r.ok) {
          const j = await r.json();
          const parsed = JSON.parse(j?.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
          if (parsed && Array.isArray(parsed.trivia) && parsed.trivia.length) infoObj = parsed;
        }
      }

      if (infoObj) {
        saveCreatorAiCache(clean, infoObj);
        const modal = document.getElementById('creatorModal');
        const box = document.getElementById('dossierPortraitBox');
        if (modal && !modal.classList.contains('hidden') && box && box.dataset.creatorName === clean) {
          openCreatorDossier(clean);
        }
        return infoObj;
      }
    } catch (e) {
      console.error('ensureCreatorAiInfo error:', e);
    } finally {
      creatorAiInflight.delete(clean);
    }
    return null;
  }

  function prewarmNewCreatorsAi() {
    const map = {};
    (state.records || []).forEach(r => {
      if (r.status !== 'done') return;
      if (!['movie', 'drama', 'book', 'comic', 'anime'].includes(r.category)) return;
      const name = (r.creator || '').trim();
      if (!name) return;
      if (!map[name]) map[name] = [];
      map[name].push(r);
    });
    const aiCache = getCreatorAiCache();
    Object.entries(map).forEach(([name, works]) => {
      if (works.length >= 3 && !CREATOR_KNOWLEDGE[name] && !aiCache[name]) {
        ensureCreatorAiInfo(name, works);
      }
    });
  }

  function openCreatorDossier(name) {
    const myWorks = state.records.filter(r => r.status === 'done' && (r.creator || '').trim() === name);
    const rated = myWorks.map(calcScore).filter(v => v > 0);
    const avg = rated.length ? Math.round(rated.reduce((a, b) => a + b, 0) / rated.length) : 0;
    const catMap = { movie: '영화', drama: '드라마', game: '게임', book: '책', comic: '코믹스', anime: '애니' };

    const aiCached = getCreatorAiCache()[name];
    const isFetchingAi = !CREATOR_KNOWLEDGE[name] && !aiCached;

    const info = CREATOR_KNOWLEDGE[name] || aiCached || {
      role: myWorks[0]?.category === 'comic' ? '만화가' : (myWorks[0]?.category === 'book' ? '작가' : '감독 · 크리에이터'),
      origin: '아카이브 등록 크리에이터',
      genre: catMap[myWorks[0]?.category] || '드라마 · 픽션',
      bio: isFetchingAi
        ? `⏳ ${name}의 인물 개요와 여담 5개를 불러오는 중입니다...`
        : `나의 아카이브에 총 ${myWorks.length}편의 작품이 기록된 주요 크리에이터입니다.`,
      trivia: [
        isFetchingAi
          ? `⏳ ${name}의 실제 비하인드 여담 5개를 생성해 저장하는 중입니다...`
          : `내 아카이브에서 평균 ${avg}점을 기록하며 꾸준한 작품 완성도를 보여주고 있습니다.`
      ],
      works: myWorks.slice(0, 3).map(w => ({
        title: w.title,
        year: (w.date || '2026').slice(0, 4),
        reviews: [{ text: w.review || '내 아카이브에 기록된 작품', by: 'AI' }],
        rt: w.rt,
        meta: w.meta
      }))
    };

    const now = new Date();
    const dayIndex = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    const nameSeed = Array.from(name).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const triviaPool = Array.isArray(info.trivia) && info.trivia.length ? info.trivia : [info.bio];
    const dailyTrivia = triviaPool[(dayIndex + nameSeed) % triviaPool.length];

    const worksListHtml = (info.works || []).map((w, wIdx) => {
      const pills = [];
      if (w.rt) pills.push(`<span class="critic-pill cp-rt">🍅 ${w.rt}%</span>`);
      if (w.meta) pills.push(`<span class="critic-pill cp-meta">M ${w.meta}</span>`);
      if (w.ldj) pills.push(`<span class="critic-pill cp-ldj">이동진 ★${Number(w.ldj).toFixed(1)}</span>`);
      if (w.pps) pills.push(`<span class="critic-pill cp-pps">박평식 ★${Number(w.pps).toFixed(1)}</span>`);

      const reviewPool = (w.reviews && w.reviews.length) ? w.reviews : [{ text: '내 아카이브에 기록된 주요 작품', by: 'AI' }];
      const pickedReview = reviewPool[(dayIndex + nameSeed + wIdx * 7) % reviewPool.length];
      const criticSuffix = (pickedReview.by === '박평식' || pickedReview.by === '이동진')
        ? `<span style="font-size: calc(1em - 2px); color: inherit;"> - ${escapeHtml(pickedReview.by)}</span>`
        : '';

      return `
        <div class="dossier-work-item">
          <div style="min-width:0;flex:1;">
            <div style="font-size:13px;font-weight:800;">${escapeHtml(w.title)}</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;line-height:1.45;">${escapeHtml(pickedReview.text)}${criticSuffix}</div>
            ${pills.length ? `<div class="critic-pill-row">${pills.join('')}</div>` : ''}
          </div>
          <span style="padding:3px 8px;border-radius:999px;background:var(--bg-card);font-size:11px;font-weight:800;color:var(--accent);flex-shrink:0;">${escapeHtml(w.year)}</span>
        </div>
      `;
    }).join('');

    const myChipsHtml = myWorks.map(w => {
      const sc = calcScore(w);
      return `<span style="padding:5px 10px;border-radius:999px;background:var(--bg-card);font-size:11.5px;font-weight:800;">${escapeHtml(w.title)} · ${sc > 0 ? sc : '-'}점</span>`;
    }).join('');

    document.getElementById('creatorModalBody').innerHTML = `
      <div class="dossier-hero">
        ${buildCreatorPortraitHtml(name, info)}
        <div class="dossier-meta">
          <span class="dossier-role-tag">${escapeHtml(info.role)}</span>
          <div class="dossier-name">${escapeHtml(name)}</div>
          <div class="dossier-sub">${escapeHtml(info.origin)}</div>
        </div>
      </div>
      <div class="dossier-stats">
        <div class="dossier-stat-box"><div class="dossier-stat-val">${avg}점</div><div class="dossier-stat-lbl">내 평균 평점</div></div>
        <div class="dossier-stat-box"><div class="dossier-stat-val">${myWorks.length}편</div><div class="dossier-stat-lbl">아카이브 수</div></div>
        <div class="dossier-stat-box"><div class="dossier-stat-val" style="font-size:12px;line-height:1.3;">${escapeHtml(info.genre)}</div><div class="dossier-stat-lbl">대표 장르</div></div>
      </div>
      <div class="dossier-box">
        <div class="dossier-box-title">개요</div>
        <div style="font-size:12.5px;line-height:1.55;color:var(--text-main);">${escapeHtml(info.bio)}</div>
      </div>
      <div class="trivia-box">
        <div class="trivia-box-head">💡 오늘의 여담</div>
        <div style="font-size:12px;line-height:1.5;color:var(--text-main);">${escapeHtml(dailyTrivia)}</div>
      </div>
      <div class="dossier-box">
        <div class="dossier-box-title">🏆 주요 대표작 & 필모그래피</div>
        ${worksListHtml}
      </div>
      <div class="dossier-box" style="margin-bottom:0;">
        <div class="dossier-box-title">📚 내 아카이브 기록</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${myChipsHtml}</div>
      </div>
    `;
    openModal('creatorModal');
    hydrateCreatorPortrait(name);
    if (isFetchingAi) {
      ensureCreatorAiInfo(name, myWorks);
    }
  }

  /* ===== DAILY AUTO-ROTATION & PINNED UNIVERSE ENGINE ===== */
  function getLocalTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getGeminiApiKey() {
    try { return (localStorage.getItem(GEMINI_KEY_STORAGE) || '').trim(); } catch (e) { return ''; }
  }

  function updateAiEngineBadge() {
    const hasAi = hasAiCapability();
    const badge = document.getElementById('aiEngineBadge');
    if (badge) {
      badge.textContent = hasAi ? 'Gemini AI · 1일 1회 맞춤' : '매일 자동 갱신';
      badge.classList.toggle('live', hasAi);
    }
    const statusEl = document.getElementById('geminiKeyStatus');
    if (statusEl) {
      if (getGeminiApiKey()) {
        statusEl.textContent = '✓ 로컬+서버 연결됨';
        statusEl.style.color = '#059669';
      } else if (state.cloudUser) {
        statusEl.textContent = '✓ 공용 서버 키 사용 중';
        statusEl.style.color = '#059669';
      } else {
        statusEl.textContent = '서버 속성 사용';
        statusEl.style.color = 'var(--text-muted)';
      }
    }
  }

  function matchRecordsForTheme(themeObj) {
    const titleSet = new Set((themeObj.matchedTitles || []).map(t => normalizeTitleKey(t)));
    const kws = (themeObj.keywords || []).map(k => String(k).toLowerCase());
    return state.records.filter(r => {
      if (r.status !== 'done') return false;
      if (titleSet.size && titleSet.has(normalizeTitleKey(r.title))) return true;
      if (kws.length) {
        const hay = `${r.title || ''} ${r.creator || ''} ${r.review || ''} ${r.memo || ''}`.toLowerCase();
        return kws.some(k => k && hay.includes(k));
      }
      return false;
    });
  }

  function enforceOnePerCategory(recs) {
    const cats = ['game', 'drama', 'movie', 'book'];
    const defaults = {
      game: { cat: 'game', title: '아우터 와일즈', creator: '모비우스 디지털', match: 94, ott: 'Steam', meta: 85, review: '탐험의 본질적 즐거움을 담은 인디 명작.' },
      drama: { cat: 'drama', title: '세브란스: 단절', creator: '벤 스틸러', match: 95, ott: 'Apple TV+', rt: 97, meta: 86, review: '기발한 설정과 서스펜스가 돋보이는 화제작.' },
      movie: { cat: 'movie', title: '컨택트', creator: '드니 빌뇌브', match: 96, ott: '넷플릭스', rt: 94, meta: 81, review: '깊은 여운을 남기는 웰메이드 시네마.' },
      book: { cat: 'book', title: '네 인생의 이야기', creator: '테드 창', match: 95, ott: '종이책', aladin: 9.5, review: '사유의 지평을 넓혀주는 대표 작품집.' }
    };
    const arr = Array.isArray(recs) ? recs : [];
    return cats.map(c => {
      const found = arr.find(item => item && item.cat === c && item.title);
      if (found) {
        return {
          cat: c,
          title: String(found.title),
          creator: String(found.creator || ''),
          match: Number(found.match) || 95,
          ott: String(found.ott || (c === 'game' ? 'Steam' : c === 'book' ? '종이책' : '넷플릭스')),
          rt: found.rt ?? null,
          meta: found.meta ?? null,
          aladin: found.aladin ?? null,
          review: String(found.review || 'AI가 엄선한 이 테마의 대표 추천작입니다.')
        };
      }
      return defaults[c];
    });
  }

  function loadPinnedThemes() {
    try {
      const raw = localStorage.getItem(AI_PINNED_STORAGE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.pinnedThemes = parsed.slice(0, 5).map(t => ({
            ...t,
            recommendations: enforceOnePerCategory(t.recommendations)
          }));
          return;
        }
      }
    } catch (e) {}
    state.pinnedThemes = [];
  }

  function savePinnedThemes() {
    try {
      localStorage.setItem(AI_PINNED_STORAGE, JSON.stringify(state.pinnedThemes.slice(0, 5)));
    } catch (e) {}
  }

  function isThemePinned(themeId) {
    return state.pinnedThemes.some(p => p.id === themeId);
  }

  function togglePinTheme(themeId) {
    const idx = state.pinnedThemes.findIndex(p => p.id === themeId);
    if (idx >= 0) {
      state.pinnedThemes.splice(idx, 1);
      savePinnedThemes();
      showToast('📌 고정이 해제되었습니다. 내일 새 유니버스로 바뀝니다.');
    } else {
      if (state.pinnedThemes.length >= 5) {
        showToast('최대 5개까지 고정할 수 있습니다.');
        return;
      }
      const target = state.displayedAiThemes.find(t => t.id === themeId)
        || state.aiThemePool.find(t => t.id === themeId);
      if (!target) return;
      state.pinnedThemes.push({
        ...target,
        recommendations: enforceOnePerCategory(target.recommendations)
      });
      savePinnedThemes();
      showToast('📌 유니버스가 고정되었습니다. 내일도 유지됩니다!');
    }
    if (state.activeThemeDetail && state.activeThemeDetail.id === themeId) {
      renderThemeDetailModal();
    }
    if (state.tab === 'taste') renderTasteBoard();
  }

  function saveDailyThemesState(dateKey, themes, geminiDate) {
    try {
      localStorage.setItem(AI_DAILY_STORAGE, JSON.stringify({
        date: dateKey,
        themes: themes.slice(0, 5),
        geminiDate: geminiDate || ''
      }));
    } catch (e) {}
  }

  function loadDailyThemesState() {
    try {
      const raw = localStorage.getItem(AI_DAILY_STORAGE);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return null;
  }

  function buildDailyFiveThemes(pool, prevThemes) {
    const pinned = state.pinnedThemes.slice(0, 5);
    const pinnedIdSet = new Set(pinned.map(p => p.id));
    const pinnedTitleSet = new Set(pinned.map(p => normalizeTitleKey(p.title)));
    const prevIdSet = new Set((prevThemes || []).map(p => p.id));

    const candidates = (pool || []).filter(t =>
      t && !pinnedIdSet.has(t.id) && !pinnedTitleSet.has(normalizeTitleKey(t.title))
    );

    const shuffle = arr => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    const freshMatched = [];
    const freshOther = [];
    const repeatPool = [];
    candidates.forEach(t => {
      const hasMatch = matchRecordsForTheme(t).length > 0;
      if (prevIdSet.has(t.id)) {
        repeatPool.push(t);
      } else if (hasMatch) {
        freshMatched.push(t);
      } else {
        freshOther.push(t);
      }
    });

    const ordered = [...shuffle(freshMatched), ...shuffle(freshOther), ...shuffle(repeatPool)];
    const needed = Math.max(0, 5 - pinned.length);
    return [...pinned, ...ordered.slice(0, needed)];
  }

  function loadAiThemes() {
    loadPinnedThemes();

    let loadedPool = null;
    try {
      const raw = localStorage.getItem(AI_THEMES_STORAGE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) {
          loadedPool = parsed.map((t, idx) => ({
            ...t,
            id: t.id || `ai_theme_${idx}`,
            recommendations: enforceOnePerCategory(t.recommendations)
          }));
        }
      }
    } catch (e) {}

    state.aiThemePool = loadedPool || FALLBACK_AI_THEMES.map(t => ({
      ...t,
      recommendations: enforceOnePerCategory(t.recommendations)
    }));

    const today = getLocalTodayKey();
    const savedDaily = loadDailyThemesState();
    const hasAi = hasAiCapability();

    if (savedDaily && savedDaily.date === today && Array.isArray(savedDaily.themes) && savedDaily.themes.length) {
      state.displayedAiThemes = savedDaily.themes.slice(0, 5).map(t => ({
        ...t,
        recommendations: enforceOnePerCategory(t.recommendations)
      }));
      if (hasAi && savedDaily.geminiDate !== today && state.pinnedThemes.length < 5) {
        runDailyGeminiRefresh(today);
      }
      return;
    }

    const prevThemes = savedDaily && Array.isArray(savedDaily.themes) ? savedDaily.themes : [];
    state.displayedAiThemes = buildDailyFiveThemes(state.aiThemePool, prevThemes);
    saveDailyThemesState(today, state.displayedAiThemes, savedDaily ? savedDaily.geminiDate : '');

    if (hasAi && state.pinnedThemes.length < 5) {
      runDailyGeminiRefresh(today);
    }
  }

  async function runDailyGeminiRefresh(todayKey) {
    const apiKey = getGeminiApiKey();
    const doneRecords = state.records.filter(r => r.status === 'done');
    if ((!state.cloudUser && !apiKey) || !doneRecords.length || state.isAnalyzingAi) return;

    state.isAnalyzingAi = true;
    if (state.tab === 'taste') renderTasteBoard();

    const summaryRecords = doneRecords.slice(0, 60).map(r => ({
      title: r.title,
      category: r.category,
      creator: r.creator,
      status: r.status,
      myRating: r.myRating,
      sentiment: r.sentiment,
      review: r.review
    }));

    const pinnedTitles = state.pinnedThemes.map(p => p.title);

    try {
      let list = [];
      if (state.cloudUser) {
        const srv = await callCloudApi({
          action: 'generateDailyThemes',
          userId: state.cloudUser.userId,
          pin: state.cloudUser.pin,
          todayKey: todayKey,
          records: summaryRecords,
          pinnedTitles: pinnedTitles
        });
        list = Array.isArray(srv.themes) ? srv.themes : [];
      } else if (apiKey) {
        const prompt = `당신은 영화·드라마·게임·책 큐레이션 AI입니다.
아래 사용자의 취미 아카이브 기록을 분석해, 서로 다른 매력의 유니버스(취향 테마) 10개를 생성하세요.
[규칙]
1. 각 테마는 반드시 사용자의 기록 중 최소 1개 이상과 연결되어야 하며, matchedTitles 배열에 실제 기록된 작품 제목을 정확히 넣으세요.
2. 이미 고정된 테마(${JSON.stringify(pinnedTitles)})와 중복되지 않는 새로운 관점의 테마로 구성하세요.
3. 각 테마의 recommendations 배열에는 AI가 생각할 때 이 취향에 가장 잘 맞는 추천작을 **게임(game) 1개, 드라마(drama) 1개, 영화(movie) 1개, 책(book) 1개** 순서대로 정확히 4개만 넣으세요. (사용자가 이미 기록한 작품은 추천에서 제외)
4. 모든 텍스트는 자연스러운 한국어로 작성하세요.

[반환 JSON 스키마]
{
  "themes": [
    {
      "emoji": "🚀",
      "title": "테마 제목 (15자 이내)",
      "description": "이 테마를 좋아하는 이유 분석 코멘트 (2문장)",
      "matchedTitles": ["기록된 작품명1", "기록된 작품명2"],
      "recommendations": [
        { "cat": "game", "title": "게임명", "creator": "개발사", "match": 97, "ott": "Steam", "meta": 90, "review": "추천 한줄평" },
        { "cat": "drama", "title": "드라마명", "creator": "연출/제작", "match": 96, "ott": "넷플릭스", "rt": 95, "meta": 85, "review": "추천 한줄평" },
        { "cat": "movie", "title": "영화명", "creator": "감독", "match": 98, "ott": "쿠팡플레이", "rt": 94, "meta": 88, "review": "추천 한줄평" },
        { "cat": "book", "title": "책 제목", "creator": "작가", "match": 95, "ott": "종이책", "aladin": 9.4, "review": "추천 한줄평" }
      ]
    }
  ]
}

[사용자 기록 데이터]
${JSON.stringify(summaryRecords)}`;

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(apiKey)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.85
            }
          })
        });

        if (!res.ok) throw new Error(`API 오류 (${res.status})`);
        const json = await res.json();
        const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const parsed = JSON.parse(rawText);
        list = Array.isArray(parsed.themes) ? parsed.themes : [];
      }

      if (!list.length) throw new Error('생성된 테마가 비어 있습니다.');

      state.aiThemePool = list.map((t, idx) => ({
        id: `gemini_theme_${todayKey}_${idx}`,
        emoji: t.emoji || '✨',
        title: String(t.title || `유니버스 ${idx + 1}`),
        description: String(t.description || '기록된 작품들의 공통된 서사와 분위기를 AI가 분석한 맞춤 유니버스입니다.'),
        matchedTitles: Array.isArray(t.matchedTitles) ? t.matchedTitles : [],
        keywords: [],
        recommendations: enforceOnePerCategory(t.recommendations)
      }));

      try {
        localStorage.setItem(AI_THEMES_STORAGE, JSON.stringify(state.aiThemePool));
      } catch (e) {}

      state.displayedAiThemes = buildDailyFiveThemes(state.aiThemePool, []);
      saveDailyThemesState(todayKey, state.displayedAiThemes, todayKey);
      showToast('✨ 오늘의 AI 맞춤 유니버스 5개가 업데이트되었습니다!');
    } catch (err) {
      console.error(err);
    } finally {
      state.isAnalyzingAi = false;
      if (state.tab === 'taste') renderTasteBoard();
    }
  }

  /* ===== RENDER TASTE BOARD ===== */
  function renderTasteBoard() {
    document.querySelectorAll('[data-taste-subtab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tasteSubtab === state.tasteSubtab);
    });

    document.getElementById('tasteThemesSection').classList.toggle('hidden', state.tasteSubtab !== 'themes');
    document.getElementById('tasteStampbookSection').classList.toggle('hidden', state.tasteSubtab !== 'stampbook');

    if (state.tasteSubtab === 'themes') {
      updateAiEngineBadge();
      const subEl = document.getElementById('tasteSubtitle');
      if (subEl) {
        subEl.textContent = state.isAnalyzingAi
          ? '⏳ 오늘의 유니버스를 Gemini AI가 생성하고 있어요...'
          : '매일 새로운 유니버스 5개를 추천해요 · 원하는 테마는 📌 고정';
      }

      if (!state.displayedAiThemes.length) {
        state.displayedAiThemes = buildDailyFiveThemes(state.aiThemePool, []);
      }

      const grid = document.getElementById('themeGrid');
      const themesToShow = state.displayedAiThemes.slice(0, 5);
      if (!themesToShow.length) {
        grid.innerHTML = `<div class="empty-state">기록이 쌓이면 AI가 자동으로 취향보드를 구성합니다.</div>`;
        return;
      }

      grid.innerHTML = themesToShow.map((t, idx) => {
        const matched = matchRecordsForTheme(t);
        const tintCls = `theme-tint-${idx % 6}`;
        const recs = enforceOnePerCategory(t.recommendations);
        const pinned = isThemePinned(t.id);

        const posterSources = [
          ...matched.map(r => ({ title: r.title, category: r.category, poster: r.poster || '', fallbackPoster: r.fallbackPoster || '' })),
          ...recs.map(r => ({ title: r.title, category: r.cat, poster: '' }))
        ].slice(0, 3);

        const postersHtml = posterSources.map((p, pIdx) => {
          const [c1, c2] = getPalette(p);
          return `
            <div class="fanned-poster-card pos-${pIdx}" style="background:linear-gradient(150deg, ${c1}, ${c2});">
              ${p.poster ? `${buildPosterImgTag(p, 'card-poster-img', '')}<div class="poster-overlay"></div>` : ''}
              <span class="fanned-poster-title">${escapeHtml(p.title)}</span>
            </div>
          `;
        }).join('');

        return `
          <div role="button" tabindex="0" class="modern-theme-card ${tintCls} ${pinned ? 'pinned' : ''}" data-theme-id="${escapeHtml(t.id)}">
            <div class="modern-theme-left">
              <div class="modern-theme-title">${escapeHtml(t.title)} ${t.emoji || '✨'}</div>
              <div class="modern-theme-meta-row">
                <span class="modern-theme-pill">${matched.length}개 작품 · 추천 4개</span>
                <button type="button" class="theme-pin-btn ${pinned ? 'pinned' : ''}" data-pin-theme-id="${escapeHtml(t.id)}" title="${pinned ? '고정 해제' : '이 테마 고정하기'}">${pinned ? '📌 고정됨' : '📌 고정'}</button>
              </div>
              <div class="modern-theme-link">추천 작품 보기 →</div>
            </div>
            <div class="fanned-posters">${postersHtml}</div>
          </div>
        `;
      }).join('');
      return;
    }

    const allChallenges = evaluateStampbookChallenges(false);
    const inProgressList = allChallenges
      .filter(c => c.collectedCount >= 2 && !c.isComplete)
      .sort((a, b) => b.pct - a.pct || a.remaining - b.remaining);
    const completedCount = allChallenges.filter(c => c.isComplete).length;

    document.getElementById('stampSummaryRow').innerHTML = `
      <span class="stamp-summary-count">진행 중인 챌린지 ${inProgressList.length}개</span>
      <button type="button" class="stamp-trophy-link" id="goTrophyTabBtn">🎟️ 획득한 수집품 ${completedCount}개 보기 ›</button>
    `;

    const listEl = document.getElementById('stampbookList');
    if (!inProgressList.length) {
      listEl.innerHTML = `<div class="empty-state">진행 중인 챌린지가 없습니다.<br />작품을 2편 이상 완료로 기록하면 챌린지가 자동으로 공개됩니다!</div>`;
      return;
    }

    listEl.innerHTML = inProgressList.map(c => {
      const footerText = `✨ ${c.remaining}작품 더 수집 시 [${escapeHtml(c.badge)}] 배지 획득!`;

      const slotsHtml = c.slots.map(s => {
        if (s.collected && s.record) {
          const [c1, c2] = getPalette(s.record);
          const sc = calcScore(s.record);
          const sealLabel = sc > 0 ? `${sc}점<br/>CLEAR` : 'CLEAR';
          return `
            <div class="stamp-slot collected" style="background:linear-gradient(145deg, ${c1}, ${c2});">
              ${s.record.poster ? `${buildPosterImgTag(s.record, 'card-poster-img', '')}<div class="poster-overlay"></div>` : ''}
              <span class="clear-seal">${sealLabel}</span>
              <div>
                <div class="stamp-slot-name">${escapeHtml(s.title)}</div>
                ${s.year ? `<div style="font-size:9.5px;color:rgba(255,255,255,0.78);margin-top:2px;">(${escapeHtml(s.year)})</div>` : ''}
              </div>
            </div>
          `;
        }

        if (c.isHidden) {
          return `
            <button type="button" class="stamp-slot hidden-locked" data-hidden-locked="1" title="관람완료시 해금됩니다">
              <span style="font-size:17px;">🔒</span>
              <span style="font-size:12px;font-weight:900;">???</span>
            </button>
          `;
        }

        if (s.isWish) {
          return `
            <button type="button" class="stamp-slot wish-added" data-stamp-unwish-title="${escapeHtml(s.title)}" title="터치하여 위시리스트 취소">
              <span style="font-size:15px;font-weight:900;">✓</span>
              <span style="font-size:11px;font-weight:800;line-height:1.3;word-break:keep-all;">위시리스트<br/>담기완료</span>
            </button>
          `;
        }

        if (s.isInProgress) {
          return `
            <div class="stamp-slot in-progress-slot">
              <span style="font-size:10.5px;font-weight:800;">▶ 진행 중</span>
              <span class="stamp-slot-name">${escapeHtml(s.title)}</span>
            </div>
          `;
        }

        return `
          <button type="button" class="stamp-slot locked" data-stamp-wish-title="${escapeHtml(s.title)}" data-stamp-wish-cat="${escapeHtml(c.category)}" title="터치하여 위시리스트에 담기">
            <span style="font-size:16px;">🔒</span>
            <span class="stamp-slot-name" style="color:var(--text-sub);">${escapeHtml(s.title)}</span>
            ${s.year ? `<span style="font-size:9.5px;color:var(--text-muted);">(${escapeHtml(s.year)})</span>` : ''}
          </button>
        `;
      }).join('');

      return `
        <div class="stamp-card ${c.isHidden ? 'hidden-challenge' : ''}">
          <div class="stamp-card-head">
            <div class="stamp-card-title">
              <span>${c.emoji}</span>
              <span>${escapeHtml(c.title)}</span>
              ${c.isHidden ? '<span class="hidden-pill-tag">히든</span>' : ''}
            </div>
            <span class="stamp-card-progress">${c.totalCount}개 중 ${c.collectedCount}개 수집 · 달성률 ${c.pct}%</span>
          </div>
          <div class="stamp-bar-track">
            <div class="stamp-bar-fill" style="width:${c.pct}%;"></div>
          </div>
          <div class="stamp-slots-grid">${slotsHtml}</div>
          <div class="stamp-card-footer">
            <span>${footerText}</span>
          </div>
        </div>
      `;
    }).join('');
  }

  function openRecModal(themeId, initialTab) {
    const themeObj = state.displayedAiThemes.find(t => t.id === themeId)
      || state.aiThemePool.find(t => t.id === themeId)
      || FALLBACK_AI_THEMES[0];
    if (!themeObj) return;

    state.activeThemeDetail = themeObj;
    const matched = matchRecordsForTheme(themeObj);
    state.themeModalTab = initialTab || (matched.length ? 'recorded' : 'recommended');
    renderThemeDetailModal();
    openModal('recModal');
  }

  function renderThemeDetailModal() {
    const themeObj = state.activeThemeDetail;
    if (!themeObj) return;

    const matched = matchRecordsForTheme(themeObj);
    const recs = enforceOnePerCategory(themeObj.recommendations);

    const pinned = isThemePinned(themeObj.id);
    document.getElementById('recThemePill').textContent = `유니버스 ${themeObj.emoji || '✨'}`;
    document.getElementById('recModalTitle').textContent = themeObj.title;
    document.getElementById('recAiInsight').textContent = themeObj.description || '기록된 작품들의 분위기와 서사를 AI가 분석한 맞춤형 취향 테마입니다.';

    const modalPinBtn = document.getElementById('recModalPinBtn');
    if (modalPinBtn) {
      modalPinBtn.textContent = pinned ? '📌 고정됨' : '📌 고정';
      modalPinBtn.classList.toggle('pinned', pinned);
    }

    const tabRecBtn = document.getElementById('tabRecordedBtn');
    const tabRecommBtn = document.getElementById('tabRecommendedBtn');
    tabRecBtn.textContent = '내 기록한 작품';
    tabRecommBtn.textContent = '추천 작품';
    tabRecBtn.classList.toggle('active', state.themeModalTab === 'recorded');
    tabRecommBtn.classList.toggle('active', state.themeModalTab === 'recommended');

    const bodyEl = document.getElementById('recModalBody');
    if (state.themeModalTab === 'recorded') {
      if (!matched.length) {
        bodyEl.innerHTML = `<div class="empty-state" style="padding:28px 14px;">이 테마에 연결된 내 기록 작품이 아직 없습니다.<br />우측 <b>AI 추천 작품</b> 탭에서 추천작을 담아보세요!</div>`;
        return;
      }
      bodyEl.innerHTML = `<div class="recorded-mini-grid">` + matched.map(r => {
        const [c1, c2] = getPalette(r);
        const sent = SENTIMENTS.find(s => s.id === r.sentiment);
        const ratingStr = r.myRating > 0 ? `★ ${Number(r.myRating).toFixed(1)}` : `${calcScore(r) || '-'}점`;
        return `
          <div class="recorded-mini-card">
            <div class="recorded-mini-poster" style="background:linear-gradient(150deg, ${c1}, ${c2});">
              ${r.poster ? `${buildPosterImgTag(r, 'card-poster-img', '')}<div class="poster-overlay"></div>` : ''}
              <span>${escapeHtml(r.title)}</span>
            </div>
            <div style="min-width:0;flex:1;">
              <div style="font-size:12.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(r.title)}</div>
              <div style="font-size:11px;font-weight:800;color:#D97706;margin-top:2px;">${ratingStr}</div>
              ${sent ? `<span class="sentiment-sticker ${sent.cls}" style="display:inline-block;margin-top:4px;font-size:9.5px;padding:2px 6px;">${sent.label}</span>` : ''}
              <div style="font-size:10px;color:var(--text-muted);margin-top:3px;">${(r.date || '').replace(/-/g, '.')}</div>
            </div>
          </div>
        `;
      }).join('') + `</div>`;
    } else {
      bodyEl.innerHTML = recs.map((item, idx) => {
        const exists = state.records.some(r => normalizeTitleKey(r.title) === normalizeTitleKey(item.title));
        const catLabel = CATEGORIES.find(c => c.id === item.cat)?.label || '';
        return `
          <div class="rec-item">
            <div style="min-width:0;">
              <div class="rec-badge-row">
                <span class="rec-ott" style="background:var(--accent-soft);color:var(--accent-text);border:none;">${catLabel}</span>
                <span class="rec-match">추천도 ${item.match}%</span>
                <span class="rec-ott">${escapeHtml(item.ott)}</span>
              </div>
              <div style="font-size:14px;font-weight:800;">${escapeHtml(item.title)}</div>
              <div style="font-size:11px;color:var(--text-sub);margin-top:1px;">${escapeHtml(item.creator || '')}</div>
              <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;line-height:1.4;">${escapeHtml(item.review)}</div>
            </div>
            <button type="button" class="rec-add-btn ${exists ? 'added' : ''}" data-rec-idx="${idx}" ${exists ? 'disabled' : ''}>
              ${exists ? '담김 ✓' : '+ 위시리스트'}
            </button>
          </div>
        `;
      }).join('');
    }
  }

  /* ===== OST PLAYER ===== */
  function sendYtCommand(iframe, funcName) {
    if (!iframe || !iframe.contentWindow) return;
    try {
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: funcName, args: '' }),
        '*'
      );
    } catch (e) {}
  }

  function playOst(id) {
    const rec = state.records.find(r => r.id === id);
    if (!rec) return;
    const ytId = extractYtId(rec.ostUrl);
    if (state.ostActiveId === id) {
      state.ostIsPlaying = !state.ostIsPlaying;
    } else {
      state.ostActiveId = id;
      state.ostIsPlaying = true;
      if (!ytId) {
        state.ostExpanded = true;
      }
    }
    renderOstPlayer();
    renderHome();
  }

  function renderOstPlayer() {
    const bar = document.getElementById('miniPlayerBar');
    const modal = document.getElementById('ostModal');
    const iframe = document.getElementById('ostIframe');
    const rec = state.records.find(r => r.id === state.ostActiveId);
    if (!rec) {
      bar.classList.remove('show');
      document.body.classList.remove('has-mini-player');
      if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('ost-bg-mode');
      }
      if (iframe) {
        iframe.src = '';
        iframe.dataset.ytId = '';
      }
      return;
    }
    const trackName = rec.ostTitle || `${rec.title} OST`;
    document.getElementById('miniPlayerTitle').textContent = trackName;
    document.getElementById('miniPlayerSub').textContent = `${rec.title} OST`;
    document.getElementById('miniToggleBtn').innerHTML = state.ostIsPlaying
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"></polygon></svg>`;

    document.getElementById('ostModalHeader').textContent = `🎧 지금 재생 중 · ${rec.title}`;
    document.getElementById('ostTrackName').textContent = trackName;
    document.getElementById('ostTrackSub').textContent = `${rec.creator || ''} · ${rec.title} OST`;

    const ytId = extractYtId(rec.ostUrl);
    const videoWrap = document.getElementById('ostVideoWrap');
    const noLinkBox = document.getElementById('ostNoLinkBox');

    if (ytId) {
      videoWrap.classList.remove('hidden');
      noLinkBox.classList.add('hidden');
      const targetSrc = `https://www.youtube.com/embed/${ytId}?autoplay=${state.ostIsPlaying ? 1 : 0}&playsinline=1&enablejsapi=1&rel=0`;
      if (iframe.dataset.ytId !== ytId) {
        iframe.dataset.ytId = ytId;
        iframe.src = targetSrc;
      } else {
        sendYtCommand(iframe, state.ostIsPlaying ? 'playVideo' : 'pauseVideo');
      }
    } else {
      videoWrap.classList.add('hidden');
      noLinkBox.classList.remove('hidden');
      iframe.src = '';
      iframe.dataset.ytId = '';
    }

    const showMini = !state.ostExpanded;
    bar.classList.toggle('show', showMini);
    document.body.classList.toggle('has-mini-player', showMini);

    if (modal) {
      if (state.ostExpanded) {
        modal.classList.remove('hidden', 'ost-bg-mode');
      } else if (ytId) {
        modal.classList.remove('hidden');
        modal.classList.add('ost-bg-mode');
      } else {
        modal.classList.add('hidden');
        modal.classList.remove('ost-bg-mode');
      }
    }
  }

  function getProxyUrl() {
    try {
      const saved = (localStorage.getItem(PROXY_URL_STORAGE) || '').trim();
      if (!saved || saved.includes('AKfycbwLZjleO3p7E0uPptPT87FhkWzM72isvuoHcyauRg313qVHWuRRh1UgeWP_076jab1DUw')) {
        if (saved) localStorage.removeItem(PROXY_URL_STORAGE);
        return DEFAULT_PROXY_URL;
      }
      return saved;
    } catch (e) {
      return DEFAULT_PROXY_URL;
    }
  }

  function updateProxyUrlStatus() {
    const el = document.getElementById('proxyUrlStatus');
    if (!el) return;
    const url = getProxyUrl();
    el.textContent = url ? '✓ 연결됨' : '미설정';
    el.style.color = url ? '#059669' : 'var(--text-muted)';
  }

  function updatePosterPreviewUI(url, statusText) {
    const img = document.getElementById('fPosterPreview');
    const ph = document.getElementById('fPosterPlaceholder');
    const st = document.getElementById('fAutoFetchStatus');
    const raw = (url || '').trim();
    const upgraded = upgradePosterUrl(raw);
    state.form.poster = upgraded;
    if (img && ph) {
      if (state.form.poster) {
        img.onerror = function () {
          const fb = state.form.fallbackPoster || (raw !== upgraded ? raw : '');
          if (fb && this.src !== fb) {
            this.onerror = null;
            this.src = fb;
          }
        };
        img.src = state.form.poster;
        img.classList.remove('hidden');
        ph.classList.add('hidden');
      } else {
        img.onerror = null;
        img.src = '';
        img.classList.add('hidden');
        ph.classList.remove('hidden');
      }
    }
    if (st && statusText) st.textContent = statusText;
  }

  function applyFetchedCandidate(item) {
    if (!item) return;
    const cat = state.form.category;
    if (item.title) document.getElementById('fTitle').value = item.title;
    if (item.creator) document.getElementById('fCreator').value = item.creator;
    if (item.year) {
      const curDate = document.getElementById('fDate').value || '2026-12-31';
      const rest = curDate.slice(4) || '-01-01';
      document.getElementById('fDate').value = `${item.year}${rest}`;
    }
    if (item.total && (cat === 'drama' || cat === 'anime' || cat === 'book' || cat === 'comic')) {
      document.getElementById('fTotal').value = item.total;
    }
    if (cat === 'movie' || cat === 'drama') {
      if (typeof item.rt === 'number') document.getElementById('fRt').value = item.rt;
      if (typeof item.meta === 'number') document.getElementById('fMeta').value = item.meta;
    } else if (cat === 'game') {
      if (typeof item.meta === 'number') document.getElementById('fMetaGame').value = item.meta;
    } else if (cat === 'book') {
      if (typeof item.kyobo === 'number') document.getElementById('fKyobo').value = item.kyobo;
      if (typeof item.aladin === 'number') document.getElementById('fAladin').value = item.aladin;
    } else if (cat === 'comic') {
      state.form.comicMeta = {
        author: item.author || item.creator || '',
        illustrator: item.illustrator || '',
        publisher: item.publisher || '',
        isbn: item.isbn || '',
        coverUrl: item.coverUrl || item.poster || '',
        driveFileId: item.driveFileId || ''
      };
    }
    state.form.fallbackPoster = item.coverUrl || item.poster || '';
    state.form.driveFileId = item.driveFileId || '';
    state.form.tmdbId = item.tmdbId || null;
    state.form.imdbId = item.imdbId || '';
    state.form.rawgSlug = item.rawgSlug || '';
    state.form.rawgId = item.rawgId || null;
    const statusMsg = cat === 'comic'
      ? (item.source === 'db'
        ? `✓ Comics_DB '${item.title}' 표지·작가 적용 완료`
        : `✓ '${item.title}' 적용 완료 (저장 시 Comics_DB·드라이브 자동 누적)`)
      : `✓ '${item.title}' 정보 적용 완료`;
    updatePosterPreviewUI(item.poster || '', statusMsg);
    updateLiveScore();
    document.getElementById('autoFetchCandidates').classList.add('hidden');
    showToast(cat === 'comic' ? '✨ 코믹스 표지와 작가 정보가 입력되었습니다!' : '✨ 포스터와 정보가 자동 입력되었습니다!');
  }

  async function runAutoFetchMetadata() {
    const q = document.getElementById('fTitle').value.trim();
    if (!q) {
      showToast('먼저 작품 제목을 입력해 주세요.');
      return;
    }
    const proxyUrl = getProxyUrl();
    if (!proxyUrl) {
      showToast('설정에서 중계 서버 URL을 확인해 주세요.');
      return;
    }
    const btn = document.getElementById('autoFetchBtn');
    const candBox = document.getElementById('autoFetchCandidates');
    btn.disabled = true;
    btn.textContent = '검색 중...';
    updatePosterPreviewUI(state.form.poster, '중계 서버에서 정보를 불러오는 중입니다...');

    try {
      const url = `${proxyUrl}?cat=${encodeURIComponent(state.form.category)}&q=${encodeURIComponent(q)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (!data || !data.ok || !Array.isArray(data.items) || !data.items.length) {
        throw new Error((data && data.error) || '검색 결과가 없습니다.');
      }
      if (data.items.length === 1) {
        applyFetchedCandidate(data.items[0]);
      } else {
        candBox.innerHTML = data.items.map((it, idx) => {
          let sub = '';
          if (state.form.category === 'comic') {
            const srcBadge = it.source === 'db' ? '📚 DB' : '🔍 카카오';
            sub = [srcBadge, it.creator, it.publisher, it.year].filter(Boolean).join(' · ');
          } else {
            const scores = [];
            if (typeof it.rt === 'number') scores.push(`🍅 ${it.rt}%`);
            if (typeof it.meta === 'number') scores.push(`Ⓜ️ ${it.meta}`);
            if (typeof it.aladin === 'number') scores.push(`📘 ${it.aladin}`);
            sub = [it.year, it.creator, scores.join(' · ')].filter(Boolean).join(' · ');
          }
          return `
            <button type="button" class="auto-cand-item" data-cand-idx="${idx}">
              <img class="auto-cand-thumb" src="${escapeHtml(upgradePosterUrl(it.poster || ''))}" alt="" onerror="this.style.visibility='hidden';" />
              <div class="auto-cand-info">
                <div class="auto-cand-title">${escapeHtml(it.title || '')}</div>
                <div class="auto-cand-sub">${escapeHtml(sub || '선택하여 적용')}</div>
              </div>
            </button>
          `;
        }).join('');
        candBox._items = data.items;
        candBox.classList.remove('hidden');
        updatePosterPreviewUI(state.form.poster, `${data.items.length}개 후보 중 하나를 선택해 주세요.`);
      }
    } catch (err) {
      updatePosterPreviewUI(state.form.poster, `⚠️ ${err.message || '불러오기 실패'}`);
      showToast(`⚠️ ${err.message || '자동 검색 실패'}`);
    } finally {
      btn.disabled = false;
      btn.textContent = '🔍 자동 검색';
    }
  }

  /* ===== RECORD FORM MODAL ===== */
  function openRecordModal(editId) {
    state.editingId = editId || null;
    const rec = editId ? state.records.find(r => r.id === editId) : null;
    document.getElementById('recordModalTitle').textContent = rec ? '기록 수정하기' : '새 취미 기록하기';

    state.form.category = rec ? rec.category : (state.category !== 'all' ? state.category : 'movie');
    state.form.sentiment = rec ? (rec.sentiment || '') : '';
    state.form.ost = rec ? !!rec.ost : false;
    state.form.series = rec ? !!rec.series : false;
    state.form.perk = rec ? !!rec.perk : false;
    state.form.serialDone = rec ? !!rec.serialDone : false;
    state.form.owned = rec ? !!rec.owned : false;
    state.form.seasonDone = rec ? !!rec.seasonDone : false;
    state.form.filmAdapt = rec ? !!rec.filmAdapt : false;
    state.form.friendRec = rec ? !!rec.friendRec : false;
    state.form.fallbackPoster = rec ? (rec.fallbackPoster || '') : '';
    state.form.driveFileId = rec ? (rec.driveFileId || '') : '';
    state.form.tmdbId = rec ? (rec.tmdbId || null) : null;
    state.form.imdbId = rec ? (rec.imdbId || '') : '';
    state.form.rawgSlug = rec ? (rec.rawgSlug || '') : '';
    state.form.rawgId = rec ? (rec.rawgId || null) : null;
    state.form.comicMeta = rec ? (rec.comicMeta || null) : null;

    const knownVenues = [...THEATERS, ...OTTS, ...GAME_PLATFORMS, ...BOOK_PLATFORMS, ...COMIC_PLATFORMS];
    const normalizedVenue = rec && rec.category === 'comic' && rec.venue === 'e북(리디/알라딘)' ? 'e북' : (rec ? (rec.venue || '') : '');
    if (rec && normalizedVenue && !knownVenues.includes(normalizedVenue)) {
      if (rec.category === 'comic') {
        state.form.venue = '단행본';
        document.getElementById('fVenueCustom').value = '';
      } else {
        state.form.venue = '__custom__';
        document.getElementById('fVenueCustom').value = normalizedVenue;
      }
    } else {
      state.form.venue = normalizedVenue;
      document.getElementById('fVenueCustom').value = '';
    }

    document.getElementById('fTitle').value = rec ? rec.title : '';
    document.getElementById('fCreator').value = rec ? (rec.creator || '') : '';
    const todayKey = getLocalTodayKey();
    document.getElementById('fDate').value = rec ? (rec.date || todayKey) : todayKey;
    document.getElementById('fConsumedDate').value = rec ? (rec.consumedDate || rec.date || todayKey) : todayKey;
    document.getElementById('fTotal').value = rec && rec.total ? rec.total : (state.form.category === 'book' ? 300 : (state.form.category === 'anime' ? 12 : 10));
    document.getElementById('fPlaytime').value = rec && rec.playtime ? rec.playtime : '';
    document.getElementById('fMyRating').value = rec ? (rec.myRating || 0) : 4.0;
    document.getElementById('fRt').value = rec && rec.rt !== null ? rec.rt : '';
    document.getElementById('fMeta').value = rec && rec.meta !== null ? rec.meta : '';
    document.getElementById('fMetaGame').value = rec && rec.meta !== null ? rec.meta : '';
    document.getElementById('fKyobo').value = rec && rec.kyobo !== null && rec.kyobo !== undefined ? rec.kyobo : '';
    document.getElementById('fAladin').value = rec && rec.aladin !== null ? rec.aladin : '';
    document.getElementById('fOstTitle').value = rec ? (rec.ostTitle || '') : '';
    document.getElementById('fOstUrl').value = rec ? (rec.ostUrl || '') : '';
    document.getElementById('fReview').value = rec ? (rec.review || '') : '';
    document.getElementById('fQuote').value = rec ? (rec.quote || '') : '';
    document.getElementById('fMemo').value = rec ? (rec.memo || '') : '';
    document.getElementById('fQuoteCounter').textContent = `${(rec?.quote || '').length}/34`;

    renderFormUI();
    document.getElementById('autoFetchCandidates').classList.add('hidden');
    updatePosterPreviewUI(
      rec && rec.poster ? rec.poster : '',
      rec && rec.poster ? '저장된 포스터가 연결되어 있습니다.' : '제목 입력 후 검색하면 포스터와 평점이 자동으로 채워집니다.'
    );
    openModal('recordModal');
  }

  function renderFormUI() {
    const cat = state.form.category;

    document.getElementById('formCatPills').innerHTML = CATEGORIES.filter(c => c.id !== 'all').map(c =>
      `<button type="button" class="choice-pill ${cat === c.id ? 'active' : ''}" data-fcat="${c.id}">${c.label}</button>`
    ).join('');

    const relLbl = document.getElementById('fReleaseDateLabel');
    const conLbl = document.getElementById('fConsumedDateLabel');
    if (relLbl) {
      relLbl.textContent = cat === 'game' ? '발매일' : ((cat === 'book' || cat === 'comic') ? '출간일' : (cat === 'anime' ? '방영일' : '개봉일'));
    }
    if (conLbl) {
      conLbl.textContent = cat === 'game' ? '플레이날짜' : ((cat === 'book' || cat === 'comic') ? '읽은날짜' : '관람날짜');
    }

    const extraMetaRow = document.getElementById('fExtraMetaRow');
    const totalWrap = document.getElementById('fTotalWrap');
    const playtimeWrap = document.getElementById('fPlaytimeWrap');
    const showTotal = cat === 'drama' || cat === 'anime' || cat === 'book' || cat === 'comic';
    const showPlaytime = cat === 'game';
    totalWrap.classList.toggle('hidden', !showTotal);
    if (showTotal) {
      document.getElementById('fTotalLabel').textContent = (cat === 'drama' || cat === 'anime') ? '전체 화수' : (cat === 'comic' ? '전체 권수' : '전체 페이지');
    }
    if (playtimeWrap) playtimeWrap.classList.toggle('hidden', !showPlaytime);
    if (extraMetaRow) extraMetaRow.classList.toggle('hidden', !(showTotal || showPlaytime));

    const venueLabel = document.getElementById('fVenueLabel');
    if (cat === 'movie' || cat === 'drama') {
      venueLabel.textContent = '관람처 선택 (영화관 / OTT)';
      document.getElementById('fVenuePills').innerHTML = `
        <div class="venue-row">
          <span class="venue-group-label">영화관</span>
          ${THEATERS.map(v => `<button type="button" class="choice-pill ${state.form.venue === v ? 'active' : ''}" data-fvenue="${v}">${v}</button>`).join('')}
        </div>
        <div class="venue-row">
          <span class="venue-group-label ott">OTT</span>
          ${OTTS.map(v => `<button type="button" class="choice-pill ${state.form.venue === v ? 'active' : ''}" data-fvenue="${v}">${v}</button>`).join('')}
          <button type="button" class="choice-pill ${state.form.venue === '__custom__' ? 'active' : ''}" data-fvenue="__custom__">+ 직접 입력</button>
        </div>
      `;
    } else if (cat === 'anime') {
      venueLabel.textContent = '시청처 선택 (OTT · 라프텔)';
      document.getElementById('fVenuePills').innerHTML = `
        <div class="venue-row">
          <span class="venue-group-label ott">OTT</span>
          ${OTTS.map(v => `<button type="button" class="choice-pill ${state.form.venue === v ? 'active' : ''}" data-fvenue="${v}">${v}</button>`).join('')}
          <button type="button" class="choice-pill ${state.form.venue === '__custom__' ? 'active' : ''}" data-fvenue="__custom__">+ 직접 입력</button>
        </div>
      `;
    } else if (cat === 'game') {
      venueLabel.textContent = '플랫폼 선택';
      document.getElementById('fVenuePills').innerHTML = `
        <div class="venue-row">
          ${GAME_PLATFORMS.map(v => `<button type="button" class="choice-pill ${state.form.venue === v ? 'active' : ''}" data-fvenue="${v}">${v}</button>`).join('')}
          <button type="button" class="choice-pill ${state.form.venue === '__custom__' ? 'active' : ''}" data-fvenue="__custom__">+ 직접 입력</button>
        </div>
      `;
    } else if (cat === 'comic') {
      venueLabel.textContent = '열람 형태';
      document.getElementById('fVenuePills').innerHTML = `
        <div class="venue-row">
          ${COMIC_PLATFORMS.map(v => `<button type="button" class="choice-pill ${state.form.venue === v ? 'active' : ''}" data-fvenue="${v}">${v}</button>`).join('')}
        </div>
      `;
    } else {
      venueLabel.textContent = '도서 형태 / 플랫폼';
      document.getElementById('fVenuePills').innerHTML = `
        <div class="venue-row">
          ${BOOK_PLATFORMS.map(v => `<button type="button" class="choice-pill ${state.form.venue === v ? 'active' : ''}" data-fvenue="${v}">${v}</button>`).join('')}
          <button type="button" class="choice-pill ${state.form.venue === '__custom__' ? 'active' : ''}" data-fvenue="__custom__">+ 직접 입력</button>
        </div>
      `;
    }
    document.getElementById('fVenueCustom').classList.toggle('hidden', state.form.venue !== '__custom__');

    document.getElementById('fMovieDramaScores').classList.toggle('hidden', !(cat === 'movie' || cat === 'drama'));
    document.getElementById('fGameScores').classList.toggle('hidden', cat !== 'game');
    document.getElementById('fBookScores').classList.toggle('hidden', cat !== 'book');

    document.getElementById('fSentimentPills').innerHTML = SENTIMENTS.map(s =>
      `<button type="button" class="choice-pill ${state.form.sentiment === s.id ? 'active' : ''}" data-fsent="${s.id}">${s.label}</button>`
    ).join('');

    let extraHtml = '';
    if (cat === 'book' || cat === 'comic') {
      extraHtml += `<button type="button" class="choice-pill ${state.form.filmAdapt ? 'active' : ''}" data-fextra="filmAdapt">${cat === 'comic' ? '🎬 애니·실사화' : '🎬 영화화'}</button>`;
    } else {
      extraHtml += `<button type="button" class="choice-pill ${state.form.ost ? 'active' : ''}" data-fextra="ost">🎧 귀호강</button>`;
    }
    if (cat === 'movie') {
      extraHtml += `<button type="button" class="choice-pill ${state.form.perk ? 'active' : ''}" data-fextra="perk">🖼️ 특전 보유</button>`;
    }
    if (cat === 'comic') {
      extraHtml += `<button type="button" class="choice-pill ${state.form.serialDone ? 'active' : ''}" data-fextra="serialDone">🏁 연재완료</button>`;
      extraHtml += `<button type="button" class="choice-pill ${state.form.owned ? 'active' : ''}" data-fextra="owned">📚 소장중</button>`;
    }
    if (cat === 'anime') {
      extraHtml += `<button type="button" class="choice-pill ${state.form.seasonDone ? 'active' : ''}" data-fextra="seasonDone">🏁 완결시즌</button>`;
    }
    extraHtml += `<button type="button" class="choice-pill ${state.form.friendRec ? 'active' : ''}" data-fextra="friendRec" style="${state.form.friendRec ? 'background:#DB2777;border-color:#DB2777;color:#FFFFFF;' : 'border-color:rgba(219,39,119,0.35);color:#BE185D;'}">💌 친구에게 추천하기</button>`;
    document.getElementById('fExtraPills').innerHTML = extraHtml;
    document.getElementById('fOstBox').classList.toggle('hidden', !(cat !== 'book' && cat !== 'comic' && state.form.ost));

    updateLiveScore();
  }

  function updateLiveScore() {
    const my = Number(document.getElementById('fMyRating').value) || 0;
    document.getElementById('fMyRatingVal').textContent = my > 0 ? `★ ${my.toFixed(1)}` : '★ 미평가';
    const cat = state.form.category;
    const temp = {
      category: cat,
      myRating: my,
      rt: (cat === 'movie' || cat === 'drama') ? document.getElementById('fRt').value : null,
      meta: cat === 'game' ? document.getElementById('fMetaGame').value : ((cat === 'movie' || cat === 'drama') ? document.getElementById('fMeta').value : null),
      kyobo: cat === 'book' ? document.getElementById('fKyobo').value : null,
      aladin: cat === 'book' ? document.getElementById('fAladin').value : null
    };
    document.getElementById('fLiveScore').textContent = calcScore(temp) || '-';
  }

  async function syncRecordMediaToBackend(record) {
    if (!record) return;
    if (!getProxyUrl()) return;
    const isDriveUrl = u => String(u || '').includes('lh3.googleusercontent.com/d/');

    try {
      if (record.category === 'comic') {
        const meta = record.comicMeta || {};
        const rawCover = record.fallbackPoster || meta.coverUrl || record.poster || '';
        const res = await callCloudApi({
          action: 'upsertComic',
          saveCoverToDrive: true,
          comic: {
            title: record.title,
            author: meta.author || record.creator || '',
            illustrator: meta.illustrator || '',
            publisher: meta.publisher || record.publisher || '',
            isbn: meta.isbn || '',
            coverUrl: isDriveUrl(rawCover) ? '' : rawCover,
            driveFileId: record.driveFileId || meta.driveFileId || ''
          }
        });
        if (res && res.comic) {
          const target = state.records.find(r => r.id === record.id);
          if (target) {
            if (!target.fallbackPoster && target.poster && !isDriveUrl(target.poster)) {
              target.fallbackPoster = target.poster;
            }
            if (res.comic.driveFileId) target.driveFileId = res.comic.driveFileId;
            if (res.comic.poster) target.poster = res.comic.poster;
            if (res.comic.publisher && !target.publisher) target.publisher = res.comic.publisher;
            saveRecords();
            if (state.tab === 'home') renderHome();
          }
        }
        return;
      }

      if (record.poster && !isDriveUrl(record.poster) && !String(record.poster).startsWith('data:')) {
        const origUrl = record.poster;
        const res = await callCloudApi({
          action: 'saveImage',
          imageUrl: origUrl,
          title: record.title || record.id
        });
        if (res && res.driveUrl) {
          const target = state.records.find(r => r.id === record.id);
          if (target) {
            target.fallbackPoster = origUrl;
            target.driveFileId = res.fileId || '';
            target.poster = res.driveUrl;
            saveRecords();
            if (state.tab === 'home') renderHome();
          }
        }
      }
    } catch (err) {
      console.warn('syncRecordMediaToBackend skipped:', err);
    }
  }

  function commitSavedRecord_(data, existing) {
    if (existing) {
      const idx = state.records.findIndex(r => r.id === existing.id);
      state.records[idx] = data;
      miniTicketThumbCache.clear();
      showToast('기록이 수정되었습니다.');
    } else {
      state.records.unshift(data);
      showToast(`저장 완료! [${data.theme}]에 자동 분류됨`);
    }
    saveRecords();
    syncRecordMediaToBackend(data);
    closeModal('recordModal');
    evaluateStampbookChallenges(true);
    prewarmNewCreatorsAi();
    renderAll();
  }

  function saveRecordFromForm(forceDuplicate) {
    const title = document.getElementById('fTitle').value.trim();
    const review = document.getElementById('fReview').value.trim();
    if (!title) { showToast('작품 제목을 입력해 주세요.'); return; }
    if (!review) { showToast('한 줄 평을 입력해 주세요.'); return; }

    const cat = state.form.category;
    const existing = state.editingId ? state.records.find(r => r.id === state.editingId) : null;
    if (!state.form.venue) {
      const targetLbl = cat === 'game' ? '플랫폼' : (cat === 'book' ? '도서 형태·플랫폼' : (cat === 'comic' ? '열람 형태·플랫폼' : '관람처'));
      showToast(`${targetLbl}을(를) 하나 선택해 주세요.`);
      return;
    }
    const venue = state.form.venue === '__custom__'
      ? document.getElementById('fVenueCustom').value.trim()
      : state.form.venue;
    if (!venue) {
      showToast('직접 입력 칸에 내용을 입력해 주세요.');
      return;
    }

    const total = (cat === 'drama' || cat === 'anime' || cat === 'book' || cat === 'comic')
      ? Math.max(1, Number(document.getElementById('fTotal').value) || (cat === 'book' ? 300 : (cat === 'anime' ? 12 : 10)))
      : 0;
    const comicMeta = cat === 'comic' ? (state.form.comicMeta || (existing ? existing.comicMeta : null) || null) : null;
    const posterVal = state.form.poster || (existing ? existing.poster : '') || '';
    const fallbackVal = state.form.fallbackPoster || (existing ? existing.fallbackPoster : '') || '';
    const driveIdVal = state.form.driveFileId || (existing ? existing.driveFileId : '') || '';

    const data = {
      id: existing ? existing.id : 'r_' + Date.now(),
      category: cat,
      status: existing ? existing.status : 'done',
      title,
      creator: document.getElementById('fCreator').value.trim(),
      publisher: cat === 'comic' ? ((comicMeta && comicMeta.publisher) || (existing ? existing.publisher : '') || '') : '',
      comicMeta,
      tmdbId: state.form.tmdbId || (existing ? existing.tmdbId : null) || null,
      imdbId: state.form.imdbId || (existing ? existing.imdbId : '') || '',
      rawgSlug: state.form.rawgSlug || (existing ? existing.rawgSlug : '') || '',
      rawgId: state.form.rawgId || (existing ? existing.rawgId : null) || null,
      date: document.getElementById('fDate').value || getLocalTodayKey(),
      consumedDate: document.getElementById('fConsumedDate').value || document.getElementById('fDate').value || getLocalTodayKey(),
      playtime: cat === 'game' && document.getElementById('fPlaytime').value !== '' ? Number(document.getElementById('fPlaytime').value) : 0,
      venue,
      myRating: Number(document.getElementById('fMyRating').value) || 0,
      rt: (cat === 'movie' || cat === 'drama') && document.getElementById('fRt').value !== '' ? Number(document.getElementById('fRt').value) : null,
      meta: cat === 'game'
        ? (document.getElementById('fMetaGame').value !== '' ? Number(document.getElementById('fMetaGame').value) : null)
        : ((cat === 'movie' || cat === 'drama') && document.getElementById('fMeta').value !== '' ? Number(document.getElementById('fMeta').value) : null),
      kyobo: cat === 'book' && document.getElementById('fKyobo').value !== '' ? Number(document.getElementById('fKyobo').value) : null,
      aladin: cat === 'book' && document.getElementById('fAladin').value !== '' ? Number(document.getElementById('fAladin').value) : null,
      sentiment: state.form.sentiment,
      ost: cat !== 'book' && cat !== 'comic' && state.form.ost,
      filmAdapt: (cat === 'book' || cat === 'comic') && state.form.filmAdapt,
      series: false,
      perk: cat === 'movie' && state.form.perk,
      serialDone: cat === 'comic' && state.form.serialDone,
      owned: cat === 'comic' && state.form.owned,
      seasonDone: cat === 'anime' && state.form.seasonDone,
      friendRec: !!state.form.friendRec,
      ostTitle: cat !== 'book' && cat !== 'comic' && state.form.ost ? document.getElementById('fOstTitle').value.trim() : '',
      ostUrl: cat !== 'book' && cat !== 'comic' && state.form.ost ? document.getElementById('fOstUrl').value.trim() : '',
      review,
      quote: document.getElementById('fQuote').value.trim().slice(0, 34),
      memo: document.getElementById('fMemo').value.trim(),
      poster: posterVal,
      fallbackPoster: fallbackVal,
      driveFileId: driveIdVal,
      progress: existing ? existing.progress : ((cat === 'drama' || cat === 'anime' || cat === 'comic') ? 1 : 0),
      total
    };
    data.theme = classifyTheme(data);

    if (!existing && !forceDuplicate) {
      const dup = findDuplicateRecord_(cat, title, {
        tmdbId: data.tmdbId,
        imdbId: data.imdbId,
        rawgSlug: data.rawgSlug,
        isbn: comicMeta && comicMeta.isbn
      });
      if (dup) {
        state.pendingDupRecord = data;
        const bodyEl = document.getElementById('dupConfirmBody');
        if (bodyEl) {
          const dDate = (dup.consumedDate || dup.date || '').replace(/-/g, '.');
          bodyEl.innerHTML = `이미 <b>[${escapeHtml(dup.title)}]</b> 기록이 있어요 (${escapeHtml(getStatusLabel(dup))}${dDate ? ` · ${escapeHtml(dDate)}` : ''}).<br/>실수로 중복 등록하는 게 아니라면 <b>그래도 추가</b>를 눌러주세요.`;
        }
        openModal('dupConfirmModal');
        return;
      }
    }

    commitSavedRecord_(data, existing);
  }

  /* ===== FILTER MODAL (Q-7) ===== */
  function openFilterModal() {
    const { minY, maxY } = getRecordYearBounds();
    const curYf = state.yearFilter || { mode: 'all', start: minY, end: maxY, customText: '' };
    const start = Math.min(maxY, Math.max(minY, Number(curYf.start) || minY));
    const end = Math.min(maxY, Math.max(start, Number(curYf.end) || maxY));
    const curSf = state.scoreFilter || { mode: 'all', value: 80 };
    state.tempFilter = {
      year: { mode: curYf.mode || 'all', start, end, minY, maxY, customText: curYf.customText || '' },
      score: { mode: curSf.mode || 'all', value: Math.min(100, Math.max(0, Number(curSf.value) || 80)) },
      sentiment: state.sentiment,
      extra: { ...state.extraFilters }
    };
    renderFilterModal();
    openModal('filterModal');
  }

  let yearGaugeRaf = 0;
  function updateYearGaugeVisuals() {
    cancelAnimationFrame(yearGaugeRaf);
    yearGaugeRaf = requestAnimationFrame(() => {
      const tf = state.tempFilter;
      if (!tf) return;
      const y = tf.year;
      const span = Math.max(1, y.maxY - y.minY);
      const valEl = document.getElementById('fltYearValText');
      const fillEl = document.getElementById('fltYearFill');
      const wrapEl = document.getElementById('fltYearRangeWrap');
      const sInp = document.getElementById('fltYearStartRange');
      const eInp = document.getElementById('fltYearEndRange');
      if (wrapEl) wrapEl.classList.toggle('dimmed', y.mode === 'all');

      if (y.mode === 'all') {
        if (valEl) {
          valEl.textContent = `전체기간 (${y.minY}~${y.maxY}년)`;
          valEl.classList.add('is-all');
        }
        if (fillEl) {
          fillEl.style.left = '0%';
          fillEl.style.width = '100%';
        }
      } else if (y.mode === 'single') {
        const pct = ((y.start - y.minY) / span) * 100;
        if (valEl) {
          valEl.textContent = `${y.start}년`;
          valEl.classList.remove('is-all');
        }
        if (fillEl) {
          fillEl.style.left = '0%';
          fillEl.style.width = `${pct}%`;
        }
      } else if (y.mode === 'custom') {
        const parsed = parseCustomYearInput(y.customText);
        if (valEl) {
          valEl.textContent = parsed
            ? (parsed.lo === parsed.hi ? `${parsed.lo}년` : `${parsed.lo}~${parsed.hi}년`)
            : '연도를 직접 입력하세요';
          valEl.classList.toggle('is-all', !parsed);
        }
      } else {
        const lo = Math.min(y.start, y.end);
        const hi = Math.max(y.start, y.end);
        const leftPct = ((lo - y.minY) / span) * 100;
        const widthPct = ((hi - lo) / span) * 100;
        if (valEl) {
          valEl.textContent = lo === hi ? `${lo}년` : `${lo}~${hi}년`;
          valEl.classList.remove('is-all');
        }
        if (fillEl) {
          fillEl.style.left = `${leftPct}%`;
          fillEl.style.width = `${widthPct}%`;
        }
        if (sInp && eInp) {
          sInp.style.zIndex = lo >= y.maxY - 1 ? '4' : '2';
          eInp.style.zIndex = '3';
        }
      }
    });
  }

  let scoreGaugeRaf = 0;
  function updateScoreGaugeVisuals() {
    cancelAnimationFrame(scoreGaugeRaf);
    scoreGaugeRaf = requestAnimationFrame(() => {
      const tf = state.tempFilter;
      if (!tf) return;
      const s = tf.score;
      const valEl = document.getElementById('fltScoreValText');
      const fillEl = document.getElementById('fltScoreFill');
      const wrapEl = document.getElementById('fltScoreRangeWrap');
      const pct = Math.min(100, Math.max(0, Number(s.value) || 0));
      if (wrapEl) wrapEl.classList.toggle('dimmed', s.mode === 'all');
      if (valEl) {
        if (s.mode === 'gte') {
          valEl.textContent = `${pct}점 이상`;
          valEl.classList.remove('is-all');
        } else if (s.mode === 'lte') {
          valEl.textContent = `${pct}점 이하`;
          valEl.classList.remove('is-all');
        } else {
          valEl.textContent = `전체 점수 (${pct}점)`;
          valEl.classList.add('is-all');
        }
      }
      if (fillEl) {
        if (s.mode === 'lte') {
          fillEl.style.left = '0%';
          fillEl.style.width = `${pct}%`;
        } else if (s.mode === 'gte') {
          fillEl.style.left = `${pct}%`;
          fillEl.style.width = `${100 - pct}%`;
        } else {
          fillEl.style.left = '0%';
          fillEl.style.width = `${pct}%`;
        }
      }
    });
  }

  function renderFilterModal() {
    const tf = state.tempFilter;
    const y = tf.year;
    const isSingle = y.mode === 'single';
    const isAll = y.mode === 'all';
    const isCustom = y.mode === 'custom';

    document.getElementById('fltYearGauge').innerHTML = `
      <div class="year-gauge-top">
        <span id="fltYearValText" class="year-gauge-val ${isAll ? 'is-all' : ''}"></span>
        <div class="year-mode-pills">
          <button type="button" class="year-mode-btn ${isAll ? 'active' : ''}" data-year-mode="all">✓ 전체기간</button>
          <button type="button" class="year-mode-btn ${isSingle ? 'active' : ''}" data-year-mode="single">${isSingle ? '● 단일연도' : '○ 단일연도'}</button>
          <button type="button" class="year-mode-btn ${isCustom ? 'active' : ''}" data-year-mode="custom">✎ 직접입력</button>
        </div>
      </div>
      ${isCustom ? `
        <div class="year-custom-input-wrap">
          <input type="text" id="fltYearCustomInput" class="year-custom-input" inputmode="numeric" placeholder="예: 2024 또는 2015~2022" value="${escapeHtml(y.customText || '')}" />
          <div class="year-custom-hint">연도 1개(2024) 또는 범위(2015~2022)를 입력해 주세요.</div>
        </div>
      ` : `
        <div id="fltYearRangeWrap" class="dual-range-wrap ${isAll ? 'dimmed' : ''}">
          <div class="dual-range-track"></div>
          <div id="fltYearFill" class="dual-range-fill"></div>
          <input type="range" id="fltYearStartRange" class="dual-range-input ${isSingle ? 'single-dot-input' : ''}" min="${y.minY}" max="${y.maxY}" step="1" value="${y.start}" />
          ${isSingle ? '' : `<input type="range" id="fltYearEndRange" class="dual-range-input" min="${y.minY}" max="${y.maxY}" step="1" value="${y.end}" />`}
        </div>
        <div class="year-gauge-ticks">
          <span>${y.minY}년</span>
          <span>${y.maxY}년</span>
        </div>
      `}
    `;
    updateYearGaugeVisuals();

    const s = tf.score;
    document.getElementById('fltScoreGauge').innerHTML = `
      <div class="year-gauge-top">
        <span id="fltScoreValText" class="year-gauge-val ${s.mode === 'all' ? 'is-all' : ''}"></span>
        <div class="year-mode-pills">
          <button type="button" class="year-mode-btn ${s.mode === 'gte' ? 'active' : ''}" data-score-mode="gte">이상</button>
          <button type="button" class="year-mode-btn ${s.mode === 'lte' ? 'active' : ''}" data-score-mode="lte">이하</button>
        </div>
      </div>
      <div id="fltScoreRangeWrap" class="dual-range-wrap ${s.mode === 'all' ? 'dimmed' : ''}">
        <div class="dual-range-track"></div>
        <div id="fltScoreFill" class="dual-range-fill"></div>
        <input type="range" id="fltScoreRange" class="dual-range-input single-dot-input" min="0" max="100" step="1" value="${s.value}" />
      </div>
      <div class="year-gauge-ticks">
        <span>0점</span>
        <span>50점</span>
        <span>100점</span>
      </div>
    `;
    updateScoreGaugeVisuals();

    document.getElementById('fltSentPills').innerHTML = SENTIMENTS.map(sItem =>
      `<button type="button" class="choice-pill ${tf.sentiment === sItem.id ? 'active' : ''}" data-flt-sent="${sItem.id}">${sItem.label}</button>`
    ).join('');

    const cat = state.category;
    let extraHtml = '';
    if (['movie', 'drama', 'anime'].includes(cat)) {
      extraHtml += `<button type="button" class="choice-pill ${tf.extra.ost ? 'active' : ''}" data-flt-extra="ost">🎧 귀호강</button>`;
    }
    if (cat === 'movie') {
      extraHtml += `<button type="button" class="choice-pill ${tf.extra.perk ? 'active' : ''}" data-flt-extra="perk">🖼️ 특전 보유</button>`;
    }
    if (cat === 'comic') {
      extraHtml += `<button type="button" class="choice-pill ${tf.extra.serialDone ? 'active' : ''}" data-flt-extra="serialDone">🏁 연재완료</button>`;
      extraHtml += `<button type="button" class="choice-pill ${tf.extra.owned ? 'active' : ''}" data-flt-extra="owned">📚 소장중</button>`;
    }
    if (cat === 'anime') {
      extraHtml += `<button type="button" class="choice-pill ${tf.extra.seasonDone ? 'active' : ''}" data-flt-extra="seasonDone">🏁 완결시즌</button>`;
    }

    const extraWrap = document.getElementById('fltExtraWrap');
    if (extraWrap) extraWrap.classList.toggle('hidden', !extraHtml);
    document.getElementById('fltExtraPills').innerHTML = extraHtml;

    document.getElementById('fltMissingPills').innerHTML = `
      <button type="button" class="choice-pill ${tf.extra.noPoster ? 'active' : ''}" data-flt-extra="noPoster">📷 포스터 등록</button>
    `;
  }

  /* ===== SETTINGS MODAL ===== */
  function renderSettings() {
    const bytes = new Blob([localStorage.getItem(STORAGE_KEY) || '']).size;
    document.getElementById('storageUsageText').textContent = `${(bytes / 1024).toFixed(1)} KB (${state.records.length}개 기록)`;

    const q = document.getElementById('settingsSearch').value.trim().toLowerCase();
    const cat = document.getElementById('settingsCatFilter').value;
    const list = state.records.filter(r => {
      if (cat !== 'all' && r.category !== cat) return false;
      if (q && !`${r.title} ${r.creator}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const el = document.getElementById('settingsList');
    if (!list.length) {
      el.innerHTML = `<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:13px;">표시할 콘텐츠가 없습니다.</div>`;
    } else {
      el.innerHTML = list.map(r => {
        const checked = state.settingsSelected.has(r.id);
        const isConfirm = state.deleteConfirmId === r.id;
        return `
          <div class="settings-row">
            <input type="checkbox" data-sel-id="${r.id}" ${checked ? 'checked' : ''} style="width:17px;height:17px;accent-color:var(--accent);" />
            <div style="flex:1;min-width:0;">
              <div style="font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(r.title)}</div>
              <div style="font-size:11px;color:var(--text-muted);">${escapeHtml(r.creator || '-')} · ${r.date}</div>
            </div>
            <button type="button" class="btn-danger ${isConfirm ? 'confirm' : ''}" data-del-id="${r.id}">
              ${isConfirm ? '삭제 확인' : '삭제'}
            </button>
          </div>
        `;
      }).join('');
    }
    document.getElementById('deleteSelectedBtn').textContent = `선택 삭제 (${state.settingsSelected.size})`;
  }

  function syncScoreWeightsUI() {
    const w = getScoreWeights();
    const mEl = document.getElementById('wMyInput');
    const e1El = document.getElementById('wExt1Input');
    const e2El = document.getElementById('wExt2Input');
    const sumEl = document.getElementById('scoreWeightSummaryText');
    if (mEl) mEl.value = String(w.my);
    if (e1El) e1El.value = String(w.ext1);
    if (e2El) e2El.value = String(w.ext2);
    if (sumEl) {
      const total = w.my + w.ext1 + w.ext2;
      sumEl.textContent = `현재 비율 ${w.my} : ${w.ext1} : ${w.ext2} (합계 ${total}% · 미입력 항목 자동 보정)`;
    }
  }

  /* ===== WISHLIST OTT CHECKER (TMDB KR WATCH PROVIDERS - 0 KRW) ===== */
  const WISH_OTT_CACHE_KEY = 'hobby_archive_wish_ott_tmdb_v1';
  const wishOttInflight = new Set();

  function getWishOttCache() {
    try { return JSON.parse(localStorage.getItem(WISH_OTT_CACHE_KEY) || '{}') || {}; } catch (e) { return {}; }
  }

  function saveWishOttCache(key, ottText) {
    if (!key || !ottText) return;
    try {
      const cache = getWishOttCache();
      cache[key] = ottText;
      localStorage.setItem(WISH_OTT_CACHE_KEY, JSON.stringify(cache));
    } catch (e) {}
  }

  async function resolveWishlistOttsWithAi(items) {
    const targets = (items || []).filter(r => r.category === 'movie' || r.category === 'drama' || r.category === 'anime');
    if (!targets.length) return;
    const cache = getWishOttCache();
    const missing = targets.filter(r => {
      const k = normalizeTitleKey(r.title);
      return k && !cache[k] && !wishOttInflight.has(k);
    });
    if (!missing.length) return;

    const proxyUrl = getProxyUrl();
    if (!proxyUrl) return;

    missing.forEach(r => {
      const k = normalizeTitleKey(r.title);
      wishOttInflight.add(k);
      const url = `${proxyUrl}?action=watchProviders&cat=${encodeURIComponent(r.category)}&q=${encodeURIComponent(r.title)}`;
      fetch(url)
        .then(res => res.json())
        .then(data => {
          if (data && data.ok && data.ott) {
            saveWishOttCache(k, String(data.ott).trim());
          } else {
            saveWishOttCache(k, 'OTT 정보 없음');
          }
        })
        .catch(() => {
          saveWishOttCache(k, 'OTT 조회 실패');
        })
        .finally(() => {
          wishOttInflight.delete(k);
          if (!document.getElementById('wishlistModal').classList.contains('hidden')) {
            renderWishlistModal();
          }
        });
    });
  }

  /* ===== WISHLIST SHOPPING CART ===== */
  function getWishlistItems() {
    return state.records.filter(r => r.status === 'wish');
  }

  function updateWishlistBadge() {
    const items = getWishlistItems();
    const badge = document.getElementById('wishlistBadge');
    if (badge) {
      badge.textContent = String(items.length);
      badge.classList.toggle('hidden', items.length === 0);
    }
  }

  function getWishlistSourceTag(r) {
    const memo = String(r.memo || '');
    const rev = String(r.review || '');
    if (memo.includes('취향보드') || memo.includes('유니버스')) return 'AI 추천';
    if (rev.includes('스탬프북') || memo.includes('챌린지')) return '챌린지';
    return '';
  }

  function getWishlistExternalScore(r) {
    if (r.category === 'book' && r.aladin !== null && r.aladin !== '') {
      return `📘 ${Number(r.aladin).toFixed(1)}`;
    }
    if ((r.category === 'movie' || r.category === 'drama') && r.rt !== null && r.rt !== '') {
      return `🍅 ${r.rt}%`;
    }
    if (r.meta !== null && r.meta !== '') {
      return `Ⓜ️ ${r.meta}`;
    }
    return '';
  }

  function startWishlistRecords(ids) {
    const idSet = new Set(ids);
    const targets = state.records.filter(r => r.status === 'wish' && idSet.has(r.id));
    if (!targets.length) return;

    const today = getLocalTodayKey();
    targets.forEach(r => {
      r.status = 'in_progress';
      r.date = today;
      if ((r.category === 'drama' || r.category === 'anime' || r.category === 'comic') && (!r.progress || r.progress < 1)) r.progress = 1;
      if (r.category === 'book' && !r.progress) r.progress = 0;
      state.wishlistSelected.delete(r.id);
    });

    saveRecords();
    updateWishlistBadge();
    closeModal('wishlistModal');
    state.tab = 'home';
    state.status = 'in_progress';
    renderAll();

    if (targets.length === 1) {
      showToast(`▶ '${targets[0].title}' 감상을 시작합니다!`);
    } else {
      showToast(`▶ 선택한 ${targets.length}개 작품 감상을 시작합니다!`);
    }
  }

  function renderWishlistModal() {
    const allWish = getWishlistItems();
    updateWishlistBadge();

    const validIds = new Set(allWish.map(r => r.id));
    Array.from(state.wishlistSelected).forEach(id => {
      if (!validIds.has(id)) state.wishlistSelected.delete(id);
    });

    document.getElementById('wishlistModalTitle').textContent = `🛒 위시리스트 장바구니 (${allWish.length})`;

    const catCounts = { all: allWish.length, movie: 0, drama: 0, game: 0, book: 0, comic: 0, anime: 0 };
    allWish.forEach(r => { if (catCounts[r.category] !== undefined) catCounts[r.category]++; });
    document.getElementById('wishCatRow').innerHTML = CATEGORIES.map(c =>
      `<button type="button" class="cat-pill ${state.wishlistCat === c.id ? 'active' : ''}" data-wish-cat="${c.id}">${c.label} (${catCounts[c.id] || 0})</button>`
    ).join('');

    const filtered = state.wishlistCat === 'all'
      ? allWish
      : allWish.filter(r => r.category === state.wishlistCat);

    const selectAllCb = document.getElementById('wishSelectAllCb');
    if (selectAllCb) {
      selectAllCb.checked = filtered.length > 0 && filtered.every(r => state.wishlistSelected.has(r.id));
      selectAllCb.disabled = filtered.length === 0;
    }

    const delSelBtn = document.getElementById('wishDeleteSelBtn');
    if (delSelBtn) {
      const selCount = state.wishlistSelected.size;
      delSelBtn.textContent = selCount > 0 ? `선택 삭제 (${selCount})` : '선택 삭제';
      delSelBtn.classList.toggle('active', selCount > 0);
    }

    const startSelBtn = document.getElementById('wishStartSelBtn');
    if (startSelBtn) {
      const selCount = state.wishlistSelected.size;
      startSelBtn.textContent = `🛒 선택한 ${selCount}개 작품 감상 시작하기`;
    }

    const listEl = document.getElementById('wishlistList');
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state" style="padding:36px 14px;">장바구니에 담긴 작품이 없습니다.<br /><b>취향보드</b>의 유니버스나 챌린지에서 마음에 드는 작품을 담아보세요!</div>`;
      return;
    }

    const catEmojiMap = { movie: '🎬', drama: '📺', game: '🎮', book: '📚', comic: '💬', anime: '✨' };
    const catNameMap = { movie: '영화', drama: '드라마', game: '게임', book: '책', comic: '코믹스', anime: '애니' };

    listEl.innerHTML = filtered.map(r => {
      const [c1, c2] = getPalette(r);
      const checked = state.wishlistSelected.has(r.id);
      const catEmoji = catEmojiMap[r.category] || '🎬';
      const catName = catNameMap[r.category] || '작품';
      const extScore = getWishlistExternalScore(r);
      const srcTag = getWishlistSourceTag(r);

      const metaParts = [`${catEmoji} ${catName}`];
      if (r.venue) metaParts.push(escapeHtml(r.venue));
      if (extScore) metaParts.push(extScore);

      const ottCache = getWishOttCache();
      const tKey = normalizeTitleKey(r.title);
      const isScreenMedia = r.category === 'movie' || r.category === 'drama' || r.category === 'anime';
      const ottLabel = isScreenMedia ? (ottCache[tKey] || 'OTT 확인중...') : '';
      const ottBadgeHtml = isScreenMedia
        ? `<span class="wish-ott-badge ${ottCache[tKey] ? '' : 'loading'}">📺 ${escapeHtml(ottLabel)}</span>`
        : '';

      return `
        <div class="wish-item ${checked ? 'selected' : ''}">
          <input type="checkbox" class="wish-item-cb" data-wish-sel-id="${r.id}" ${checked ? 'checked' : ''} />
          <div class="wish-thumb" style="background:linear-gradient(150deg, ${c1}, ${c2});">${r.poster ? buildPosterImgTag(r, 'mini-poster-img', '') : catEmoji}</div>
          <div class="wish-info">
            <div style="display:flex;align-items:center;gap:6px;min-width:0;">
              <div class="wish-title" style="min-width:0;">${escapeHtml(r.title)}</div>
              ${ottBadgeHtml}
            </div>
            <div class="wish-meta">
              <span>${metaParts.join(' · ')}</span>
              ${srcTag ? `<span class="wish-source-tag">🏷️ ${srcTag}</span>` : ''}
            </div>
          </div>
          <div class="wish-actions">
            <button type="button" class="wish-start-btn" data-wish-start-id="${r.id}">▶ 바로 시작</button>
            <button type="button" class="wish-remove-btn" data-wish-del-id="${r.id}" aria-label="삭제">✕</button>
          </div>
        </div>
      `;
    }).join('');
    resolveWishlistOttsWithAi(filtered);
  }

  /* ===== HEADER TIER TICKET (50 STEP) & HIDDEN KEY (10 STEP) BADGES ===== */
  function getOfficialTier(count) {
    if (count >= 225) return { key: 'master', name: '마스터', color: '#EAB308', accent: '#FEF08A', crown: true };
    if (count >= 180) return { key: 'platinum', name: '플래티넘', color: '#A78BFA', accent: '#DDD6FE', crown: false };
    if (count >= 135) return { key: 'diamond', name: '다이아', color: '#38BDF8', accent: '#BAE6FD', crown: false };
    if (count >= 90) return { key: 'gold', name: '골드', color: '#F59E0B', accent: '#FDE68A', crown: false };
    if (count >= 45) return { key: 'silver', name: '실버', color: '#94A3B8', accent: '#E2E8F0', crown: false };
    if (count >= 20) return { key: 'bronze', name: '브론즈', color: '#C87D55', accent: '#EBC5AE', crown: false };
    return null;
  }

  function getHiddenTier(count) {
    if (count >= 25) return { key: 'master', name: '마스터', color: '#EAB308', sparkle: true };
    if (count >= 20) return { key: 'diamond', name: '다이아', color: '#38BDF8', sparkle: false };
    if (count >= 15) return { key: 'gold', name: '골드', color: '#F59E0B', sparkle: false };
    if (count >= 10) return { key: 'silver', name: '실버', color: '#94A3B8', sparkle: false };
    if (count >= 5) return { key: 'bronze', name: '브론즈', color: '#C87D55', sparkle: false };
    return null;
  }

  function buildMiniTicketTierSvg(tier) {
    if (tier.crown) {
      return `<svg width="17" height="14" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M7.5 6.2L9.4 2.6L12 4.8L14.6 2.6L16.5 6.2H7.5Z" fill="#EAB308"/>
        <path d="M2 8.2C2 7.3 2.7 6.6 3.6 6.6H20.4C21.3 6.6 22 7.3 22 8.2V10.6C20.9 10.6 20 11.5 20 12.6C20 13.7 20.9 14.6 22 14.6V17C22 17.9 21.3 18.6 20.4 18.6H3.6C2.7 18.6 2 17.9 2 17V14.6C3.1 14.6 4 13.7 4 12.6C4 11.5 3.1 10.6 2 10.6V8.2Z" fill="${tier.color}"/>
        <line x1="15.8" y1="8.2" x2="15.8" y2="17" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.4" stroke-dasharray="1.8 1.8"/>
      </svg>`;
    }
    return `<svg width="17" height="11" viewBox="0 0 24 15" fill="none" aria-hidden="true">
      <path d="M2 2.6C2 1.7 2.7 1 3.6 1H20.4C21.3 1 22 1.7 22 2.6V5C20.9 5 20 5.9 20 7C20 8.1 20.9 9 22 9V11.4C22 12.3 21.3 13 20.4 13H3.6C2.7 13 2 12.3 2 11.4V9C3.1 9 4 8.1 4 7C4 5.9 3.1 5 2 5V2.6Z" fill="${tier.color}"/>
      <line x1="15.8" y1="2.6" x2="15.8" y2="11.4" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="1.4" stroke-dasharray="1.8 1.8"/>
    </svg>`;
  }

  function buildMiniHiddenKeySvg(tier) {
    const sparkle = tier.sparkle
      ? `<path d="M18.5 2L19.1 3.9L21 4.5L19.1 5.1L18.5 7L17.9 5.1L16 4.5L17.9 3.9L18.5 2Z" fill="#FDE047"/>`
      : '';
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="15.5" cy="8.5" r="4.2" stroke="${tier.color}" stroke-width="2.5"/>
      <path d="M12.4 11.6L4.5 19.5" stroke="${tier.color}" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M6.8 17.2L9.2 19.6" stroke="${tier.color}" stroke-width="2.3" stroke-linecap="round"/>
      <path d="M9.4 14.6L11.3 16.5" stroke="${tier.color}" stroke-width="2.3" stroke-linecap="round"/>
      ${sparkle}
    </svg>`;
  }

  function renderHeaderTierBadges() {
    const wrap = document.getElementById('headerTierBadges');
    if (!wrap) return;
    const allEv = evaluateStampbookChallenges(false);
    const officialCompleted = allEv.filter(c => !c.isHidden && c.isComplete).length;
    const hiddenCompleted = allEv.filter(c => c.isHidden && c.isComplete).length;

    const officialTier = getOfficialTier(officialCompleted);
    const hiddenTier = getHiddenTier(hiddenCompleted);

    let html = '';
    if (officialTier) {
      html += `<button type="button" class="tier-badge-btn" data-tier-pop="official" data-tier-count="${officialCompleted}" aria-label="수집품 ${officialCompleted}개 달성" title="수집품 ${officialCompleted}개 달성!">${buildMiniTicketTierSvg(officialTier)}</button>`;
    }
    if (hiddenTier) {
      html += `<button type="button" class="tier-badge-btn" data-tier-pop="hidden" data-tier-count="${hiddenCompleted}" aria-label="히든카드 ${hiddenCompleted}개 달성" title="히든카드 ${hiddenCompleted}개 달성!">${buildMiniHiddenKeySvg(hiddenTier)}</button>`;
    }
    wrap.innerHTML = html;
  }

  function showTierPopover(kind, count) {
    const pop = document.getElementById('tierPopover');
    if (!pop) return;
    const isHidden = kind === 'hidden';
    const key = `${kind}:${count}`;
    if (!pop.classList.contains('hidden') && pop.dataset.activeKey === key) {
      pop.classList.add('hidden');
      pop.dataset.activeKey = '';
      return;
    }
    pop.dataset.activeKey = key;
    pop.classList.toggle('is-hidden-pop', isHidden);
    pop.textContent = isHidden
      ? `🗝️ 히든카드 ${count}개 달성!`
      : `🎟️ 수집품 ${count}개 달성!`;
    pop.classList.remove('hidden');
    clearTimeout(showTierPopover._t);
    showTierPopover._t = setTimeout(() => {
      pop.classList.add('hidden');
      pop.dataset.activeKey = '';
    }, 3200);
  }

  function renderAll() {
    updateWishlistBadge();
    renderHeaderTierBadges();
    document.getElementById('viewHome').classList.toggle('hidden', state.tab !== 'home');
    document.getElementById('viewStats').classList.toggle('hidden', state.tab !== 'stats');
    document.getElementById('viewTaste').classList.toggle('hidden', state.tab !== 'taste');
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === state.tab));

    if (state.tab === 'home') renderHome();
    if (state.tab === 'stats') renderStats();
    if (state.tab === 'taste') renderTasteBoard();
  }

  /* ===== CLOUD APPS SCRIPT SYNC & SHARED TICKET ART ===== */
  function loadCloudAuth() {
    try {
      const raw = localStorage.getItem(CLOUD_AUTH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.userId && parsed.pin) {
          state.cloudUser = parsed;
          state.myFriendCode = parsed.friendCode || state.myFriendCode;
          state.shareDisabled = parsed.isPublic === false;
          return;
        }
      }
    } catch (e) {}
    state.cloudUser = null;
  }

  function saveCloudAuth(userObj) {
    state.cloudUser = userObj;
    try {
      if (userObj) localStorage.setItem(CLOUD_AUTH_STORAGE_KEY, JSON.stringify(userObj));
      else localStorage.removeItem(CLOUD_AUTH_STORAGE_KEY);
    } catch (e) {}
  }

  async function callCloudApi(payload) {
    const proxyUrl = getProxyUrl();
    if (!proxyUrl) throw new Error('중계 서버 URL이 설정되지 않았습니다.');
    const res = await fetch(proxyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const text = await res.text();
    let data = {};
    try { data = JSON.parse(text); } catch (e) { throw new Error('서버 응답 형식 오류'); }
    if (!data || !data.ok) {
      throw new Error((data && data.error) || '서버 요청 실패');
    }
    return data;
  }

  function buildMyCloudSummary() {
    const done = (state.records || []).filter(r => r.status === 'done');
    const counts = { movie: 0, drama: 0, game: 0, book: 0, comic: 0, anime: 0, tickets: 0 };
    done.forEach(r => {
      if (counts[r.category] !== undefined) counts[r.category]++;
    });
    const allEv = evaluateStampbookChallenges(false);
    const completedIds = allEv.filter(c => c.isComplete).map(c => c.id);
    counts.tickets = completedIds.length;

    const catLabels = [
      { id: 'movie', label: '영화 대상' },
      { id: 'drama', label: '드라마 대상' },
      { id: 'game', label: '게임 대상' },
      { id: 'book', label: '책 대상' },
      { id: 'comic', label: '코믹스 대상' },
      { id: 'anime', label: '애니 대상' }
    ];
    const awards = catLabels.map(c => {
      const best = done.filter(r => r.category === c.id && calcScore(r) > 0)
        .sort((a, b) => compareWithTieBreaker_(a, b, calcScore))[0];
      if (!best) return null;
      return {
        cat: c.id,
        catLabel: c.label,
        title: best.title,
        creator: best.creator || '',
        score: calcScore(best),
        poster: best.poster || ''
      };
    }).filter(Boolean).slice(0, 3);

    const topCats = Object.entries({ '영화': counts.movie, '드라마': counts.drama, '게임': counts.game, '도서': counts.book, '코믹스': counts.comic, '애니': counts.anime })
      .sort((a, b) => b[1] - a[1]);
    const tagline = topCats[0][1] > 0
      ? `${topCats[0][0]} 중심으로 나만의 아카이브를 채우는 중!`
      : '새로운 작품 기록을 시작하는 중!';

    return {
      tagline,
      counts,
      awards,
      completedChallengeIds: completedIds,
      wishlistPicks: getMyFriendRecommendations()
    };
  }

  function mergeSharedTicketArts(artsMap) {
    if (!artsMap || typeof artsMap !== 'object') return;
    const keys = Object.keys(artsMap);
    if (!keys.length) return;
    const localCache = getTicketArtCache();
    let changed = false;
    keys.forEach(k => {
      const url = artsMap[k];
      if (url && localCache[k] !== url) {
        localCache[k] = url;
        changed = true;
      }
    });
    if (changed) {
      try { localStorage.setItem(TICKET_ART_STORAGE, JSON.stringify(localCache)); } catch (e) {}
      miniTicketThumbCache.clear();
    }
  }

  let cloudSyncTimer = null;
  function scheduleCloudSync() {
    if (!state.cloudUser) return;
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      pushCloudSync(true);
    }, 1200);
  }

  async function pushCloudSync(silent) {
    if (!state.cloudUser || state.isCloudSyncing) return;
    state.isCloudSyncing = true;
    try {
      const summary = buildMyCloudSummary();
      const data = await callCloudApi({
        action: 'syncAll',
        userId: state.cloudUser.userId,
        pin: state.cloudUser.pin,
        records: state.records,
        summary: summary,
        tagline: summary.tagline
      });
      if (Array.isArray(data.requests) && Array.isArray(data.friends)) {
        state.friendsData = { requests: data.requests, friends: data.friends };
        saveFriendsState();
        updateFriendReqBadge();
        if (!document.getElementById('friendsModal').classList.contains('hidden')) {
          renderFriendsModal();
        }
      }
      if (data.ticketArts) mergeSharedTicketArts(data.ticketArts);
      if (!silent) showToast('☁️ 구글 시트와 동기화되었습니다.');
    } catch (err) {
      if (!silent) showToast(`⚠️ 동기화 실패: ${err.message}`);
    } finally {
      state.isCloudSyncing = false;
    }
  }

  async function uploadSharedTicketArt(challengeOrId, variant, dataUrl) {
    if (!state.cloudUser || !dataUrl) return;
    const chId = challengeOrId && typeof challengeOrId === 'object' ? challengeOrId.id : String(challengeOrId || '');
    try {
      await callCloudApi({
        action: 'saveTicketArt',
        userId: state.cloudUser.userId,
        pin: state.cloudUser.pin,
        artKey: getTicketArtCacheKey(challengeOrId, variant),
        challengeId: chId,
        variant: variant,
        dataUrl: dataUrl
      });
    } catch (e) {}
  }

  let fabTooltipTimer = null;
  function dismissFabOnboardingTooltip() {
    clearTimeout(fabTooltipTimer);
    const tip = document.getElementById('fabOnboardingTooltip');
    if (tip) tip.classList.remove('show');
    try { localStorage.setItem(FAB_ONBOARDING_KEY, '1'); } catch (e) {}
  }

  function maybeShowFabOnboardingTooltip() {
    if (!state.cloudUser || !state.cloudUser.userId) return;
    try {
      if (localStorage.getItem(FAB_ONBOARDING_KEY) === '1') return;
    } catch (e) {}
    const tip = document.getElementById('fabOnboardingTooltip');
    if (!tip) return;
    clearTimeout(fabTooltipTimer);
    setTimeout(() => {
      if (document.body.classList.contains('auth-locked')) return;
      tip.classList.add('show');
      fabTooltipTimer = setTimeout(dismissFabOnboardingTooltip, 4500);
    }, 350);
  }

  function enforceAuthGate() {
    const isLoggedIn = !!(state.cloudUser && state.cloudUser.userId);
    document.body.classList.toggle('auth-locked', !isLoggedIn);
    const accModal = document.getElementById('accountModal');
    if (accModal) {
      accModal.classList.toggle('auth-forced', !isLoggedIn);
      if (!isLoggedIn) {
        accModal.classList.remove('hidden');
      } else {
        accModal.classList.add('hidden');
        maybeShowFabOnboardingTooltip();
      }
    }
  }

  function updateCloudAccountUI() {
    const pill = document.getElementById('myFriendCodePill');
    const nameEl = document.getElementById('cloudAccountNameText');
    const subEl = document.getElementById('cloudAccountSubText');
    const codeBox = document.getElementById('accCurrentCodeBox');
    const codeTxt = document.getElementById('accMyCodeText');
    const logoutBtn = document.getElementById('accLogoutBtn');

    if (state.cloudUser) {
      if (pill) pill.textContent = `${state.cloudUser.nickname} · ${state.cloudUser.friendCode}`;
      if (nameEl) nameEl.textContent = `✅ ${state.cloudUser.nickname} (${state.cloudUser.friendCode})`;
      if (subEl) subEl.textContent = '구글 시트 실시간 동기화 및 공용 AI 티켓 공유 중';
      if (codeBox) codeBox.classList.remove('hidden');
      if (codeTxt) codeTxt.textContent = state.cloudUser.friendCode;
      if (logoutBtn) logoutBtn.classList.remove('hidden');
    } else {
      if (pill) pill.textContent = '미로그인';
      if (nameEl) nameEl.textContent = '로그인 필요';
      if (subEl) subEl.textContent = '닉네임+PIN 로그인 후 아카이브를 이용할 수 있습니다.';
      if (codeBox) codeBox.classList.add('hidden');
      if (logoutBtn) logoutBtn.classList.add('hidden');
    }
    enforceAuthGate();
  }

  /* ===== FRIENDS SHARING & PROFILE POPUP (FRONTEND PREVIEW) ===== */
  const SAMPLE_FRIENDS_DATA = {
    requests: [
      {
        id: 'fr_req_jihoon',
        name: '지훈',
        code: 'ARC-3091',
        tagline: 'SF와 하드보일드 액션을 즐기는 중!',
        shareDisabled: false,
        counts: { movie: 16, drama: 7, game: 9, book: 5, tickets: 8 },
        awards: [
          { cat: 'movie', catLabel: '영화 대상', title: '듄: 파트 2', creator: '드니 빌뇌브', score: 97, poster: '' },
          { cat: 'drama', catLabel: '드라마 대상', title: '세브란스: 단절', creator: '벤 스틸러', score: 95, poster: '' },
          { cat: 'game', catLabel: '게임 대상', title: '엘든 링', creator: '프롬소프트웨어', score: 96, poster: '' }
        ],
        completedChallengeIds: ['dune-trilogy', 'villeneuve-sf', 'openworld-master'],
        wishlistPicks: [
          { cat: 'movie', title: '시카리오: 암살자의 도시', creator: '드니 빌뇌브', score: 93, venue: '넷플릭스' },
          { cat: 'game', title: '아우터 와일즈', creator: '모비우스 디지털', score: 95, venue: 'Steam' }
        ]
      }
    ],
    friends: [
      {
        id: 'fr_sujin',
        name: '수진',
        code: 'ARC-8812',
        tagline: '스릴러와 인생 드라마를 깊게 파는 중!',
        shareDisabled: false,
        counts: { movie: 21, drama: 12, game: 4, book: 9, tickets: 14 },
        awards: [
          { cat: 'movie', catLabel: '영화 대상', title: '기생충', creator: '봉준호', score: 98, poster: '' },
          { cat: 'drama', catLabel: '드라마 대상', title: '나의 아저씨', creator: '김원석', score: 99, poster: '' },
          { cat: 'book', catLabel: '책 대상', title: '소년이 온다', creator: '한강', score: 97, poster: '' }
        ],
        completedChallengeIds: ['bong-class-trilogy', 'villeneuve-sf', 'nolan-timespace', 'hidden-34-untranslatable'],
        wishlistPicks: [
          { cat: 'movie', title: '헤어질 결심', creator: '박찬욱', score: 97, venue: '넷플릭스' },
          { cat: 'drama', title: '나의 아저씨', creator: '김원석', score: 99, venue: '티빙' },
          { cat: 'book', title: '소년이 온다', creator: '한강', score: 97, venue: '종이책' }
        ]
      },
      {
        id: 'fr_hyunwoo',
        name: '현우',
        code: 'ARC-5104',
        tagline: '오픈월드 RPG와 SF 소설에 빠진 탐험가!',
        shareDisabled: false,
        counts: { movie: 14, drama: 6, game: 19, book: 11, tickets: 9 },
        awards: [
          { cat: 'game', catLabel: '게임 대상', title: '발더스 게이트 3', creator: '라리안 스튜디오', score: 99, poster: '' },
          { cat: 'movie', catLabel: '영화 대상', title: '인터스텔라', creator: '크리스토퍼 놀란', score: 97, poster: '' },
          { cat: 'book', catLabel: '책 대상', title: '프로젝트 헤일메리', creator: '앤디 위어', score: 96, poster: '' }
        ],
        completedChallengeIds: ['openworld-master', 'zelda-switch', 'andy-weir-trilogy'],
        wishlistPicks: [
          { cat: 'game', title: '디스코 엘리시움', creator: 'ZA/UM', score: 97, venue: 'Steam' },
          { cat: 'book', title: '삼체', creator: '류츠신', score: 94, venue: '종이책' }
        ]
      },
      {
        id: 'fr_seoyeon',
        name: '서연',
        code: 'ARC-2049',
        tagline: '여운 남는 드라마와 클래식 영화 수집 중!',
        shareDisabled: false,
        counts: { movie: 28, drama: 18, game: 2, book: 15, tickets: 21 },
        awards: [
          { cat: 'drama', catLabel: '드라마 대상', title: '응답하라 1988', creator: '신원호', score: 100, poster: '' },
          { cat: 'movie', catLabel: '영화 대상', title: '컨택트', creator: '드니 빌뇌브', score: 96, poster: '' },
          { cat: 'book', catLabel: '책 대상', title: '네 인생의 이야기', creator: '테드 창', score: 95, poster: '' }
        ],
        completedChallengeIds: ['bong-class-trilogy', 'lotr-trilogy', 'spiderverse-trilogy', 'hidden-47-cyberpunk'],
        wishlistPicks: [
          { cat: 'movie', title: '패스트 라이브즈', creator: '셀린 송', score: 95, venue: '넷플릭스' },
          { cat: 'drama', title: '시그널', creator: '김원석', score: 98, venue: '티빙' }
        ]
      }
    ]
  };

  function getMyFriendRecommendations() {
    return (state.records || [])
      .filter(r => !!r.friendRec)
      .sort((a, b) => calcScore(b) - calcScore(a) || (b.date || '').localeCompare(a.date || ''))
      .slice(0, 5)
      .map(r => ({
        cat: r.category,
        title: r.title,
        creator: r.creator || '',
        score: calcScore(r) || (r.myRating > 0 ? Math.round((r.myRating / 5) * 100) : 95),
        venue: r.venue || '',
        poster: r.poster || ''
      }));
  }

  function loadFriendsState() {
    try {
      let code = (localStorage.getItem(MY_FRIEND_CODE_KEY) || '').trim();
      if (!code) {
        const rand = Math.floor(1000 + Math.random() * 9000);
        code = `ARC-${rand}`;
        localStorage.setItem(MY_FRIEND_CODE_KEY, code);
      }
      state.myFriendCode = code;
      state.shareDisabled = localStorage.getItem(SHARE_DISABLED_KEY) === '1';

      const raw = localStorage.getItem(FRIENDS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.friends) && Array.isArray(parsed.requests)) {
          state.friendsData = parsed;
          return;
        }
      }
    } catch (e) {}
    state.friendsData = JSON.parse(JSON.stringify(SAMPLE_FRIENDS_DATA));
    saveFriendsState();
  }

  function saveFriendsState() {
    try {
      localStorage.setItem(FRIENDS_STORAGE_KEY, JSON.stringify(state.friendsData));
    } catch (e) {}
  }

  function setShareDisabled(disabled) {
    state.shareDisabled = !!disabled;
    try {
      localStorage.setItem(SHARE_DISABLED_KEY, state.shareDisabled ? '1' : '0');
    } catch (e) {}
    if (state.cloudUser) {
      state.cloudUser.isPublic = !state.shareDisabled;
      saveCloudAuth(state.cloudUser);
      callCloudApi({
        action: 'setPublic',
        userId: state.cloudUser.userId,
        pin: state.cloudUser.pin,
        isPublic: !state.shareDisabled
      }).catch(() => {});
    }
    syncShareSettingsUI();
  }

  function syncShareSettingsUI() {
    const btn = document.getElementById('toggleShareDisabledBtn');
    if (btn) {
      btn.classList.toggle('active', state.shareDisabled);
      btn.setAttribute('aria-checked', state.shareDisabled ? 'true' : 'false');
    }
    const pill = document.getElementById('myFriendCodePill');
    if (pill) pill.textContent = state.myFriendCode;
    const modalCode = document.getElementById('friendsModalMyCode');
    if (modalCode) modalCode.textContent = state.myFriendCode;
    const badge = document.getElementById('friendsShareStateBadge');
    if (badge) {
      badge.textContent = state.shareDisabled ? '비공개 (공유 안 함)' : '공유 중';
      badge.classList.toggle('private', state.shareDisabled);
    }
    updateFriendReqBadge();
  }

  function updateFriendReqBadge() {
    const badge = document.getElementById('friendReqBadge');
    if (!badge) return;
    const cnt = (state.friendsData.requests || []).length;
    badge.textContent = String(cnt);
    badge.classList.toggle('hidden', cnt === 0);
  }

  function renderFriendsModal() {
    syncShareSettingsUI();
    const reqs = state.friendsData.requests || [];
    const friends = state.friendsData.friends || [];

    const reqWrap = document.getElementById('friendRequestsWrap');
    if (reqs.length) {
      reqWrap.innerHTML = `
        <div class="field-label" style="color:#B45309;">📩 받은 친구 요청 (${reqs.length})</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${reqs.map(r => `
            <div class="friend-req-card">
              <div style="min-width:0;">
                <div style="font-size:14px;font-weight:800;">${escapeHtml(r.name)} (${escapeHtml(r.code)})</div>
                <div style="font-size:11px;color:#92400E;margin-top:2px;">수락 시 서로 시상식 · 수집품 열람 가능</div>
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0;">
                <button type="button" class="friend-req-accept" data-freq-accept="${escapeHtml(r.id)}">수락</button>
                <button type="button" class="friend-req-reject" data-freq-reject="${escapeHtml(r.id)}">거절</button>
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      reqWrap.innerHTML = '';
    }

    document.getElementById('friendListHeading').textContent = `✅ 서로 친구 (${friends.length}명)`;
    const listBody = document.getElementById('friendListBody');
    const fLogoutBtnTop = document.getElementById('friendsLogoutBtn');
    if (fLogoutBtnTop) fLogoutBtnTop.classList.toggle('hidden', !state.cloudUser);
    if (!friends.length) {
      listBody.innerHTML = `<div class="empty-state" style="padding:26px 12px;">아직 등록된 친구가 없습니다.<br />위에서 친구 코드를 입력해 신청해 보세요!</div>`;
      return;
    }

    const fLogoutBtn = document.getElementById('friendsLogoutBtn');
    if (fLogoutBtn) fLogoutBtn.classList.toggle('hidden', !state.cloudUser);

    listBody.innerHTML = friends.map(f => {
      const topAward = (f.awards && f.awards[0]) ? f.awards[0].title : '기록 중';
      const ticketCnt = (f.counts && f.counts.tickets) || (f.completedChallengeIds || []).length;
      const isBlocked = state.shareDisabled || !!f.shareDisabled;
      const isConfirm = state.unfriendConfirmId === f.id;
      return `
        <div class="friend-row-card">
          <div class="friend-avatar">${escapeHtml((f.name || '?').slice(0, 1))}</div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:14.5px;font-weight:800;display:flex;align-items:center;gap:6px;">
              <span>${escapeHtml(f.name)}</span>
              ${isBlocked ? '<span style="font-size:10px;font-weight:800;color:#DC2626;">🔒 비공개</span>' : ''}
            </div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">수집품 ${ticketCnt}개 · 인생작 ${escapeHtml(topAward)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:5px;flex-shrink:0;">
            <button type="button" class="friend-visit-btn ${isBlocked ? 'locked' : ''}" data-friend-visit="${escapeHtml(f.id)}" ${isBlocked ? 'disabled aria-disabled="true"' : ''}>
              ${isBlocked ? '🔒 비공개' : '구경하기 ›'}
            </button>
            <button type="button" class="friend-unfriend-btn ${isConfirm ? 'confirm' : ''}" data-friend-remove="${escapeHtml(f.id)}">
              ${isConfirm ? '해제 확인' : '해제'}
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function openFriendProfileModal(friendId) {
    const f = (state.friendsData.friends || []).find(item => item.id === friendId);
    if (!f) return;
    state.activeFriendId = f.id;
    state.friendBinderPage = 1;

    document.getElementById('fpAvatar').textContent = (f.name || '?').slice(0, 1);
    document.getElementById('fpTitle').textContent = `${f.name}님의 아카이브`;
    document.getElementById('fpSub').textContent = `${f.name}님의 아카이브 종합 프로필`;

    const body = document.getElementById('friendProfileBody');

    if (state.shareDisabled || f.shareDisabled) {
      const msg = state.shareDisabled
        ? "설정에서 '친구랑 공유 안 하기'가 켜져 있어 구경하기가 제한됩니다."
        : `${f.name}님이 아카이브 공유를 비공개로 설정했습니다.`;
      const subMsg = state.shareDisabled
        ? '설정에서 공유 안 하기를 끄면 친구와 서로 시상식·수집품을 구경할 수 있어요.'
        : '상대방이 공유를 다시 허용하면 구경할 수 있습니다.';
      body.innerHTML = `
        <div class="fp-private-box">
          <div style="font-size:32px;">🔒</div>
          <div style="font-size:14.5px;font-weight:800;color:var(--text-main);word-break:keep-all;">${escapeHtml(msg)}</div>
          <div style="font-size:12px;color:var(--text-muted);line-height:1.45;word-break:keep-all;">${escapeHtml(subMsg)}</div>
        </div>
      `;
      openModal('friendProfileModal');
      return;
    }

    const c = f.counts || { movie: 0, drama: 0, game: 0, book: 0, comic: 0, tickets: 0 };
    const pills = [
      c.movie ? `<span class="fp-hero-pill">🎬 영화 ${c.movie}편</span>` : '',
      c.drama ? `<span class="fp-hero-pill">📺 드라마 ${c.drama}편</span>` : '',
      c.game ? `<span class="fp-hero-pill">🎮 게임 ${c.game}편</span>` : '',
      c.book ? `<span class="fp-hero-pill">📚 도서 ${c.book}편</span>` : '',
      c.comic ? `<span class="fp-hero-pill">💬 코믹스 ${c.comic}편</span>` : '',
      c.anime ? `<span class="fp-hero-pill">✨ 애니 ${c.anime}편</span>` : ''
    ].filter(Boolean).join('');

    const localPosterMap = new Map();
    (state.records || []).forEach(r => {
      const p = (r.poster || '').trim();
      if (p) localPosterMap.set(normalizeTitleKey(r.title), p);
    });

    const awardsHtml = (f.awards || []).slice(0, 3).map(a => {
      const [c1, c2] = getPalette({ category: a.cat, title: a.title });
      const resolvedPoster = (a.poster || '').trim() || localPosterMap.get(normalizeTitleKey(a.title)) || '';
      return `
        <div class="fp-award-card">
          <div class="fp-award-poster" style="background:linear-gradient(150deg, ${c1}, ${c2});">
            ${resolvedPoster ? `<img class="mini-poster-img" src="${escapeHtml(resolvedPoster)}" alt="" loading="lazy" onerror="this.remove();" /><div class="poster-overlay"></div>` : ''}
            <span class="fp-award-poster-txt">${escapeHtml(a.title)}</span>
          </div>
          <div class="fp-award-title">${escapeHtml(a.title)}</div>
          <div class="fp-award-sub">${escapeHtml(a.catLabel)} · ${a.score}점</div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="fp-hero-card">
        <div class="fp-hero-label">💜 ${escapeHtml(f.name)}님의 취향 요약:</div>
        <div class="fp-hero-quote">‘${escapeHtml(f.tagline || '취향 가득한 아카이브를 채워가는 중!')}’</div>
        <div class="fp-hero-pills">${pills}</div>
      </div>

      <div>
        <div class="field-label" style="font-size:13px;color:var(--text-main);margin-bottom:8px;">🏆 대표 인생작 (MY AWARDS)</div>
        <div class="fp-awards-grid">${awardsHtml}</div>
      </div>

      <button type="button" class="fp-action-row" data-fp-open="tickets">
        <div style="display:flex;align-items:center;gap:8px;min-width:0;">
          <span style="font-size:17px;">👉</span>
          <span style="font-size:13px;font-weight:800;color:var(--text-main);">${escapeHtml(f.name)}님의 전체 티켓 수집함 바로가기</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <span class="fp-action-pill">보기</span>
          <span style="color:var(--text-muted);font-weight:800;">›</span>
        </div>
      </button>

      <button type="button" class="fp-action-row" data-fp-open="wishlist">
        <div style="display:flex;align-items:center;gap:9px;min-width:0;">
          <span style="font-size:17px;">👀</span>
          <div style="min-width:0;">
            <div style="font-size:13px;font-weight:800;color:var(--text-main);">${escapeHtml(f.name)}님이 추천하는 위시리스트</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:2px;">친구가 직접 추천한 상위 5개 작품 담기</div>
          </div>
        </div>
        <span style="color:var(--text-muted);font-weight:800;flex-shrink:0;">›</span>
      </button>
    `;

    openModal('friendProfileModal');
  }

  function openFriendTicketsSubModal() {
    const f = (state.friendsData.friends || []).find(item => item.id === state.activeFriendId);
    if (!f) return;

    const allCh = evaluateStampbookChallenges(false);
    const completedSet = new Set(f.completedChallengeIds || []);
    const ticketList = allCh.filter(c => c.collectionTab === 'ticket').slice(0, 150);
    const comicList = allCh.filter(c => c.collectionTab === 'comic').slice(0, 50);
    const gamechipList = allCh.filter(c => c.collectionTab === 'gamechip').slice(0, 25);

    const ticketDone = ticketList.filter(c => completedSet.has(c.id)).length;
    const comicDone = comicList.filter(c => completedSet.has(c.id)).length;
    const gamechipDone = gamechipList.filter(c => completedSet.has(c.id)).length;
    const totalDone = ticketDone + comicDone + gamechipDone;

    const activeTab = ['ticket', 'comic', 'gamechip'].includes(state.friendCollectionTab) ? state.friendCollectionTab : 'ticket';
    const metaMap = {
      ticket: { title: '오리지날티켓', totalSlots: 150, perPage: 25, pages: 6, list: ticketList, prefix: '' },
      comic: { title: '만화책 / 특전', totalSlots: 50, perPage: 25, pages: 2, list: comicList, prefix: 'C.' },
      gamechip: { title: '게임칩', totalSlots: 25, perPage: 25, pages: 1, list: gamechipList, prefix: 'G.' }
    };
    const meta = metaMap[activeTab];
    const padLen = meta.totalSlots >= 100 ? 3 : 2;

    const pagesHtml = Array.from({ length: meta.pages }, (_, pIdx) => {
      const baseIdx = pIdx * meta.perPage;
      const slotsHtml = Array.from({ length: meta.perPage }, (_, i) => {
        const num = baseIdx + i + 1;
        const codeLabel = `${meta.prefix}${String(num).padStart(padLen, '0')}`;
        const ch = meta.list[num - 1];
        if (ch && completedSet.has(ch.id)) {
          const serial = ch.catalogNo || num;
          return `
            <button type="button" class="mini-ticket-slot collected"
              data-friend-ticket-id="${escapeHtml(ch.id)}"
              data-friend-ticket-serial="${serial}"
              title="[${escapeHtml(ch.badge)}] ${escapeHtml(ch.title)}">
              <img class="mini-ticket-full-img" data-mini-ticket-ch="${escapeHtml(ch.id)}" data-mini-ticket-serial="${serial}" alt="[${escapeHtml(ch.badge)}]" />
            </button>
          `;
        }
        return `
          <div class="mini-ticket-slot empty" style="cursor:default;">
            <span class="mini-ticket-num">${codeLabel}</span>
            <span class="mini-ticket-perf"></span>
          </div>
        `;
      }).join('');
      return `<div class="collection-page-grid tab-${activeTab}">${slotsHtml}</div>`;
    }).join('');

    document.getElementById('friendSubTitle').textContent = `🎟️ ${f.name}님의 수집함`;
    document.getElementById('friendSubBody').innerHTML = `
      <div class="trophy-header-bar" style="margin-bottom:0;">
        <div class="trophy-header-left"><span>🎟️</span><span>전체 ${totalDone}/225 · ${meta.title}</span></div>
        <span class="trophy-header-hint">좌우 스와이프</span>
      </div>
      <div class="ticket-binder-sheet">
        <div class="collection-swipe-pager">${pagesHtml}</div>
      </div>
      <div class="collection-bottom-tabs">
        <button type="button" class="collection-tab-btn ${activeTab === 'ticket' ? 'active' : ''}" data-fb-tab="ticket">
          <span>🎟️ 오리지날티켓</span>
          <span class="collection-tab-sub">${ticketDone}/150</span>
        </button>
        <button type="button" class="collection-tab-btn ${activeTab === 'comic' ? 'active' : ''}" data-fb-tab="comic">
          <span>📚 만화책 / 특전</span>
          <span class="collection-tab-sub">${comicDone}/50</span>
        </button>
        <button type="button" class="collection-tab-btn ${activeTab === 'gamechip' ? 'active' : ''}" data-fb-tab="gamechip">
          <span>🎮 게임칩</span>
          <span class="collection-tab-sub">${gamechipDone}/25</span>
        </button>
      </div>
    `;
    openModal('friendSubModal');
    hydrateMiniTicketThumbnails();
  }

  function openFriendWishlistSubModal() {
    const f = (state.friendsData.friends || []).find(item => item.id === state.activeFriendId);
    if (!f) return;

    const picks = (f.wishlistPicks || []).slice(0, 5);
    document.getElementById('friendSubTitle').textContent = `👀 ${f.name}님이 추천하는 위시리스트 (TOP ${picks.length})`;
    document.getElementById('friendSubBody').innerHTML = picks.length ? picks.map((item, idx) => {
      const exists = state.records.some(r => normalizeTitleKey(r.title) === normalizeTitleKey(item.title));
      const catLabel = CATEGORIES.find(c => c.id === item.cat)?.label || '작품';
      return `
        <div class="rec-item">
          <div style="min-width:0;">
            <div class="rec-badge-row">
              <span class="rec-ott" style="background:var(--accent-soft);color:var(--accent-text);border:none;">${catLabel}</span>
              <span class="rec-match">${item.score}점</span>
              <span class="rec-ott">${escapeHtml(item.venue || '')}</span>
            </div>
            <div style="font-size:14px;font-weight:800;">${escapeHtml(item.title)}</div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${escapeHtml(item.creator || '')} · ${escapeHtml(f.name)}님 인생 추천작</div>
          </div>
          <button type="button" class="rec-add-btn ${exists ? 'added' : ''}" data-fp-wish-idx="${idx}" ${exists ? 'disabled' : ''}>
            ${exists ? '담김 ✓' : '+ 위시리스트'}
          </button>
        </div>
      `;
    }).join('') : `<div class="empty-state" style="padding:28px 12px;">공유된 추천 작품이 아직 없습니다.</div>`;

    openModal('friendSubModal');
  }

  /* ===== EVENT LISTENERS ===== */
  function bindEvents() {
    document.getElementById('headerTierBadges').addEventListener('click', e => {
      const btn = e.target.closest('[data-tier-pop]');
      if (!btn) return;
      e.stopPropagation();
      showTierPopover(btn.dataset.tierPop, Number(btn.dataset.tierCount) || 0);
    });
    document.addEventListener('click', e => {
      const pop = document.getElementById('tierPopover');
      if (!pop || pop.classList.contains('hidden')) return;
      if (!e.target.closest('#headerTierBadges') && !e.target.closest('#tierPopover')) {
        pop.classList.add('hidden');
        pop.dataset.activeKey = '';
      }
    });
    document.querySelectorAll('[data-theme-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.themeOpt === 'dark');
      });
    });
    document.querySelectorAll('[data-device-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.deviceOpt;
        applyDeviceMode(mode);
        const labelMap = { auto: '자동 맞춤', phone: '휴대폰', tablet: '아이패드', desktop: '컴퓨터' };
        showToast(`🖥️ 화면 레이아웃: ${labelMap[mode] || mode}`);
      });
    });
    document.querySelectorAll('[data-date-basis-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.dateBasisOpt;
        applyStatsDateBasis(mode);
        if (state.tab === 'stats') renderStats();
        showToast(mode === 'release' ? '🎬 통계 기준: 개봉·발매일' : '📅 통계 기준: 본 날짜');
      });
    });
    document.getElementById('uiScaleSlider').addEventListener('input', e => {
      applyUiScale(e.target.value);
    });
    document.getElementById('resetDisplaySettingsBtn').addEventListener('click', () => {
      applyTheme(false);
      applyDeviceMode('auto');
      applyUiScale(100);
      applyStatsDateBasis('consumed');
      if (state.tab === 'stats') renderStats();
      showToast('✨ 화면 및 기기 설정이 초기화되었습니다.');
    });
    window.addEventListener('resize', () => {
      if ((localStorage.getItem(DEVICE_MODE_KEY) || 'auto') === 'auto') {
        applyDeviceMode('auto');
      }
    });
    document.getElementById('openAddBtn').addEventListener('click', () => {
      dismissFabOnboardingTooltip();
      openRecordModal(null);
    });
    document.addEventListener('pointerdown', e => {
      const tip = document.getElementById('fabOnboardingTooltip');
      if (tip && tip.classList.contains('show') && !e.target.closest('#openAddBtn')) {
        dismissFabOnboardingTooltip();
      }
    }, { passive: true });
    document.getElementById('openWishlistBtn').addEventListener('click', () => {
      state.wishlistCat = 'all';
      renderWishlistModal();
      openModal('wishlistModal');
    });
    document.getElementById('wishSelectAllCb').addEventListener('change', e => {
      const allWish = getWishlistItems();
      const filtered = state.wishlistCat === 'all'
        ? allWish
        : allWish.filter(r => r.category === state.wishlistCat);
      if (e.target.checked) {
        filtered.forEach(r => state.wishlistSelected.add(r.id));
      } else {
        filtered.forEach(r => state.wishlistSelected.delete(r.id));
      }
      renderWishlistModal();
    });
    document.getElementById('wishDeleteSelBtn').addEventListener('click', () => {
      if (!state.wishlistSelected.size) {
        showToast('삭제할 작품을 먼저 선택해 주세요.');
        return;
      }
      const cnt = state.wishlistSelected.size;
      state.records = state.records.filter(r => !(r.status === 'wish' && state.wishlistSelected.has(r.id)));
      state.wishlistSelected.clear();
      saveRecords();
      renderWishlistModal();
      if (state.tab === 'taste') renderTasteBoard();
      showToast(`장바구니에서 ${cnt}개 작품을 비웠습니다.`);
    });
    document.getElementById('wishCatRow').addEventListener('click', e => {
      const btn = e.target.closest('[data-wish-cat]');
      if (!btn) return;
      state.wishlistCat = btn.dataset.wishCat;
      renderWishlistModal();
    });
    document.getElementById('wishlistList').addEventListener('change', e => {
      const cb = e.target.closest('[data-wish-sel-id]');
      if (!cb) return;
      const id = cb.dataset.wishSelId;
      if (cb.checked) state.wishlistSelected.add(id);
      else state.wishlistSelected.delete(id);
      renderWishlistModal();
    });
    document.getElementById('wishlistList').addEventListener('click', e => {
      const startBtn = e.target.closest('[data-wish-start-id]');
      if (startBtn) {
        startWishlistRecords([startBtn.dataset.wishStartId]);
        return;
      }
      const delBtn = e.target.closest('[data-wish-del-id]');
      if (delBtn) {
        const id = delBtn.dataset.wishDelId;
        state.records = state.records.filter(r => r.id !== id);
        state.wishlistSelected.delete(id);
        saveRecords();
        renderWishlistModal();
        if (state.tab === 'taste') renderTasteBoard();
        showToast('위시리스트에서 삭제했습니다.');
      }
    });
    document.getElementById('wishStartSelBtn').addEventListener('click', () => {
      if (!state.wishlistSelected.size) {
        showToast('감상을 시작할 작품을 체크해 주세요.');
        return;
      }
      startWishlistRecords(Array.from(state.wishlistSelected));
    });
    document.getElementById('openFriendsBtn').addEventListener('click', () => {
      if (!state.cloudUser) {
        updateCloudAccountUI();
        openModal('accountModal');
        showToast('🔐 먼저 닉네임과 4자리 PIN으로 로그인해 주세요.');
        return;
      }
      state.unfriendConfirmId = null;
      renderFriendsModal();
      openModal('friendsModal');
      pushCloudSync(true);
    });
    document.getElementById('toggleShareDisabledBtn').addEventListener('click', () => {
      setShareDisabled(!state.shareDisabled);
      showToast(state.shareDisabled ? '🔒 친구랑 공유 안 하기가 켜졌습니다.' : '🔓 친구 공유가 다시 허용되었습니다.');
    });
    document.getElementById('copyMyCodeBtn').addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(state.myFriendCode).catch(() => {});
      }
      showToast(`📋 내 친구 코드(${state.myFriendCode})가 복사되었습니다.`);
    });
    document.getElementById('sendFriendReqBtn').addEventListener('click', async () => {
      const inp = document.getElementById('friendCodeInput');
      const code = (inp.value || '').trim().toUpperCase();
      if (!code) { showToast('친구 코드를 입력해 주세요.'); return; }
      if (code === state.myFriendCode) { showToast('본인의 친구 코드는 신청할 수 없습니다.'); return; }
      if ((state.friendsData.friends || []).length >= 10) { showToast('친구는 최대 10명까지 등록할 수 있습니다.'); return; }
      if ((state.friendsData.friends || []).some(f => f.code === code)) { showToast('이미 서로 친구로 등록된 코드입니다.'); return; }
      if (!state.cloudUser) {
        openModal('accountModal');
        return;
      }
      const btn = document.getElementById('sendFriendReqBtn');
      btn.disabled = true;
      try {
        const res = await callCloudApi({
          action: 'sendFriendReq',
          userId: state.cloudUser.userId,
          pin: state.cloudUser.pin,
          targetCode: code
        });
        inp.value = '';
        showToast(`📨 ${res.targetName || code}님에게 친구 신청을 보냈습니다!`);
      } catch (err) {
        showToast(`⚠️ ${err.message}`);
      } finally {
        btn.disabled = false;
      }
    });
    document.getElementById('friendsModal').addEventListener('click', async e => {
      const acc = e.target.closest('[data-freq-accept]');
      if (acc) {
        if ((state.friendsData.friends || []).length >= 10) { showToast('친구는 최대 10명까지 등록할 수 있습니다.'); return; }
        const id = acc.dataset.freqAccept;
        if (state.cloudUser) {
          try {
            const res = await callCloudApi({
              action: 'respondFriendReq',
              userId: state.cloudUser.userId,
              pin: state.cloudUser.pin,
              pairId: id,
              accept: true
            });
            state.friendsData = { requests: res.requests || [], friends: res.friends || [] };
            saveFriendsState();
            renderFriendsModal();
            showToast('✅ 서로 친구가 되었습니다!');
          } catch (err) { showToast(`⚠️ ${err.message}`); }
        }
        return;
      }
      const rej = e.target.closest('[data-freq-reject]');
      if (rej) {
        const id = rej.dataset.freqReject;
        if (state.cloudUser) {
          try {
            const res = await callCloudApi({
              action: 'respondFriendReq',
              userId: state.cloudUser.userId,
              pin: state.cloudUser.pin,
              pairId: id,
              accept: false
            });
            state.friendsData = { requests: res.requests || [], friends: res.friends || [] };
            saveFriendsState();
            renderFriendsModal();
            showToast('친구 요청을 거절했습니다.');
          } catch (err) { showToast(`⚠️ ${err.message}`); }
        }
        return;
      }
      const rem = e.target.closest('[data-friend-remove]');
      if (rem) {
        const id = rem.dataset.friendRemove;
        if (state.unfriendConfirmId === id) {
          const target = (state.friendsData.friends || []).find(item => item.id === id);
          if (state.cloudUser) {
            try {
              const res = await callCloudApi({
                action: 'removeFriend',
                userId: state.cloudUser.userId,
                pin: state.cloudUser.pin,
                friendUserId: id
              });
              state.friendsData = { requests: res.requests || [], friends: res.friends || [] };
            } catch (err) { showToast(`⚠️ ${err.message}`); return; }
          } else {
            state.friendsData.friends = (state.friendsData.friends || []).filter(item => item.id !== id);
          }
          state.unfriendConfirmId = null;
          saveFriendsState();
          renderFriendsModal();
          showToast(`👋 ${target ? target.name : '친구'}님과 친구가 해제되었습니다.`);
        } else {
          state.unfriendConfirmId = id;
          renderFriendsModal();
        }
        return;
      }
      const visit = e.target.closest('[data-friend-visit]');
      if (visit && !visit.disabled) {
        openFriendProfileModal(visit.dataset.friendVisit);
      }
    });

    document.getElementById('openAccountModalBtn').addEventListener('click', () => {
      updateCloudAccountUI();
      if (state.cloudUser) {
        document.getElementById('accNicknameInput').value = state.cloudUser.nickname || '';
        document.getElementById('accPinInput').value = state.cloudUser.pin || '';
      }
      openModal('accountModal');
    });
    function setAuthMode(mode) {
      state.authMode = mode === 'signup' ? 'signup' : 'login';
      const isSignup = state.authMode === 'signup';
      document.getElementById('accTabLogin')?.classList.toggle('active', !isSignup);
      document.getElementById('accTabSignup')?.classList.toggle('active', isSignup);
      const desc = document.getElementById('accModeDesc');
      if (desc) {
        desc.textContent = isSignup
          ? '새 닉네임과 4자리 PIN으로 가입합니다. 중복 닉네임은 차단되며 최대 10명까지 등록됩니다.'
          : '가입된 닉네임과 4자리 PIN으로 로그인하면 구글 시트의 기록·친구·공용 티켓이 복원됩니다. (최대 10명)';
      }
      const btn = document.getElementById('accSubmitBtn');
      if (btn && !btn.disabled) btn.textContent = isSignup ? '회원가입' : '로그인';
    }
    document.getElementById('accTabLogin')?.addEventListener('click', () => setAuthMode('login'));
    document.getElementById('accTabSignup')?.addEventListener('click', () => setAuthMode('signup'));

    document.getElementById('accSubmitBtn').addEventListener('click', async () => {
      const nick = (document.getElementById('accNicknameInput').value || '').trim();
      const pin = (document.getElementById('accPinInput').value || '').trim();
      if (!nick) { showToast('닉네임을 입력해 주세요.'); return; }
      if (!/^\d{4}$/.test(pin)) { showToast('4자리 숫자 PIN을 입력해 주세요.'); return; }

      const mode = state.authMode === 'signup' ? 'signup' : 'login';
      const btn = document.getElementById('accSubmitBtn');
      btn.disabled = true;
      btn.textContent = '연결 중...';
      try {
        const res = await callCloudApi({ action: 'auth', mode: mode, nickname: nick, pin: pin });
        const userObj = { ...res.user, pin: pin };
        saveCloudAuth(userObj);
        state.myFriendCode = userObj.friendCode;
        state.shareDisabled = userObj.isPublic === false;
        try {
          localStorage.setItem(MY_FRIEND_CODE_KEY, state.myFriendCode);
          localStorage.setItem(SHARE_DISABLED_KEY, state.shareDisabled ? '1' : '0');
        } catch (e) {}

        if (Array.isArray(res.records) && res.records.length) {
          state.records = res.records.map(r => ({ ...r, theme: r.theme || classifyTheme(r) }));
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state.records));
        } else {
          await pushCloudSync(true);
        }
        if (res.ticketArts) mergeSharedTicketArts(res.ticketArts);
        state.friendsData = { requests: res.requests || [], friends: res.friends || [] };
        saveFriendsState();
        syncShareSettingsUI();
        updateCloudAccountUI();
        updateAiEngineBadge();
        closeModal('accountModal');
        const today = getLocalTodayKey();
        const savedDaily = loadDailyThemesState();
        if (!savedDaily || savedDaily.geminiDate !== today) {
          runDailyGeminiRefresh(today);
        }
        renderAll();
        showToast(res.isNew
          ? `🎉 가입 완료! 내 친구 코드: ${userObj.friendCode}`
          : `✅ ${userObj.nickname}님 환영합니다! 클라우드 복구 완료`);
      } catch (err) {
        showToast(`⚠️ ${err.message}`);
      } finally {
        btn.disabled = false;
        btn.textContent = state.authMode === 'signup' ? '회원가입' : '로그인';
      }
    });
    document.getElementById('accManualSyncBtn').addEventListener('click', () => pushCloudSync(false));
    const performLogout = () => {
      saveCloudAuth(null);
      updateCloudAccountUI();
      syncShareSettingsUI();
      renderFriendsModal();
      closeModal('accountModal');
      closeModal('friendsModal');
      showToast('클라우드 계정에서 로그아웃되었습니다.');
    };
    document.getElementById('accLogoutBtn').addEventListener('click', performLogout);
    document.getElementById('friendsLogoutBtn')?.addEventListener('click', performLogout);
    document.getElementById('friendProfileBody').addEventListener('click', e => {
      const act = e.target.closest('[data-fp-open]');
      if (!act) return;
      if (act.dataset.fpOpen === 'tickets') openFriendTicketsSubModal();
      if (act.dataset.fpOpen === 'wishlist') openFriendWishlistSubModal();
    });
    document.getElementById('friendSubBody').addEventListener('click', e => {
      const fbTab = e.target.closest('[data-fb-tab]');
      if (fbTab) {
        state.friendCollectionTab = fbTab.dataset.fbTab;
        openFriendTicketsSubModal();
        return;
      }
      const tk = e.target.closest('[data-friend-ticket-id]');
      if (tk) {
        const ch = evaluateStampbookChallenges(false).find(c => c.id === tk.dataset.friendTicketId);
        if (ch) openCertModal(ch, Number(tk.dataset.friendTicketSerial) || 1);
        return;
      }
      const wBtn = e.target.closest('[data-fp-wish-idx]');
      if (wBtn && !wBtn.disabled) {
        const f = (state.friendsData.friends || []).find(item => item.id === state.activeFriendId);
        const item = f && f.wishlistPicks && f.wishlistPicks[Number(wBtn.dataset.fpWishIdx)];
        if (!item) return;
        const newRec = {
          id: 'r_' + Date.now(),
          category: item.cat,
          status: 'wish',
          title: item.title,
          creator: item.creator || '',
          date: getLocalTodayKey(),
          venue: item.venue || (item.cat === 'game' ? 'Steam' : (item.cat === 'book' ? '종이책' : (item.cat === 'comic' ? '단행본' : '넷플릭스'))),
          myRating: 0,
          rt: null,
          meta: null,
          aladin: null,
          sentiment: '',
          ost: false,
          series: false,
          perk: false,
          filmAdapt: false,
          ostTitle: '',
          ostUrl: '',
          review: `${f.name}님 아카이브에서 담은 추천 작품`,
          quote: '',
          memo: '',
          poster: item.poster || (state.records.find(r => normalizeTitleKey(r.title) === normalizeTitleKey(item.title) && r.poster)?.poster) || '',
          progress: 0,
          total: (item.cat === 'drama' || item.cat === 'comic') ? 10 : (item.cat === 'book' ? 300 : 0)
        };
        newRec.theme = classifyTheme(newRec);
        state.records.unshift(newRec);
        saveRecords();
        updateWishlistBadge();
        wBtn.textContent = '담김 ✓';
        wBtn.classList.add('added');
        wBtn.disabled = true;
        showToast('🛒 내 위시리스트 장바구니에 담겼습니다!');
      }
    });

    document.getElementById('openSettingsBtn').addEventListener('click', () => {
      state.settingsSelected.clear();
      state.deleteConfirmId = null;
      syncDisplaySettingsUI();
      syncShareSettingsUI();
      const adminWrap = document.getElementById('adminServerSettingsWrap');
      if (adminWrap) {
        const isAdminUser = !!(state.cloudUser && state.cloudUser.isAdmin);
        adminWrap.classList.toggle('hidden', !isAdminUser);
      }
      const keyInput = document.getElementById('geminiApiKeyInput');
      if (keyInput) keyInput.value = getGeminiApiKey();
      syncScoreWeightsUI();
      const proxyInput = document.getElementById('proxyUrlInput');
      if (proxyInput) proxyInput.value = getProxyUrl();
      updateProxyUrlStatus();
      updateAiEngineBadge();
      renderSettings();
      openModal('settingsModal');
    });

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        state.tab = btn.dataset.tab;
        renderAll();
      });
    });

    document.getElementById('catRow').addEventListener('click', e => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      const picked = btn.dataset.cat;
      state.category = (state.category === picked) ? 'all' : picked;
      sanitizeCategoryExtraFilters(state.category);
      renderHome();
    });
    document.getElementById('openSortBtn').addEventListener('click', e => {
      e.stopPropagation();
      const pop = document.getElementById('sortPopover');
      const willOpen = pop.classList.contains('hidden');
      pop.classList.toggle('hidden', !willOpen);
      e.currentTarget.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
    document.getElementById('sortPopover').addEventListener('click', e => {
      const dirBtn = e.target.closest('[data-sort-dir]');
      if (dirBtn) {
        state.sortDir = dirBtn.dataset.sortDir === 'asc' ? 'asc' : 'desc';
        document.getElementById('sortPopover').classList.add('hidden');
        document.getElementById('openSortBtn').setAttribute('aria-expanded', 'false');
        renderHome();
        return;
      }
      const opt = e.target.closest('[data-sort-opt]');
      if (!opt) return;
      const picked = opt.dataset.sortOpt;
      if (state.sort === picked) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sort = picked;
        state.sortDir = picked === 'title' ? 'asc' : 'desc';
      }
      document.getElementById('sortPopover').classList.add('hidden');
      document.getElementById('openSortBtn').setAttribute('aria-expanded', 'false');
      renderHome();
    });
    document.addEventListener('click', e => {
      const pop = document.getElementById('sortPopover');
      if (pop && !pop.classList.contains('hidden') && !e.target.closest('#sortPopover') && !e.target.closest('#openSortBtn')) {
        pop.classList.add('hidden');
        document.getElementById('openSortBtn')?.setAttribute('aria-expanded', 'false');
      }
    });
    document.getElementById('statusBar').addEventListener('click', e => {
      const btn = e.target.closest('[data-st]');
      if (!btn) return;
      state.status = btn.dataset.st;
      renderHome();
    });
    document.getElementById('searchInput').addEventListener('input', e => {
      state.search = e.target.value;
      renderHome();
    });
    document.getElementById('openFilterBtn').addEventListener('click', openFilterModal);

    document.getElementById('cardGrid').addEventListener('click', e => {
      const actionBtn = e.target.closest('[data-action]');
      if (actionBtn) {
        e.stopPropagation();
        const act = actionBtn.dataset.action;
        const id = actionBtn.dataset.id;
        const rec = state.records.find(r => r.id === id);
        if (!rec) return;

        if (act === 'cycleStatus') {
          const order = ['in_progress', 'done', 'drop'];
          const prev = rec.status;
          const idx = order.indexOf(prev);
          const next = order[(idx + 1) % order.length];
          rec.status = next;
          if (next === 'in_progress' && prev !== 'in_progress') {
            if (rec.category === 'drama' || rec.category === 'anime' || rec.category === 'comic') rec.progress = 1;
            if (rec.category === 'book') rec.progress = 0;
          }
          saveRecords();
          if (next === 'done') evaluateStampbookChallenges(true);
          renderHome();
          showToast(`상태 변경: ${getStatusLabel(rec)}`);
        } else if (act === 'start') {
          rec.status = 'in_progress';
          if (rec.category === 'drama' || rec.category === 'anime' || rec.category === 'comic') rec.progress = 1;
          if (rec.category === 'book') rec.progress = 0;
          saveRecords();
          renderHome();
          showToast(`'${rec.title}' 시작!`);
        } else if (act === 'incDrama') {
          const total = Math.max(1, Number(rec.total) || (rec.category === 'anime' ? 12 : 10));
          rec.progress = Math.min(total, (Number(rec.progress) || 0) + 1);
          if (rec.progress >= total) {
            rec.status = 'done';
            showToast(`🎉 '${rec.title}' 완주 완료!`);
            evaluateStampbookChallenges(true);
          } else {
            showToast(`${rec.progress}/${total}화 시청 완료`);
          }
          saveRecords();
          renderHome();
        } else if (act === 'incComic') {
          const total = Math.max(1, Number(rec.total) || 10);
          rec.progress = Math.min(total, (Number(rec.progress) || 0) + 1);
          if (rec.progress >= total) {
            rec.status = 'done';
            showToast(`🎉 '${rec.title}' 완독 완료!`);
            evaluateStampbookChallenges(true);
          } else {
            showToast(`${rec.progress}/${total}권 읽기 완료`);
          }
          saveRecords();
          renderHome();
        } else if (act === 'editBookPage') {
          state.pageId = rec.id;
          document.getElementById('pageModalTitle').textContent = rec.title;
          document.getElementById('pCurrent').value = rec.progress || 0;
          document.getElementById('pTotal').value = rec.total || 300;
          openModal('pageModal');
        } else if (act === 'perk') {
          rec.perk = !rec.perk;
          saveRecords();
          renderHome();
          showToast(rec.perk ? '🖼️ 특전 보유로 표시됨' : '특전 보유 해제');
        } else if (act === 'owned') {
          rec.owned = !rec.owned;
          saveRecords();
          renderHome();
          showToast(rec.owned ? '📚 소장중으로 표시됨' : '소장중 해제');
        } else if (act === 'ost') {
          playOst(rec.id);
        } else if (act === 'editPoster') {
          openRecordModal(rec.id);
        } else if (act === 'openMemo') {
          state.memoId = rec.id;
          state.memoDeleteConfirm = false;
          const delBtn = document.getElementById('memoDeleteBtn');
          if (delBtn) {
            delBtn.textContent = '삭제';
            delBtn.style.background = '';
            delBtn.style.color = '#DC2626';
          }
          document.getElementById('memoModalTitle').textContent = rec.title;
          document.getElementById('memoModalSub').textContent = `${rec.creator || ''} · ${rec.venue || ''}`;
          document.getElementById('memoReviewPreview').textContent = rec.review || '등록된 한 줄 평이 없습니다.';
          document.getElementById('memoTextarea').value = rec.memo || '';
          openModal('memoModal');
        }
        return;
      }

      const scene = e.target.closest('[data-flip-id]');
      if (scene) {
        const id = scene.dataset.flipId;
        if (state.flippedIds.has(id)) state.flippedIds.delete(id);
        else state.flippedIds.add(id);
        scene.querySelector('.flip-card').classList.toggle('flipped', state.flippedIds.has(id));
      }
    });

    document.getElementById('memoSaveBtn').addEventListener('click', () => {
      const rec = state.records.find(r => r.id === state.memoId);
      if (rec) {
        rec.memo = document.getElementById('memoTextarea').value.trim();
        saveRecords();
        showToast('상세 메모가 저장되었습니다.');
      }
      closeModal('memoModal');
    });
    document.getElementById('memoEditFullBtn').addEventListener('click', () => {
      const id = state.memoId;
      closeModal('memoModal');
      openRecordModal(id);
    });
    function handleMemoCardDelete() {
      const id = state.memoId;
      const rec = state.records.find(r => r.id === id);
      if (!rec) return;
      const btn = document.getElementById('memoDeleteBtn');
      if (!state.memoDeleteConfirm) {
        state.memoDeleteConfirm = true;
        if (btn) {
          btn.textContent = '삭제 확인';
          btn.style.background = '#DC2626';
          btn.style.color = '#FFFFFF';
        }
        clearTimeout(state._memoDelTimer);
        state._memoDelTimer = setTimeout(() => {
          state.memoDeleteConfirm = false;
          if (btn) {
            btn.textContent = '삭제';
            btn.style.background = '';
            btn.style.color = '#DC2626';
          }
        }, 3000);
        return;
      }
      clearTimeout(state._memoDelTimer);
      state.memoDeleteConfirm = false;
      state.records = state.records.filter(r => r.id !== id);
      state.flippedIds.delete(id);
      state.settingsSelected.delete(id);
      state.wishlistSelected.delete(id);
      if (state.ostActiveId === id) {
        state.ostActiveId = null;
        state.ostIsPlaying = false;
        state.ostExpanded = false;
        renderOstPlayer();
      }
      saveRecords();
      closeModal('memoModal');
      renderAll();
      showToast(`'${rec.title}' 카드가 삭제되었습니다.`);
    }
    document.getElementById('memoModal').addEventListener('click', e => {
      if (e.target.closest('#memoDeleteBtn')) {
        handleMemoCardDelete();
      }
    });

    document.getElementById('savePageBtn').addEventListener('click', () => {
      const rec = state.records.find(r => r.id === state.pageId);
      if (rec) {
        const total = Math.max(1, Number(document.getElementById('pTotal').value) || 300);
        const cur = Math.max(0, Math.min(total, Number(document.getElementById('pCurrent').value) || 0));
        rec.total = total;
        rec.progress = cur;
        if (cur >= total) {
          rec.status = 'done';
          showToast(`🎉 '${rec.title}' 완독 완료!`);
          evaluateStampbookChallenges(true);
        } else {
          showToast(`${cur}/${total}p 업데이트 완료`);
        }
        saveRecords();
        renderHome();
      }
      closeModal('pageModal');
    });

    document.getElementById('formCatPills').addEventListener('click', e => {
      const btn = e.target.closest('[data-fcat]');
      if (!btn) return;
      state.form.category = btn.dataset.fcat;
      state.form.venue = '';
      document.getElementById('fVenueCustom').value = '';
      renderFormUI();
    });
    document.getElementById('fVenuePills').addEventListener('click', e => {
      const btn = e.target.closest('[data-fvenue]');
      if (!btn) return;
      state.form.venue = btn.dataset.fvenue;
      renderFormUI();
    });
    document.getElementById('fSentimentPills').addEventListener('click', e => {
      const btn = e.target.closest('[data-fsent]');
      if (!btn) return;
      state.form.sentiment = state.form.sentiment === btn.dataset.fsent ? '' : btn.dataset.fsent;
      renderFormUI();
    });
    document.getElementById('fExtraPills').addEventListener('click', e => {
      const btn = e.target.closest('[data-fextra]');
      if (!btn) return;
      const k = btn.dataset.fextra;
      state.form[k] = !state.form[k];
      renderFormUI();
    });
    ['fMyRating', 'fRt', 'fMeta', 'fMetaGame', 'fKyobo', 'fAladin'].forEach(id => {
      document.getElementById(id).addEventListener('input', updateLiveScore);
    });
    document.getElementById('fQuote').addEventListener('input', e => {
      document.getElementById('fQuoteCounter').textContent = `${e.target.value.length}/34`;
    });
    document.getElementById('ostYtSearchBtn').addEventListener('click', () => {
      const q = `${document.getElementById('fTitle').value.trim()} OST`;
      window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`, '_blank', 'noopener');
    });
    document.getElementById('saveRecordBtn').addEventListener('click', () => saveRecordFromForm(false));
    document.getElementById('dupConfirmProceedBtn')?.addEventListener('click', () => {
      const pending = state.pendingDupRecord;
      state.pendingDupRecord = null;
      closeModal('dupConfirmModal');
      if (pending) commitSavedRecord_(pending, null);
    });

    document.getElementById('filterModal').addEventListener('click', e => {
      const ym = e.target.closest('[data-year-mode]');
      if (ym) {
        const targetMode = ym.dataset.yearMode;
        const y = state.tempFilter.year;
        if (y.mode === targetMode) {
          y.mode = 'range';
          y.start = y.minY;
          y.end = y.maxY;
        } else {
          y.mode = targetMode;
          if (targetMode === 'single') {
            y.end = y.start;
          }
        }
        renderFilterModal();
        if (y.mode === 'custom') {
          setTimeout(() => document.getElementById('fltYearCustomInput')?.focus(), 30);
        }
        return;
      }
      const sm = e.target.closest('[data-score-mode]');
      if (sm) {
        const targetMode = sm.dataset.scoreMode;
        const s = state.tempFilter.score;
        s.mode = (s.mode === targetMode) ? 'all' : targetMode;
        renderFilterModal();
        return;
      }
      const se = e.target.closest('[data-flt-sent]');
      if (se) {
        const picked = se.dataset.fltSent;
        state.tempFilter.sentiment = (state.tempFilter.sentiment === picked) ? 'all' : picked;
        renderFilterModal();
        return;
      }
      const ex = e.target.closest('[data-flt-extra]');
      if (ex) {
        const k = ex.dataset.fltExtra;
        state.tempFilter.extra[k] = !state.tempFilter.extra[k];
        renderFilterModal();
      }
    });
    document.getElementById('filterModal').addEventListener('pointerdown', e => {
      const wrap = e.target.closest('#fltYearRangeWrap');
      if (!wrap || !state.tempFilter) return;
      const y = state.tempFilter.year;
      if (y.mode === 'single' || y.mode === 'custom') return;
      const sInp = document.getElementById('fltYearStartRange');
      const eInp = document.getElementById('fltYearEndRange');
      if (!sInp || !eInp) return;
      const rect = wrap.getBoundingClientRect();
      if (!rect.width) return;
      const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const targetYear = Math.round(y.minY + ratio * (y.maxY - y.minY));
      const distStart = Math.abs(targetYear - y.start);
      const distEnd = Math.abs(targetYear - y.end);
      if (distStart <= distEnd) {
        sInp.style.zIndex = '5';
        eInp.style.zIndex = '3';
      } else {
        eInp.style.zIndex = '5';
        sInp.style.zIndex = '3';
      }
    }, { passive: true });
    document.getElementById('filterModal').addEventListener('input', e => {
      const customInp = e.target.closest('#fltYearCustomInput');
      if (customInp) {
        state.tempFilter.year.customText = customInp.value;
        updateYearGaugeVisuals();
        return;
      }
      const scoreInp = e.target.closest('#fltScoreRange');
      if (scoreInp) {
        const s = state.tempFilter.score;
        s.value = Number(scoreInp.value);
        if (s.mode === 'all') {
          s.mode = 'gte';
          document.querySelectorAll('#fltScoreGauge [data-score-mode]').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.scoreMode === 'gte');
          });
        }
        updateScoreGaugeVisuals();
        return;
      }
      const startInp = e.target.closest('#fltYearStartRange');
      const endInp = e.target.closest('#fltYearEndRange');
      if (!startInp && !endInp) return;
      const y = state.tempFilter.year;
      if (y.mode === 'all') {
        y.mode = 'range';
        document.querySelectorAll('#fltYearGauge [data-year-mode]').forEach(btn => {
          btn.classList.remove('active');
        });
      }
      if (startInp) {
        const val = Number(startInp.value);
        if (y.mode === 'single') {
          y.start = val;
          y.end = val;
        } else {
          y.start = Math.min(val, y.end);
          if (val > y.end) startInp.value = String(y.start);
        }
      } else if (endInp) {
        const val = Number(endInp.value);
        y.end = Math.max(val, y.start);
        if (val < y.start) endInp.value = String(y.end);
      }
      updateYearGaugeVisuals();
    });
    document.getElementById('resetFilterBtn').addEventListener('click', () => {
      const { minY, maxY } = getRecordYearBounds();
      state.tempFilter = {
        year: { mode: 'all', start: minY, end: maxY, minY, maxY, customText: '' },
        score: { mode: 'all', value: 80 },
        sentiment: 'all',
        extra: { ost: false, filmAdapt: false, perk: false, serialDone: false, owned: false, seasonDone: false, noPoster: false }
      };
      renderFilterModal();
    });
    document.getElementById('applyFilterBtn').addEventListener('click', () => {
      const y = state.tempFilter.year;
      if (y.mode === 'custom' && !parseCustomYearInput(y.customText)) {
        showToast('직접입력 칸에 연도(예: 2024 또는 2015~2022)를 입력해 주세요.');
        return;
      }
      state.yearFilter = { mode: y.mode, start: y.start, end: y.end, customText: y.customText || '' };
      const s = state.tempFilter.score;
      state.scoreFilter = { mode: s.mode, value: s.value };
      state.sentiment = state.tempFilter.sentiment;
      state.extraFilters = { ...state.tempFilter.extra };
      sanitizeCategoryExtraFilters(state.category);
      closeModal('filterModal');
      renderHome();
    });

    document.getElementById('miniPlayerMeta').addEventListener('click', () => {
      state.ostExpanded = true;
      renderOstPlayer();
    });
    document.getElementById('miniToggleBtn').addEventListener('click', () => {
      state.ostIsPlaying = !state.ostIsPlaying;
      renderOstPlayer();
      renderHome();
    });
    document.getElementById('miniCloseBtn').addEventListener('click', () => {
      state.ostActiveId = null;
      state.ostIsPlaying = false;
      state.ostExpanded = false;
      renderOstPlayer();
      renderHome();
    });
    document.getElementById('ostMinimizeBtn').addEventListener('click', () => {
      state.ostExpanded = false;
      renderOstPlayer();
    });
    document.getElementById('ostModalCloseBtn').addEventListener('click', () => {
      state.ostExpanded = false;
      renderOstPlayer();
    });
    document.getElementById('ostOpenYtBtn').addEventListener('click', () => {
      const rec = state.records.find(r => r.id === state.ostActiveId);
      if (!rec) return;
      const url = rec.ostUrl || `https://www.youtube.com/results?search_query=${encodeURIComponent(rec.title + ' OST')}`;
      window.open(url, '_blank', 'noopener');
    });

    document.querySelectorAll('.subtab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.statsSubtab = btn.dataset.subtab;
        renderStats();
      });
    });
    document.getElementById('statsContent').addEventListener('change', e => {
      const sel = e.target.closest('#statsYearSelect, #statsDecadeSelect');
      if (!sel) return;
      state.statsPeriod = sel.value || 'all';
      renderStats();
    });
    document.getElementById('statsContent').addEventListener('click', e => {
      const infoBtn = e.target.closest('#monthlyScoreInfoBtn');
      if (infoBtn) {
        e.stopPropagation();
        document.getElementById('monthlyScoreInfoPopover')?.classList.toggle('hidden');
        return;
      }
      if (!e.target.closest('#monthlyScoreInfoPopover')) {
        document.getElementById('monthlyScoreInfoPopover')?.classList.add('hidden');
      }
      const periodPill = e.target.closest('[data-period]');
      if (periodPill) {
        state.statsPeriod = periodPill.dataset.period;
        renderStats();
        return;
      }
      const colTabBtn = e.target.closest('[data-collection-tab]');
      if (colTabBtn) {
        state.collectionTab = colTabBtn.dataset.collectionTab;
        state.trophyPage = 1;
        renderStats();
        return;
      }
      const comicVerBtn = e.target.closest('[data-comic-ver]');
      if (comicVerBtn) {
        state.comicCertVariant = Number(comicVerBtn.dataset.comicVer) === 2 ? 2 : 1;
        renderStats();
        return;
      }
      const emptySlot = e.target.closest('[data-empty-slot-hint]');
      if (emptySlot) {
        showToast(`🎟️ ${emptySlot.dataset.emptySlotHint}`);
        return;
      }
      const trophyBtn = e.target.closest('[data-trophy-cert]');
      if (trophyBtn) {
        const ch = evaluateStampbookChallenges(false).find(item => item.id === trophyBtn.dataset.trophyCert);
        const serial = Number(trophyBtn.dataset.trophySerial) || 1;
        if (ch) openCertModal(ch, serial);
        return;
      }
      const creatorCard = e.target.closest('[data-creator]');
      if (creatorCard) {
        openCreatorDossier(creatorCard.dataset.creator);
      }
    });

    document.querySelectorAll('[data-taste-subtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.tasteSubtab = btn.dataset.tasteSubtab;
        renderTasteBoard();
      });
    });
    document.getElementById('stampSummaryRow').addEventListener('click', e => {
      if (e.target.closest('#goTrophyTabBtn')) {
        state.tab = 'stats';
        state.statsSubtab = 'trophies';
        renderAll();
      }
    });
    document.getElementById('stampbookList').addEventListener('click', e => {
      const hiddenLocked = e.target.closest('[data-hidden-locked]');
      if (hiddenLocked) {
        showToast('관람완료시 해금됩니다');
        return;
      }

      const unwishSlot = e.target.closest('[data-stamp-unwish-title]');
      if (unwishSlot) {
        const title = unwishSlot.dataset.stampUnwishTitle;
        const key = normalizeTitleKey(title);
        const beforeLen = state.records.length;
        state.records = state.records.filter(r => !(r.status === 'wish' && normalizeTitleKey(r.title) === key));
        if (state.records.length !== beforeLen) {
          saveRecords();
          renderTasteBoard();
          showToast('위시리스트에서 취소되었습니다');
        }
        return;
      }

      const wishSlot = e.target.closest('[data-stamp-wish-title]');
      if (!wishSlot) return;
      const title = wishSlot.dataset.stampWishTitle;
      const rawCat = wishSlot.dataset.stampWishCat;
      const existing = state.records.find(r => normalizeTitleKey(r.title) === normalizeTitleKey(title));
      if (existing) return;

      const catMap = { '영화': 'movie', '드라마': 'drama', '게임': 'game', '책': 'book', '코믹스': 'comic', '만화': 'comic', '애니': 'anime', '애니메이션': 'anime' };
      const cat = catMap[rawCat] || 'movie';
      const today = new Date().toISOString().slice(0, 10);
      const newRec = {
        id: 'r_' + Date.now(),
        category: cat,
        status: 'wish',
        title,
        creator: '',
        date: today,
        venue: cat === 'game' ? 'Steam' : (cat === 'book' ? '종이책' : (cat === 'comic' ? '단행본' : (cat === 'anime' ? '라프텔' : 'CGV'))),
        myRating: 0,
        rt: null,
        meta: null,
        aladin: null,
        sentiment: '',
        ost: false,
        series: true,
        perk: false,
        filmAdapt: false,
        ostTitle: '',
        ostUrl: '',
        review: '스탬프북에서 담은 예정 작품',
        quote: '',
        memo: '',
        progress: 0,
        total: cat === 'anime' ? 12 : ((cat === 'drama' || cat === 'comic') ? 10 : (cat === 'book' ? 300 : 0))
      };
      newRec.theme = classifyTheme(newRec);
      state.records.unshift(newRec);
      saveRecords();
      updateWishlistBadge();
      renderTasteBoard();
      showToast('🛒 위시리스트 장바구니에 담겼습니다!');
    });
    document.getElementById('ticketFlipScene').addEventListener('click', () => {
      setTicketFlipped(!state.ticketFlipped);
    });
    document.querySelectorAll('[data-ticket-variant]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!state.currentCertChallenge) return;
        const v = Number(btn.dataset.ticketVariant) === 2 ? 2 : 1;
        if (state.currentCertVariant === v) return;
        if (state.ticketFlipped) setTicketFlipped(false);
        if (state.currentCertChallenge.collectionTab === 'comic') {
          state.comicCertVariant = v;
        }
        const flipScene = document.getElementById('ticketFlipScene');
        if (flipScene) {
          flipScene.classList.toggle('holo-v2', state.currentCertChallenge.collectionTab === 'comic' && v === 2);
        }
        applyTicketVariantView(state.currentCertChallenge, state.currentCertSerial, v);
      });
    });

    document.getElementById('themeGrid').addEventListener('click', e => {
      const pinBtn = e.target.closest('[data-pin-theme-id]');
      if (pinBtn) {
        e.stopPropagation();
        togglePinTheme(pinBtn.dataset.pinThemeId);
        return;
      }
      const card = e.target.closest('[data-theme-id]');
      if (card) openRecModal(card.dataset.themeId);
    });
    document.getElementById('recModalPinBtn').addEventListener('click', () => {
      if (state.activeThemeDetail) togglePinTheme(state.activeThemeDetail.id);
    });
    document.querySelectorAll('[data-theme-modal-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.themeModalTab = btn.dataset.themeModalTab;
        renderThemeDetailModal();
      });
    });
    document.getElementById('recModalBody').addEventListener('click', e => {
      const btn = e.target.closest('[data-rec-idx]');
      if (!btn || btn.disabled || !state.activeThemeDetail) return;
      const recs = enforceOnePerCategory(state.activeThemeDetail.recommendations);
      const item = recs[Number(btn.dataset.recIdx)];
      if (!item) return;
      const newRec = {
        id: 'r_' + Date.now(),
        category: item.cat,
        status: 'wish',
        title: item.title,
        creator: item.creator,
        date: '2026-12-31',
        venue: item.ott,
        myRating: 0,
        rt: item.rt ?? null,
        meta: item.meta ?? null,
        aladin: item.aladin ?? null,
        sentiment: '',
        ost: false,
        series: false,
        perk: false,
        filmAdapt: false,
        ostTitle: '',
        ostUrl: '',
        review: item.review,
        quote: '',
        memo: 'AI 취향보드 추천으로 위시리스트에 추가됨.',
        progress: 0,
        total: item.cat === 'drama' ? 10 : (item.cat === 'book' ? 350 : 0)
      };
      newRec.theme = classifyTheme(newRec);
      state.records.unshift(newRec);
      saveRecords();
      btn.textContent = '담김 ✓';
      btn.classList.add('added');
      btn.disabled = true;
      updateWishlistBadge();
      renderThemeDetailModal();
      if (state.tab === 'taste') renderTasteBoard();
      showToast('🛒 위시리스트 장바구니에 담겼습니다!');
    });

    document.getElementById('autoFetchBtn').addEventListener('click', runAutoFetchMetadata);
    document.getElementById('clearPosterBtn').addEventListener('click', () => {
      state.form.fallbackPoster = '';
      state.form.driveFileId = '';
      updatePosterPreviewUI('', '포스터가 제거되었습니다.');
    });
    document.getElementById('autoFetchCandidates').addEventListener('click', e => {
      const btn = e.target.closest('[data-cand-idx]');
      if (!btn) return;
      const box = document.getElementById('autoFetchCandidates');
      const items = box._items || [];
      const item = items[Number(btn.dataset.candIdx)];
      if (item) applyFetchedCandidate(item);
    });
    document.getElementById('saveScoreWeightsBtn').addEventListener('click', () => {
      const my = Math.max(0, Number(document.getElementById('wMyInput').value) || 0);
      const ext1 = Math.max(0, Number(document.getElementById('wExt1Input').value) || 0);
      const ext2 = Math.max(0, Number(document.getElementById('wExt2Input').value) || 0);
      if (my + ext1 + ext2 <= 0) {
        showToast('비율 합계는 0보다 커야 합니다.');
        return;
      }
      state.scoreWeights = { my, ext1, ext2 };
      saveScoreWeights();
      syncScoreWeightsUI();
      miniTicketThumbCache.clear();
      renderAll();
      showToast(`⚖️ 점수 계산 비율(${my}:${ext1}:${ext2})이 적용되었습니다.`);
    });
    document.getElementById('resetScoreWeightsBtn').addEventListener('click', () => {
      state.scoreWeights = { my: 70, ext1: 15, ext2: 15 };
      saveScoreWeights();
      syncScoreWeightsUI();
      miniTicketThumbCache.clear();
      renderAll();
      showToast('⚖️ 기본 비율(70:15:15)로 초기화되었습니다.');
    });
    document.getElementById('saveProxyUrlBtn').addEventListener('click', () => {
      const val = document.getElementById('proxyUrlInput').value.trim();
      try {
        if (val) localStorage.setItem(PROXY_URL_STORAGE, val);
        else localStorage.removeItem(PROXY_URL_STORAGE);
      } catch (e) {}
      updateProxyUrlStatus();
      showToast('🌐 중계 서버 URL이 저장되었습니다.');
    });
    document.getElementById('saveGeminiKeyBtn').addEventListener('click', () => {
      const val = document.getElementById('geminiApiKeyInput').value.trim();
      try {
        if (val) localStorage.setItem(GEMINI_KEY_STORAGE, val);
        else localStorage.removeItem(GEMINI_KEY_STORAGE);
      } catch (e) {}
      updateAiEngineBadge();
      showToast(val ? '🤖 Gemini API 키가 저장되었습니다.' : 'Gemini API 키가 해제되었습니다.');
      if (val) {
        const today = getLocalTodayKey();
        const savedDaily = loadDailyThemesState();
        if (!savedDaily || savedDaily.geminiDate !== today) {
          runDailyGeminiRefresh(today);
        }
      }
    });

    document.getElementById('settingsSearch').addEventListener('input', renderSettings);
    document.getElementById('settingsCatFilter').addEventListener('change', renderSettings);
    document.getElementById('settingsList').addEventListener('change', e => {
      const cb = e.target.closest('[data-sel-id]');
      if (!cb) return;
      if (cb.checked) state.settingsSelected.add(cb.dataset.selId);
      else state.settingsSelected.delete(cb.dataset.selId);
      document.getElementById('deleteSelectedBtn').textContent = `선택 삭제 (${state.settingsSelected.size})`;
    });
    document.getElementById('settingsList').addEventListener('click', e => {
      const del = e.target.closest('[data-del-id]');
      if (!del) return;
      const id = del.dataset.delId;
      if (state.deleteConfirmId === id) {
        state.records = state.records.filter(r => r.id !== id);
        state.settingsSelected.delete(id);
        state.deleteConfirmId = null;
        saveRecords();
        renderSettings();
        renderAll();
        showToast('콘텐츠가 삭제되었습니다.');
      } else {
        state.deleteConfirmId = id;
        renderSettings();
      }
    });
    document.getElementById('deleteSelectedBtn').addEventListener('click', () => {
      if (!state.settingsSelected.size) { showToast('삭제할 항목을 선택해 주세요.'); return; }
      state.records = state.records.filter(r => !state.settingsSelected.has(r.id));
      const cnt = state.settingsSelected.size;
      state.settingsSelected.clear();
      saveRecords();
      renderSettings();
      renderAll();
      showToast(`${cnt}개 콘텐츠가 삭제되었습니다.`);
    });
    const sampleIdSet = new Set(SAMPLE_RECORDS.map(r => r.id));
    let clearSampleConfirm = false;
    document.getElementById('clearSampleBtn').addEventListener('click', () => {
      const btn = document.getElementById('clearSampleBtn');
      const hasSample = state.records.some(r => sampleIdSet.has(r.id));
      if (!hasSample) {
        showToast('삭제할 샘플 데이터가 없습니다.');
        return;
      }
      if (!clearSampleConfirm) {
        clearSampleConfirm = true;
        btn.textContent = '정말 삭제하기';
        btn.style.background = '#DC2626';
        btn.style.color = '#FFFFFF';
        setTimeout(() => {
          clearSampleConfirm = false;
          if (btn) {
            btn.textContent = '샘플 데이터 삭제하기';
            btn.style.background = '';
            btn.style.color = '#DC2626';
          }
        }, 3000);
        return;
      }
      clearSampleConfirm = false;
      btn.textContent = '샘플 데이터 삭제하기';
      btn.style.background = '';
      btn.style.color = '#DC2626';
      const before = state.records.length;
      state.records = state.records.filter(r => !sampleIdSet.has(r.id));
      const removed = before - state.records.length;
      state.settingsSelected.clear();
      try { localStorage.setItem(SAMPLE_CLEARED_KEY, '1'); } catch (e) {}
      saveRecords();
      renderSettings();
      renderAll();
      showToast(`샘플 데이터 ${removed}개가 삭제되었습니다.`);
    });

    document.getElementById('restoreSampleBtn').addEventListener('click', () => {
      const existingMap = new Map(state.records.map(r => [r.id, r]));
      const restoredSamples = SAMPLE_RECORDS.map(r => existingMap.get(r.id) || { ...r, theme: classifyTheme(r) });
      const customRecords = state.records.filter(r => !sampleIdSet.has(r.id));
      state.records = [...restoredSamples, ...customRecords];
      state.settingsSelected.clear();
      try { localStorage.removeItem(SAMPLE_CLEARED_KEY); } catch (e) {}
      saveRecords();
      renderSettings();
      renderAll();
      showToast('샘플 데이터가 복원되었습니다.');
    });

    document.querySelectorAll('[data-close]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll('.modal-backdrop, .ticket-modal-backdrop').forEach(bg => {
      bg.addEventListener('click', e => {
        if (e.target === bg) {
          if (bg.id === 'accountModal' && !state.cloudUser) {
            showToast('🔐 로그인 후 이용할 수 있습니다.');
            return;
          }
          if (bg.id === 'ostModal') {
            state.ostExpanded = false;
            renderOstPlayer();
          } else {
            bg.classList.add('hidden');
          }
        }
      });
    });
  }

  /* ===== INIT ===== */
  function bootApp() {
    if (bootApp._done) return;
    bootApp._done = true;
    try {
      applyTheme(localStorage.getItem(THEME_KEY) === 'dark');
      applyDeviceMode(localStorage.getItem(DEVICE_MODE_KEY) || 'auto');
      applyUiScale(Number(localStorage.getItem(UI_SCALE_KEY)) || 100);
      loadScoreWeights();
      loadRecords();
      loadFriendsState();
      loadCloudAuth();
      syncShareSettingsUI();
      updateCloudAccountUI();
      if (state.cloudUser) {
        setTimeout(() => pushCloudSync(true), 800);
      }
      loadAiThemes();
      updateAiEngineBadge();
      evaluateStampbookChallenges(false);
      loadExternalChallengeCatalog();
      bindEvents();
      renderAll();
    } catch (err) {
      console.error('bootApp error:', err);
      showToast('초기화 중 오류가 발생했습니다. 새로고침해 주세요.');
    }
  }
  window.addEventListener('DOMContentLoaded', bootApp);
  if (document.readyState !== 'loading') bootApp();
})();
// cache-sync v8
// build-v55
