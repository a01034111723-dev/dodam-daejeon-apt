# 도담부동산 계약진행현황판 (`/status/`)

고객 한 분당 링크 하나로 보여 주는 계약 진행 현황 페이지입니다.
실거래가 앱(`/`)과 같은 도담부동산 톤을 쓰고, 검색엔진에는 노출되지 않습니다(`noindex, nofollow`).

- 기본(관리·시연용): `https://a01034111723-dev.github.io/dodam-daejeon-apt/status/`
- 고객 전용: `https://a01034111723-dev.github.io/dodam-daejeon-apt/status/?c=<토큰>`

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 껍데기 (내용은 JS가 그림) |
| `status.css` | 스타일 (모바일 퍼스트) |
| `status.js` | 라우팅(`?c=`)·타임라인·준비물 체크(localStorage) |
| `data/index.json` | 관리용 화면에 뜨는 샘플·고객 목록 |
| `data/<토큰>.json` | 고객 1명의 진행 단계·준비물·안내 메모 |
| `sw.js` | 이 경로 전용 서비스 워커 (현황은 항상 최신 → 네트워크 우선) |

## 고객 추가 방법

1. `data/` 에 `<토큰>.json` 을 만든다. 토큰은 영문·숫자 8~16자 무작위(예: `hd7k2m9x4p`).
2. `data/index.json` 의 `samples` 배열에 `token`, `customer`, `property`, `stepNo`, `stepTitle`, `due` 를 추가한다.
3. `git add . && git commit -m "..." && git push` 후 1~2분 뒤 접속 확인.
4. 관리 화면에서 **링크 복사** → 고객에게 문자 발송.

고객 JSON의 `steps[].state` 는 `done` / `active` / `todo` 중 하나이고, `due` 가 있으면 D-day는 오늘 날짜 기준으로 자동 계산됩니다.
`data/index.json` 에는 고객 이름·단지·단계까지만 넣고, 연락처·메모 같은 민감한 내용은 넣지 않습니다.

## 주의

- 공개 저장소입니다. 실제 고객 개인정보(연락처·주민번호·상세 주소)는 넣지 않습니다.
- 고객 화면에는 본인 데이터만 그리지만, `/status/data/` 자체는 파일 단위로 열립니다. 토큰을 추측하기 어렵게 무작위로 두고, 목록(`index.json`)에는 최소 정보만 담습니다.
- 기존 실거래가 앱(`/index.html`, `/data/`, `/app.js` …)은 이 작업에서 건드리지 않았습니다.
