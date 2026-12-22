// [스퀘어짐 아카이브 공통 연동 설정]
// 아래 API_URL 따옴표 안에 Google Apps Script(Code.gs) 배포 후 발급받은 '웹 앱 URL'을 붙여넣으세요.
// 예: "https://script.google.com/macros/s/AKfycbx.../exec"
// 2026-12-15 정영록 님 요청: 트레이너 25명 전원에 이름+`쌤` 호칭(nickname)을 함께 표기합니다.
//   · 지점 홈페이지·llms.txt·FAQ·card.html·admin.html은 이 nickname 값을 그대로 씁니다(임의 변경 금지).
window.SQUAREGYM_ARCHIVE_CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbzb1YIpeQl3JllHurIdrTcgAjyHJGnWc_UKoVDYhrQlAtp5Ky6pclYPKEWaPiDcDLPY/exec", // Code.gs 웹 앱 배포 URL
  GA_MEASUREMENT_ID: "G-X0ZCRHCZNH", // 구글 애널리틱스4(GA4) 측정 ID (예: G-XXXXXXXXXX) — 비워두면 자동 대기, 입력 시 즉시 추적 // 비어 있으면 아래 기본 샘플 데이터로 표시되며, URL 입력 즉시 구글 시트 실시간 데이터로 자동 전환됩니다.
  FALLBACK_BRANCHES: {
    dangsan: {
      branch_code: "dangsan",
      branch_name: "스퀘어짐 당산점",
      short_name: "당산점",
      station_info: "당산역 도보권 · 영등포구 당산동",
      place_url: "https://m.place.naver.com/place/34363115/home",
      pt_booking_url: "https://m.booking.naver.com/booking/6/bizes/779950/items/6503783?theme=place&lang=ko&area=ple"
    },
    yangcheon: {
      branch_code: "yangcheon",
      branch_name: "스퀘어짐 양천향교점",
      short_name: "양천향교점",
      station_info: "양천향교역 도보권 · 강서구 가양동/마곡 인접",
      place_url: "https://m.place.naver.com/place/1654057593/home",
      pt_booking_url: "https://m.booking.naver.com/booking/6/bizes/649268/items/6001379?theme=place&lang=ko&area=ple"
    },
    jeungsan: {
      branch_code: "jeungsan",
      branch_name: "스퀘어짐 증산점",
      short_name: "증산점",
      station_info: "증산역 도보권 · 은평구 증산동",
      place_url: "https://m.place.naver.com/place/13548301/home",
      pt_booking_url: "https://m.booking.naver.com/booking/13/bizes/572928/items/6501273?theme=place&lang=ko&area=ple"
    },
    gajwa: {
      branch_code: "gajwa",
      branch_name: "스퀘어짐 가좌점",
      short_name: "가좌점",
      station_info: "가좌역 도보권 · 서대문구 남가좌동",
      place_url: "https://m.place.naver.com/place/136380376/home",
      pt_booking_url: "https://m.booking.naver.com/booking/6/bizes/329321/items/3790714?theme=place&lang=ko&area=ple"
    }
  },
  FALLBACK_TRAINERS: [
    { trainer_id: "ds_rio", branch_code: "dangsan", nickname: "리오쌤", name_title: "리오 트레이너", specialty: "통증 완화 케어 · 체형 밸런스", intro_quote: "기초 움직임부터 차근차근 잡아드립니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "ds8r2k91", booking_url: "https://m.booking.naver.com/booking/6/bizes/779950/items/8252743?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/dangsan/images/inline/dangsan-trainer-rio-poster.jpg" , is_active: true, upper_photo: "photos/dangsan/당산점_리오_트레이너.jpg", poster_photo: "photos/dangsan/원본프로필카드/당산점_리오_트레이너_프로필원본.jpg" },
    { trainer_id: "ds_allen", branch_code: "dangsan", nickname: "앨런쌤", name_title: "앨런 트레이너", specialty: "체지방 감량 · 바디프로필", intro_quote: "무리한 절식 없이 지속 가능한 식단과 루틴을 만듭니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "ds4a9m17", booking_url: "https://m.booking.naver.com/booking/6/bizes/779950/items/8252745?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/dangsan/images/inline/dangsan-trainer-allen-poster.jpg" , is_active: true, upper_photo: "photos/dangsan/당산점_앨런_트레이너.jpg", poster_photo: "photos/dangsan/원본프로필카드/당산점_앨런_트레이너_프로필원본.jpg" },
    { trainer_id: "ds_dean", branch_code: "dangsan", nickname: "딘쌤", name_title: "딘 트레이너", specialty: "여성 다이어트 · 코어 컨디셔닝", intro_quote: "체형과 생활 패턴에 맞춘 1:1 밀착 코칭을 진행합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "ds7d3p52", booking_url: "https://m.booking.naver.com/booking/6/bizes/779950/items/8252747?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/dangsan/images/inline/dangsan-trainer-dean-poster.jpg" , is_active: true, upper_photo: "photos/dangsan/당산점_딘_트레이너.jpg", poster_photo: "photos/dangsan/원본프로필카드/당산점_딘_트레이너_프로필원본.jpg" },
    { trainer_id: "ds_mark", branch_code: "dangsan", nickname: "마크쌤", name_title: "마크 트레이너", specialty: "밸런스 · 체형 교정 케어", intro_quote: "좌우 불균형과 굽은 자세 개선을 돕습니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "ds2m6q84", booking_url: "https://m.booking.naver.com/booking/6/bizes/779950/items/8252748?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/dangsan/images/inline/dangsan-trainer-mark-poster.jpg" , is_active: true, upper_photo: "photos/dangsan/당산점_마크_트레이너.jpg", poster_photo: "photos/dangsan/원본프로필카드/당산점_마크_트레이너_프로필원본.jpg" },
    { trainer_id: "ds_ho", branch_code: "dangsan", nickname: "호쌤", name_title: "호 트레이너", specialty: "근력 향상 · 전신 컨디셔닝", intro_quote: "초보자도 안전하게 중량을 다룰 수 있게 지도합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "ds9h1w63", booking_url: "https://m.booking.naver.com/booking/6/bizes/779950/items/8252749?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/dangsan/images/inline/dangsan-trainer-ho-poster.jpg" , is_active: true, upper_photo: "photos/dangsan/당산점_호_트레이너.jpg", poster_photo: "photos/dangsan/원본프로필카드/당산점_호_트레이너_프로필원본.jpg" },
    { trainer_id: "ds_jin", branch_code: "dangsan", nickname: "진쌤", name_title: "진 트레이너", specialty: "생활 습관 · 밀착 다이어트", intro_quote: "매일 식단과 컨디션을 세심하게 체크해 드립니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "ds5j8v40", booking_url: "https://m.booking.naver.com/booking/6/bizes/779950/items/8252750?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/dangsan/images/inline/dangsan-trainer-jin-poster.jpg" , is_active: true, upper_photo: "photos/dangsan/당산점_진_트레이너.jpg", poster_photo: "photos/dangsan/원본프로필카드/당산점_진_트레이너_프로필원본.jpg" },

    { trainer_id: "yc_kai", branch_code: "yangcheon", nickname: "케이쌤", name_title: "케이 트레이너", specialty: "체지방 감량 · 직장인 집중 케어", intro_quote: "바쁜 직장인 일정에 맞춘 효율적인 루틴을 설계합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "yc3k7n19", booking_url: "https://m.booking.naver.com/booking/6/bizes/649268/items/7783698?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/yangcheon/images/trainers/kai-poster.jpg" , is_active: true, upper_photo: "photos/yangcheon/양천향교점_케이_트레이너.jpg", poster_photo: "photos/yangcheon/원본프로필카드/양천향교점_케이_트레이너_프로필원본.jpg" },
    { trainer_id: "yc_sunny", branch_code: "yangcheon", nickname: "써니쌤", name_title: "써니 트레이너", specialty: "여성 바디라인 · 코어 관리", intro_quote: "탄탄한 라인과 기초 체력을 동시에 길러드립니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "yc8s4m28", booking_url: "https://m.booking.naver.com/booking/6/bizes/649268/items/8214581?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/yangcheon/images/trainers/sunny-poster.jpg" , is_active: true, upper_photo: "photos/yangcheon/양천향교점_써니_트레이너.jpg", poster_photo: "photos/yangcheon/원본프로필카드/양천향교점_써니_트레이너_프로필원본.jpg" },
    { trainer_id: "yc_shint", branch_code: "yangcheon", nickname: "신트쌤", name_title: "신트 트레이너", specialty: "근비대 · 퍼포먼스 향상", intro_quote: "정확한 자극점과 점진적 과부하를 지도합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "yc2t9r65", booking_url: "https://m.booking.naver.com/booking/6/bizes/649268/items/7783454?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/yangcheon/images/trainers/shint-poster.jpg" , is_active: true, upper_photo: "photos/yangcheon/양천향교점_신트_트레이너.jpg", poster_photo: "photos/yangcheon/원본프로필카드/양천향교점_신트_트레이너_프로필원본.jpg" },
    { trainer_id: "yc_jina", branch_code: "yangcheon", nickname: "지나쌤", name_title: "지나 트레이너", specialty: "자세 교정 · 유연성 & 근력", intro_quote: "통증 없는 가동 범위 확보와 기초 근력을 만듭니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "yc6j1p83", booking_url: "https://m.booking.naver.com/booking/6/bizes/649268/items/7784034?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/yangcheon/images/trainers/jina-poster.jpg" , is_active: true, upper_photo: "photos/yangcheon/양천향교점_지나_트레이너.jpg", poster_photo: "photos/yangcheon/원본프로필카드/양천향교점_지나_트레이너_프로필원본.jpg" },
    { trainer_id: "yc_yohan", branch_code: "yangcheon", nickname: "요한쌤", name_title: "요한 트레이너", specialty: "체력 증진 · 다이어트 코칭", intro_quote: "초보자 눈높이에 맞춰 운동의 재미를 찾아드립니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "yc5y7w41", booking_url: "https://m.booking.naver.com/booking/6/bizes/649268/items/7783720?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/yangcheon/images/trainers/yohan-poster.jpg" , is_active: true, upper_photo: "photos/yangcheon/양천향교점_요한_트레이너.jpg", poster_photo: "photos/yangcheon/원본프로필카드/양천향교점_요한_트레이너_프로필원본.jpg" },
    { trainer_id: "yc_ung", branch_code: "yangcheon", nickname: "웅쌤", name_title: "웅 트레이너", specialty: "스트렝스 · 기초 체력 강화", intro_quote: "흔들리지 않는 코어와 전신 근력을 완성합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "yc9u3b54", booking_url: "https://m.booking.naver.com/booking/6/bizes/649268/items/7783707?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/yangcheon/images/trainers/ung-poster.jpg?v=20261216" , is_active: true, upper_photo: "photos/yangcheon/양천향교점_웅_트레이너.jpg", poster_photo: "photos/yangcheon/원본프로필카드/양천향교점_웅_트레이너_프로필원본.jpg?v=20261216" },
    { trainer_id: "yc_yoon", branch_code: "yangcheon", nickname: "윤쌤", name_title: "윤 트레이너", specialty: "슬림 다이어트 · 식단 밸런스", intro_quote: "일반식 위주의 현실적인 식단 관리를 돕습니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "yc4n8k72", booking_url: "https://m.booking.naver.com/booking/6/bizes/649268/items/7784041?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/yangcheon/images/trainers/yoon-poster.jpg" , is_active: true, upper_photo: "photos/yangcheon/양천향교점_윤_트레이너.jpg", poster_photo: "photos/yangcheon/원본프로필카드/양천향교점_윤_트레이너_프로필원본.jpg" },

    { trainer_id: "js_jena", branch_code: "jeungsan", nickname: "제나쌤", name_title: "제나 트레이너", specialty: "여성 체형 교정 · 바디 디자인", intro_quote: "섬세한 코칭으로 균형 잡힌 바디라인을 만듭니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "js7j2m94", booking_url: "https://m.booking.naver.com/booking/13/bizes/572928/items/8255105?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/jeungsan/images/trainers/jena-poster.jpg" , is_active: true, upper_photo: "photos/jeungsan/증산점_제나_트레이너.jpg", poster_photo: "photos/jeungsan/원본프로필카드/증산점_제나_트레이너_프로필원본.jpg" },
    { trainer_id: "js_kkang", branch_code: "jeungsan", nickname: "깡쌤", name_title: "깡 트레이너", specialty: "고강도 감량 · 스트렝스", intro_quote: "목표 기간 내 확실한 체력·체형 변화를 이끕니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "js3k6p18", booking_url: "https://m.booking.naver.com/booking/13/bizes/572928/items/8255092?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/jeungsan/images/trainers/kkang-poster.jpg" , is_active: true, upper_photo: "photos/jeungsan/증산점_깡_트레이너.jpg", poster_photo: "photos/jeungsan/원본프로필카드/증산점_깡_트레이너_프로필원본.jpg" },
    { trainer_id: "js_logan", branch_code: "jeungsan", nickname: "로건쌤", name_title: "로건 트레이너", specialty: "기능성 트레이닝 · 코어 강화", intro_quote: "일상생활이 편해지는 기능적 움직임을 지도합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "js8l4r39", booking_url: "https://m.booking.naver.com/booking/13/bizes/572928/items/8263875?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/jeungsan/images/trainers/logan-poster.jpg" , is_active: true, upper_photo: "photos/jeungsan/증산점_로건_트레이너.jpg", poster_photo: "photos/jeungsan/원본프로필카드/증산점_로건_트레이너_프로필원본.jpg" },
    { trainer_id: "js_ruma", branch_code: "jeungsan", nickname: "루마쌤", name_title: "루마 트레이너", specialty: "통증 완화 케어 · 시니어 맞춤", intro_quote: "관절 부담을 줄인 안전한 맞춤 운동을 진행합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "js5r9t61", booking_url: "https://m.booking.naver.com/booking/13/bizes/572928/items/8255119?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/jeungsan/images/trainers/ruma-poster.jpg" , is_active: true, upper_photo: "photos/jeungsan/증산점_루마_트레이너.jpg", poster_photo: "photos/jeungsan/원본프로필카드/증산점_루마_트레이너_프로필원본.jpg" },

    { trainer_id: "gj_jun", branch_code: "gajwa", nickname: "준쌤", name_title: "JUN 트레이너", specialty: "운동 습관 형성 · 기초 다지기", intro_quote: "혼자서도 운동할 수 있는 평생 습관을 만들어드립니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "gj2j8w45", booking_url: "https://m.booking.naver.com/booking/6/bizes/329321/items/8253411?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/gajwa/images/trainers/jun-poster.jpg" , is_active: true, upper_photo: "photos/gajwa/가좌점_JUN_트레이너.jpg", poster_photo: "photos/gajwa/원본프로필카드/가좌점_JUN_트레이너_프로필원본.jpg" },
    { trainer_id: "gj_woody", branch_code: "gajwa", nickname: "우디쌤", name_title: "WOODY 트레이너", specialty: "체력 증진 · 생활 다이어트", intro_quote: "건강한 라이프스타일과 꾸준한 체중 관리를 돕습니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "gj6w3n70", booking_url: "https://m.booking.naver.com/booking/6/bizes/329321/items/8253405?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/gajwa/images/trainers/woody-poster.jpg" , is_active: true, upper_photo: "photos/gajwa/가좌점_WOODY_트레이너.jpg", poster_photo: "photos/gajwa/원본프로필카드/가좌점_WOODY_트레이너_프로필원본.jpg" },
    { trainer_id: "gj_yang", branch_code: "gajwa", nickname: "양민석쌤", alias_note: "기존 예명: J쌤", name_title: "양민석 트레이너", specialty: "체형 교정 · 기능 향상 케어", intro_quote: "뼈대 정렬과 바른 자세를 바탕으로 운동 효율을 높입니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "gj9y5m23", booking_url: "https://m.booking.naver.com/booking/6/bizes/329321/items/8253420?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/gajwa/images/trainers/yang-poster.jpg" , is_active: true, upper_photo: "photos/gajwa/가좌점_양민석_트레이너.jpg", poster_photo: "photos/gajwa/원본프로필카드/가좌점_양민석_트레이너_프로필원본.jpg" },
    { trainer_id: "gj_louis", branch_code: "gajwa", nickname: "루이쌤", name_title: "LOUIS 트레이너", specialty: "베테랑 맞춤 코칭 · 근력 향상", intro_quote: "풍부한 현장 경험으로 개인별 최적 루틴을 제공합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "gj4l7k86", booking_url: "https://m.booking.naver.com/booking/6/bizes/329321/items/8253283?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/gajwa/images/trainers/louis-poster.jpg" , is_active: true, upper_photo: "photos/gajwa/가좌점_LOUIS_트레이너.jpg", poster_photo: "photos/gajwa/원본프로필카드/가좌점_LOUIS_트레이너_프로필원본.jpg" },
    { trainer_id: "gj_paul", branch_code: "gajwa", nickname: "폴쌤", name_title: "PAUL 트레이너", specialty: "초보자 눈높이 · 멘탈 & 루틴", intro_quote: "쉬운 동작 설명과 꾸준한 동기부여로 완주를 돕습니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "gj8p2v59", booking_url: "https://m.booking.naver.com/booking/6/bizes/329321/items/8253375?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/gajwa/images/trainers/paul-poster.jpg" , is_active: true, upper_photo: "photos/gajwa/가좌점_PAUL_트레이너.jpg", poster_photo: "photos/gajwa/원본프로필카드/가좌점_PAUL_트레이너_프로필원본.jpg" },
    { trainer_id: "gj_eric", branch_code: "gajwa", nickname: "에릭쌤", name_title: "ERIC 트레이너", specialty: "효율적 강도 설정 · 바디 셰이핑", intro_quote: "시간 대비 높은 운동 효율로 탄탄한 몸을 만듭니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "gj1e9r34", booking_url: "https://m.booking.naver.com/booking/6/bizes/329321/items/8253371?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/gajwa/images/trainers/eric-poster.jpg" , is_active: true, upper_photo: "photos/gajwa/가좌점_ERIC_트레이너.jpg", poster_photo: "photos/gajwa/원본프로필카드/가좌점_ERIC_트레이너_프로필원본.jpg" },
    { trainer_id: "gj_sol", branch_code: "gajwa", nickname: "솔쌤", name_title: "SOL 트레이너", specialty: "즐거운 운동 입문 · 다이어트", intro_quote: "몸의 쓰임을 쉽게 이해하며 즐겁게 감량합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "gj5s6t92", booking_url: "https://m.booking.naver.com/booking/6/bizes/329321/items/8253366?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/gajwa/images/trainers/sol-poster.jpg" , is_active: true, upper_photo: "photos/gajwa/가좌점_SOL_트레이너.jpg", poster_photo: "photos/gajwa/원본프로필카드/가좌점_SOL_트레이너_프로필원본.jpg" },
    { trainer_id: "gj_joo", branch_code: "gajwa", nickname: "주쌤", name_title: "JOO 트레이너", specialty: "바른 자세 교정 · 통증 완화 케어", intro_quote: "통증 없이 강한 몸을 만드는 안정화 운동을 지도합니다.", badge_type: "official", badge_label: "공식 트레이너", card_slug: "gj7j4b15", booking_url: "https://m.booking.naver.com/booking/6/bizes/329321/items/8253396?theme=place&lang=ko&area=ple", poster_url: "https://squaregym7979-byte.github.io/gajwa/images/trainers/joo-poster.jpg" , is_active: true, upper_photo: "photos/gajwa/가좌점_JOO_트레이너.jpg", poster_photo: "photos/gajwa/원본프로필카드/가좌점_JOO_트레이너_프로필원본.jpg" }
  ],
  FALLBACK_CASES: [
    {
      case_id: "202612-001",
      created_date: "2026-12-12",
      branch_code: "dangsan",
      trainer_id: "ds_rio",
      member_label: "30대 사무직 직장인 김OO님",
      period_goal: "12주 · 거북목·라운드숄더 밸런스 & 체지방 감량",
      result_summary: "체지방 -5.8kg · 골격근 +1.1kg · 어깨 가동범위 개선",
      hashtags: "#점심일반식 #주2회수업 #통증완화케어",
      coach_note: "장시간 좌식 근무로 흉추 가동성이 떨어져 있어 초기 4주는 코어 안정화와 호흡 패턴 교정에 집중했습니다. 야근 시 편의점 대체 식단 가이드를 병행해 무리 없이 감량했습니다.",
      meal_img_1: "",
      meal_img_2: ""
    },
    {
      case_id: "202612-002",
      created_date: "2026-12-11",
      branch_code: "dangsan",
      trainer_id: "ds_allen",
      member_label: "20대 후반 직장인 박OO님",
      period_goal: "10주 · 체지방 집중 감량 & 바디라인 정돈",
      result_summary: "체지방률 -6.4% · 허리둘레 -6.5cm",
      hashtags: "#회식대처루틴 #탄단지밸런스 #체지방감량",
      coach_note: "주 1~2회 외식이 있는 일정에 맞춰 전날·다음날 탄수화물 조절 루틴을 적용했습니다. 하체·등 대근육 위주 분할 루틴으로 기초대사량 저하를 막았습니다.",
      meal_img_1: "",
      meal_img_2: ""
    },
    {
      case_id: "202612-003",
      created_date: "2026-12-10",
      branch_code: "yangcheon",
      trainer_id: "yc_kai",
      member_label: "40대 초반 직장인 이OO님",
      period_goal: "12주 · 내장지방 감소 & 기초 체력 회복",
      result_summary: "체중 -7.2kg · 골격근량 유지 (+0.3kg)",
      hashtags: "#마곡직장인 #주말가족식사유지 #체력증진",
      coach_note: "극단적인 닭가슴살 식단 대신 아침 단백질 보충과 점심 일반식 절반 덜어내기 방식으로 접근해 3개월간 중도 포기 없이 완주하셨습니다.",
      meal_img_1: "",
      meal_img_2: ""
    },
    {
      case_id: "202612-004",
      created_date: "2026-12-09",
      branch_code: "jeungsan",
      trainer_id: "js_jena",
      member_label: "30대 여성 회원 최OO님",
      period_goal: "8주 · 골반 밸런스 & 하체 라인 개선",
      result_summary: "체지방 -3.9kg · 좌우 골반 비대칭 완화",
      hashtags: "#여성바디라인 #코어안정화 #부종관리",
      coach_note: "고관절 외회전 제한과 하체 부종 개선을 위해 폼롤러 근막 이완 후 둔근 활성화 루틴을 선행하고, 나트륨 조절 식단 피드백을 진행했습니다.",
      meal_img_1: "",
      meal_img_2: ""
    },
    {
      case_id: "202612-005",
      created_date: "2026-12-08",
      branch_code: "gajwa",
      trainer_id: "gj_jun",
      member_label: "20대 대학생 정OO님",
      period_goal: "10주 · 헬스 입문 & 개인 운동 루틴 자립",
      result_summary: "골격근 +2.4kg · 스쿼트·데드리프트 기본 자세 습득",
      hashtags: "#헬스초보탈출 #운동습관형성 #기초근력",
      coach_note: "수업 외 개인 운동 날에도 혼자 머신과 프리웨이트를 안전하게 다룰 수 있도록 매주 운동 일지 복습과 자세 피드백을 병행했습니다.",
      meal_img_1: "",
      meal_img_2: ""
    }
  ]
};

// ---- GA4 자동 초기화 및 이벤트 추적 헬퍼 (통합 1개 계정으로 지점/트레이너별 분류) ----
window.sgTrack = function(eventName, params) {
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
  } catch (e) {}
};

(function initSquareGymGA4() {
  var cfg = window.SQUAREGYM_ARCHIVE_CONFIG;
  if (!cfg || !cfg.GA_MEASUREMENT_ID) return;
  var id = cfg.GA_MEASUREMENT_ID.trim();
  if (!id) return;
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", id);
})();
