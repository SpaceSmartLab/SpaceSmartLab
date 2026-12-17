/* 구성원 정보. 값이 비어 있으면 화면에 표시되지 않습니다.
   photo: 사진 파일명 (members 폴더에 업로드, 예: "members/kim.jpg", 3:4 비율 권장) / cv: CV 파일명 또는 주소 / linkedin: 프로필 주소
   role: 과정·직위 / hist: 간단한 이력 / alias: 논문 저자명과 연결하는 이름들
   career: 경력 목록 [["2021.10–2022.02","기관 · 직위"], ...] 최신순으로 입력 (상세 화면의 경력 칸에 표시)
   works: 값이 있으면 논문 자동 연결 대신 이 목록을 실적으로 표시 ["유형","YYYY.MM","제목","저자","학술지·학회·특허번호",""] (유형: j 국외학술지, d 국내학술지, ci 국제학회, cd 국내학회, pt 특허)
   졸업생은 아래 ALUMNI 배열에 학위(degree), 졸업연도(year), 이름(n)을 추가 */
window.MEMBERS=[
 {
  "n": "김준섭",
  "en": "Jun-Sub Kim",
  "alias": [
   "김준섭",
   "Jun-Sub Kim",
   "Junsub Kim"
  ],
  "role": "박사수료",
  "hist": "",
  "topic": "",
  "photo": "members/kim_js.jpg",
  "cv": "",
  "linkedin": "https://www.linkedin.com/in/jun-sub-kim-666892274/",
  "career": [
   [
    "2026.09–현재",
    "단국대학교 건축공학과 박사과정"
   ],
   [
    "2026.01–현재",
    "스페이스마인드 CTO"
   ]
  ]
 },
 {
  "n": "이준오",
  "en": "Jun-Oh Lee",
  "alias": [
   "이준오"
  ],
  "role": "석사수료",
  "hist": "",
  "photo": "members/lee.jpg",
  "cv": "",
  "linkedin": ""
 },
 {
  "n": "조수현",
  "en": "Su-Hyun Jo",
  "alias": [
   "조수현"
  ],
  "role": "석사과정",
  "hist": "",
  "photo": "members/cho.jpg",
  "cv": "",
  "linkedin": ""
 },
 {
  "n": "신대웅",
  "career": [["", "단국대학교 건축공학과 박사과정"], ["", "(주)태인엠이씨 과장"], ["", "(주)우원엠앤이 팀장"]],
  "en": "Dae-Woong Shin",
  "alias": [
   "신대웅"
  ],
  "role": "박사수료",
  "hist": "",
  "photo": "members/shin_dw.png",
  "cv": "",
  "linkedin": ""
 },
 {
  "n": "김랑",
  "en": "Rang Kim",
  "alias": [
   "김랑"
  ],
  "role": "박사과정 · 파트타임",
  "hist": "",
  "photo": "members/kim_r.jpg",
  "cv": "",
  "linkedin": "https://www.linkedin.com/in/rangkim/",
  "works": [
   [
    "cd",
    "2017.11",
    "대학교 기숙사 전력사용량 절감을 위한 남녀 성별에 따른 사용 특성 비교",
    "이예린, 김랑, 문현준",
    "2017 친환경설비학회 추계학술발표대회",
    ""
   ],
   [
    "cd",
    "2018.11",
    "대학교 기숙사의 성별에 따른 전력에너지 사용량 차이와 원인분석",
    "이예린, 김랑, 문현준",
    "2018 친환경설비학회 추계학술발표대회",
    ""
   ],
   [
    "cd",
    "2019.10",
    "기계학습을 이용한 실제 평균 온열감(AMV) 분류",
    "김랑, 윤영란, 문현준",
    "2019 대한건축학회 추계학술발표대회",
    ""
   ],
   [
    "cd",
    "2020.04",
    "가변형 차양의 형태 선정을 위한 TOPSIS 접근방법",
    "김랑, 김선호, 문현준",
    "2020 대한건축학회 춘계학술발표대회",
    ""
   ],
   [
    "d",
    "2020.08",
    "다기준 의사결정기법과 기계학습을 이용한 가변형 차양의 최적 형태 도출",
    "김랑, 김선호, 이예린, 문현준",
    "한국생활환경학회지",
    ""
   ],
   [
    "cd",
    "2020.12",
    "중간기 가변형 차양의 최적 형태 도출을 위한 재실자 선호도 적용 기법",
    "김랑, 문현준",
    "2020 한국생활환경학회 추계 온라인 학술발표대회",
    ""
   ],
   [
    "ci",
    "2021.00",
    "Occupants' preference-centric decision-making approach for optimal shape determination of a movable shading device during the intermediate season",
    "Rang Kim, Hyeun Jun Moon",
    "HB2021",
    ""
   ],
   [
    "cd",
    "2022.10",
    "그린리모델링 우선 대상 건물의 선별을 위한 에너지 성능 분류 모델 개발",
    "김랑, 김영록",
    "2022 대한건축학회 추계학술발표대회",
    ""
   ],
   [
    "ci",
    "2023.00",
    "A data-driven framework for building energy benchmarking: Time-series decomposition, clustering and change-point regression",
    "Rang Kim, Yun-Dam Ko, Young-Rok Kim",
    "BS2023",
    ""
   ],
   [
    "ci",
    "2025.00",
    "Toward Deployable UBEM Solutions: Data and Policy-Driven Modeling Strategies in South Korea and France",
    "Rang Kim, WooSung Jeun, Dong Hyuk Yi",
    "BS2025",
    ""
   ]
  ],
  "career": [
   [
    "2026.09–현재",
    "단국대학교 건축공학과 박사과정(파트)"
   ],
   [
    "2022.03–현재",
    "주식회사 나인와트 수석연구원"
   ],
   [
    "2021.10–2022.02",
    "(주)나라컨트롤 주임연구원"
   ]
  ]
 },
 {
  "n": "모하마드푸르 가잘레",
  "career": [["2026.09–현재", "단국대학교 건축공학과 석사과정"], ["2025–현재", "대한민국 정부초청외국인장학생 (GKS-G)"], ["2015–2019.10", "Islamic Azad University, Shiraz Branch (이란) 건축공학 학사"]],
  "en": "Ghazaleh Mohammadpour",
  "alias": [
   "모하마드푸르 가잘레",
   "Mohammadpour Ghazaleh",
   "Ghazaleh Mohammadpour"
  ],
  "role": "석사과정",
  "hist": "",
  "photo": "members/ghazaleh.jpg",
  "cv": "",
  "linkedin": ""
 },
 {
  "n": "정서연",
  "en": "Seo-Yeon Jeong",
  "alias": [
   "정서연"
  ],
  "role": "학부연구생",
  "hist": "",
  "photo": "",
  "cv": "",
  "linkedin": ""
 },
 {
  "n": "박서진",
  "en": "Seo-Jin Park",
  "alias": [
   "박서진"
  ],
  "role": "학부연구생",
  "hist": "",
  "photo": "",
  "cv": "",
  "linkedin": ""
 },
 {
  "n": "손오성",
  "en": "Oh-Seong Son",
  "alias": [
   "손오성"
  ],
  "role": "박사수료 · 파트타임",
  "hist": "",
  "photo": "",
  "cv": "",
  "linkedin": "",
  "career": [
   [
    "현재",
    "서울주택도시개발공사(SH) 전략사업본부장"
   ]
  ]
 },
 {
  "n": "이슬기",
  "en": "Seul-Gi Lee",
  "alias": [
   "이슬기"
  ],
  "role": "행정연구원",
  "hist": "",
  "photo": "",
  "cv": "",
  "linkedin": ""
 }
];
window.ALUMNI=[
 {"degree":"석사","year":"2010","n":"박진우"},
 {"degree":"석사","year":"2010","n":"이준서"},
 {"degree":"석사","year":"2012","n":"김사겸"},
 {"degree":"석사","year":"2013","n":"김병국"},
 {"degree":"석사","year":"2013","n":"양수현"},
 {"degree":"석사","year":"2013","n":"김경민"},
 {"degree":"박사","year":"2016","n":"최민석"},
 {"degree":"박사","year":"2016","n":"유승호"},
 {"degree":"박사","year":"2018","n":"윤영란"},
 {"degree":"석사","year":"2019","n":"정대희"},
 {"degree":"석사","year":"2020","n":"상우헌"},
 {"degree":"석사","year":"2021","n":"김원식"},
 {"degree":"석사","year":"2021","n":"이예린"},
 {"degree":"석사","year":"2021","n":"이명훈"},
 {"degree":"석사","year":"2022","n":"노주연"},
 {"degree":"석사","year":"2022","n":"조천의"},
 {"degree":"박사","year":"2023","n":"김선호"},
 {"degree":"박사","year":"2024","n":"김정원"}
];
