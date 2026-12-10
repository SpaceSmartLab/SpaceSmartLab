# Space Smart Lab 홈페이지

정적 사이트입니다. 서버·DB 없이 파일만으로 동작합니다.

## 파일
- index.html : 페이지 전체 (평소 수정 안 함)
- projects.js : 과제·실증 (형식은 파일 안 주석)
- news.js : 뉴스 (월 1회 추가, NEWS_UPDATED 날짜 수정)
- members.js : 구성원·졸업생 (ALUMNI 배열)
- prof.js : 교수 사진 파일명, 연락처
- pubs-*.js : 논문·특허·수상 (한 줄이 한 건)

## 배포 (GitHub Pages, 무료)
1. GitHub에 저장소 생성 후 이 폴더의 파일을 올림
2. Settings > Pages > Branch: main / root 선택
3. 주소: https://<계정>.github.io/<저장소>/
4. 도메인은 Settings > Pages > Custom domain에 입력 (도메인은 별도 구매, 연 1~2만원대)

Cloudflare Pages, Netlify도 같은 방식(폴더 업로드)으로 가능합니다.

## 월 1회 유지관리
- 뉴스: news.js 맨 위에 한 줄 추가, NEWS_UPDATED 수정
- 신규 논문: pubs-journal.js 등에 A("j","2027.03","제목","저자","학술지"); 한 줄 추가
- 사진: 이미지 파일을 같은 폴더에 올리고 prof.js / projects.js에 파일명 입력


## 사진·CV·LinkedIn 추가
- 교수: prof.js의 photo("moon.jpg"), linkedin("https://...") 입력. CV는 Moon_CV_202612.pdf (새 파일로 바꾸면 prof.js의 cv 값도 변경)
- 구성원: members.js 각 항목의 photo, cv, linkedin 입력 (비우면 표시 안 됨). 사진 파일은 index.html과 같은 위치에 업로드
- 책 링크: prof.js books 항목 세 번째 값에 주소 추가
