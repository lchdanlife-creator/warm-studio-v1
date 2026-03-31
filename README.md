# LUNE — Warm Creative Studio Template

**Template ID**: `warm-studio-v1`
**Codename**: LUNE
**Stack**: Vanilla HTML / CSS / JS — 빌드 도구 불필요
**Target**: 감성 브랜드 소개 · 스튜디오 · 라이프스타일 · 뷰티/웰니스 · 개인 브랜드 · 소형 프리미엄 비즈니스

---

## 개요

기존 다크/테크 라인업(NEXUS, APEX)과 라이트 기업형(FORMA)과 완전히 다른 축의 템플릿.
"온화하고 부드러우며 감성적인, 그러나 싸 보이지 않는" 기준 템플릿.

### 기존 라인업과의 차별점

| 요소 | NEXUS / APEX | FORMA | LUNE |
|------|-------------|-------|------|
| 무드 | 다크 프리미엄 / 임팩트 | 라이트 프리미엄 / 기업형 | 웜 감성 / 조용한 고급 |
| 배경 | 블랙 / 딥다크 | 화이트 / 오프화이트 | 크림화이트 / 샌드 웜 |
| 텍스트 | 흰색 계열 | 딥네이비 | 딥 웜 브라운그레이 |
| 포인트 컬러 | 블루·시안 그라디언트 | 딥블루 | 테라코타 / 뮤트 로즈브라운 |
| 헤드라인 서체 | 강한 대형 산세리프 | 정제된 대형 | Cormorant Garamond (세리프·이탤릭) |
| 분위기 | 테크·에이전시·임팩트 | 전략·기업·신뢰 | 스튜디오·감성·조용한 브랜딩 |
| 타겟 업종 | AI·SaaS·테크 | 컨설팅·에이전시 | 뷰티·웰니스·스튜디오·F&B·개인브랜드 |

---

## 파일 구조

```
warm-studio-v1/
├── index.html   ← 페이지 구조 + 직접 수정 섹션 (EDIT 주석 위치)
├── style.css    ← 디자인 토큰 + 전체 스타일
├── config.js    ← 브랜드 정보 / SEO / 섹션 텍스트 (자동 반영)
├── main.js      ← DOM 적용 / 네비게이션 / 스크롤 / 폼
└── README.md    ← 이 파일
```

---

## 빠른 시작

1. 폴더 복제 → `03_build/[고객명]/`에 붙여넣기
2. `config.js` 열어 브랜드 정보 수정
3. `index.html`에서 `<!-- EDIT -->` 주석 위치 콘텐츠 수정
4. `style.css` `:root` 변수로 색상 조정 (선택)
5. 브라우저에서 `index.html` 열어 확인
6. Vercel / Netlify에 폴더 드래그로 배포

---

## 수정 가이드

### A. config.js 자동 반영 항목

| config 경로 | 반영 위치 |
|------------|---------|
| `brand.name` | 네비게이션 로고, 푸터 로고 |
| `brand.email` | 문의 섹션 이메일 링크 |
| `seo.title` | `<title>` 태그, OG title |
| `seo.description` | meta description, OG description |
| `hero.line1/2` | 히어로 헤드라인 (line2: 이탤릭·포인트 컬러) |
| `hero.description` | 히어로 서브타이틀 |
| `hero.cta` | 히어로 CTA 버튼 텍스트 |
| `intro.label/heading/body` | Intro 섹션 전체 |
| `services.label/heading` | 서비스 섹션 헤더 |
| `services.items[]` | 서비스 항목 4개 (number/title/description) |
| `philosophy.label/quote/quoteAuthor/body` | 철학 섹션 전체 |
| `work.label/heading` | 작업 섹션 헤더 |
| `work.items[]` | 포트폴리오 항목 (title/category/year) |
| `contact.label/line1/lineAccent/description/cta/ctaAlt` | 문의 섹션 전체 |
| `footer.copyright` | 푸터 저작권 |

### B. index.html 직접 수정 항목

| 요소 | 위치 | 수정 내용 |
|------|------|---------|
| 히어로 이미지 | `.hero__frame` 내부 | `<img src="...">` 추가, `.hero__placeholder` 제거 |
| 플로팅 배지 | `.hero__badge` | Est. 연도, 스튜디오 유형 |
| 네비 링크 | `.nav__links`, `.nav__mobile` | 링크 텍스트 / href |

---

## 색상 변경

`style.css` `:root` 블록:

```css
:root {
  --bg:       #FDFAF5;   /* 메인 배경 */
  --bg-alt:   #F4EFE6;   /* 섹션 대안 배경 */
  --bg-dark:  #211E1A;   /* 철학 섹션 다크 배경 */
  --text-1:   #23201C;   /* 헤드라인 */
  --accent:   #9E6B4E;   /* 포인트 컬러 (테라코타) */
}
```

**업종별 포인트 컬러 추천:**
- 뷰티 / 웰니스: `#A67B6E` (로즈 브라운)
- F&B / 카페: `#8B7355` (워밍 탠)
- 공간 / 인테리어: `#7A8A7A` (세이지)
- 개인 브랜드: `#9E6B4E` (기본 테라코타)

---

## 이미지 삽입 방법

히어로 영역에 실제 이미지 삽입:

```html
<!-- index.html: .hero__frame 내부 교체 -->
<div class="hero__frame">
  <img src="your-hero-image.jpg" alt="Studio work">
</div>
```

포트폴리오 이미지 삽입 (work 섹션):

```js
// config.js: work.items에 imageUrl 필드 추가
{ title: 'Project Name', category: 'Branding', year: '2025', imageUrl: 'work-01.jpg' }
```

```js
// main.js: work 렌더링 부분 수정
li.innerHTML = `
  <div class="work__item-img">
    ${item.imageUrl
      ? `<img src="${item.imageUrl}" alt="${item.title}">`
      : '<div class="work__item-img-inner"><span class="work__item-img-ph">Image</span></div>'}
  </div>
  ...
`;
```

---

## Contact 폼 연결

`main.js` > `[CONNECT ENDPOINT HERE]` 주석 위치에 삽입:

**Formspree:**
```js
const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  body: new FormData(form),
  headers: { Accept: 'application/json' },
});
if (!res.ok) throw new Error('failed');
```

---

## 비포함 기능

- 회원가입 / 로그인 / 관리자 페이지
- 결제 기능 / CMS
- 다국어 시스템
- 외부 API 자동 연동

---

## 배포

```bash
vercel deploy --prod
```

또는 Vercel / Netlify 대시보드에 폴더 드래그 앤 드롭.
