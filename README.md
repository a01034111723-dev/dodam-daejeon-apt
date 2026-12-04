# 도담부동산 · 대전 아파트·분양권 실거래가

대전광역시 아파트 매매·분양권 실거래가와 도안신도시 개발소식을 한 화면에서 보는 모바일 우선 웹앱(PWA)입니다.

- 운영: **도담부동산** · 대표 남미애 · 010-3411-1723
- 데이터: 국토교통부 실거래가 공개시스템 공개자료(계약일 기준) + 공개 개발뉴스
- 호스팅: GitHub Pages (정적 사이트, 서버 없음)

## 구성

```
index.html            화면
styles.css            디자인(딥 포레스트 그린 + 웜 아이보리)
app.js                필터·검색·정렬·요약·PWA 설치 처리
manifest.webmanifest  PWA 설정
sw.js                 오프라인 캐시 (data/*.json 은 네트워크 우선)
data/apt-trades.json      아파트 매매 실거래 (구·동·단지·면적·층·준공년도·계약일·금액·거래유형·해제)
data/presale-trades.json  분양권 매매 실거래 (위와 동일 + 분양권/입주권 구분)
data/news.json            단지소식·개발소식 (날짜·지역·단지·구분·제목·요약·출처)
data/loan-rates.json      대출·우대금리 (유형별 상품·금리·한도·조건·우대 체크리스트·기준일·출처)
data/meta.json            갱신일·기간·건수·유의사항·상담 연락처
```

## 데이터 갱신

`data/*.json` 파일만 교체하고 커밋·푸시하면 사이트에 바로 반영됩니다(서비스 워커가 JSON은 네트워크 우선으로 읽습니다).

```bash
git add data && git commit -m "data: 실거래가 갱신" && git push
```

## 검색 최적화 (2026-12-02)

- `robots.txt` — Googlebot·Yeti(네이버)·GPTBot·OAI-SearchBot·ClaudeBot·PerplexityBot·Google-Extended 등 검색·AI 크롤러 허용. 고객 계약현황 `/status/`는 개인 진행정보라 제외.
- `sitemap.xml` — 메인 URL(일 1회 갱신) + OG 이미지. `lastmod`는 데이터 갱신일에 맞춰 고치면 됩니다.
- `index.html` — canonical·og·twitter 메타, JSON-LD(`RealEstateAgent`+`LocalBusiness`, `WebSite`, `WebPage`, `FAQPage` 6문항), 본문 하단 단지·FAQ·소개 섹션.
- `images/og-cover.png` — SNS·AI 미리보기 카드(1200×630).
- 소유확인: `google6c0dc1345f8e2f33.html`(Google Search Console) + `<meta name="google-site-verification">` 태그. **이 파일과 태그는 지우면 소유확인이 풀립니다.**
- FAQ 문구를 고칠 때는 화면(`details`)과 JSON-LD `FAQPage`를 함께 고쳐야 합니다.
- `index.html`·`styles.css`를 고치면 `sw.js`의 `VERSION`을 올려야 사용자 화면에 반영됩니다(캐시 우선). 자산 URL의 `?v=` 값도 함께 갱신하세요.

## 공개 원칙

공개 저장소이므로 내부 매물장의 의뢰인 개인정보, 내부 문서 링크는 이 저장소에 두지 않습니다. 국토교통부가 공개하는 실거래가와 언론에 공개된 개발소식만 담습니다.
