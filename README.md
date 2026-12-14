# 출고 현황 보드 · 공개 데모 (Sample Data)
**Live Shipment Board — public demo**

TR(취출로봇) · SMUS 수주/출고 현황을 한 화면에서 보는 사내 보드의 **공개 데모**입니다.
GitHub Pages에서 바로 열립니다.

> ⚠️ **이 데모의 모든 값은 가상입니다.**
> 거래처명, 담당자(영업) 이름, 수주번호, 접수번호, 비고, 날짜는 전부 스크립트로 만든
> 샘플 데이터이며, 실제 회사·거래처·수주 정보와는 아무 관련이 없습니다.
> 데이터는 `tools/gen_sample_data.py`로 생성됩니다(TR 35건 · SMUS 15건).

## 보는 것

- **KPI** — 진행중 / 지연 / 임박(D-7) / 이번 주 / 이번 달 계획·실적
- **차트** — 월별 출고 실적(계획 vs 실적), 영업소별 미출고, 상태 분포
- **주간 출고 일정** — 이번 주부터 4주, 영업소 × 주 매트릭스
- **목록** — 상태·수주번호·거래처·모델·수량·영업소·영업·출고요청·D-Day·실제출고·비고
  검색(`/`), 영업소·영업·모델구분·상태 필터, 구간(진행중/지연/임박/전체/완료) 전환, 열 정렬
- **상세 드로어** — 행을 누르면 기본 정보와 일정 흐름(접수 → 수주 확정 → BASE 입고 → 출고)
- **내려받기** — 현재 목록을 엑셀(.xlsx)·CSV·JSON으로, 인쇄/PDF 저장
- **불러오기** — JSON 스냅샷, 엑셀, CSV를 끌어다 놓아 화면을 채우기
- **다크 모드** — 우측 상단 버튼

## 데모가 항상 살아 있게 보이는 이유

샘플 데이터의 날짜는 기준일(`data/snapshot.json`의 `anchor`)에 박혀 있습니다.
`assets/demo-mode.js`가 (오늘 − 기준일) 만큼 모든 날짜를 같은 일수만큼 옮기므로,
언제 열어도 **지연 · 임박 · 이번 달 · 완료** 건이 함께 보입니다. 값은 바뀌지 않고 날짜만 이동합니다.

## 구조

```
index.html               화면
assets/styles.css        스타일 (라이트/다크, 반응형)
assets/core.js           계산 로직 (KPI·구간·정렬·필터, DOM 없음)
assets/dataio.js         CSV · XLSX 내려받기/올리기
assets/app.js            화면 렌더링과 이벤트
assets/demo-mode.js      데모 모드 (날짜 이동)
data/snapshot.js         샘플 데이터 (window.SHIPMENT_SNAPSHOT)
data/snapshot.json       같은 데이터의 JSON
tools/gen_sample_data.py 가상 데이터 생성기 (재생성: python3 tools/gen_sample_data.py)
.github/workflows/deploy.yml  GitHub Pages 배포
```

외부 라이브러리·CDN을 쓰지 않습니다. 정적 파일만으로 동작합니다.

## 로컬에서 열기

```bash
python3 -m http.server 8000
# http://localhost:8000
```

(`index.html`을 파일로 바로 열어도 대부분 동작하지만, 로컬 서버로 여는 편이 확실합니다.)

## 데이터 다시 만들기

```bash
python3 tools/gen_sample_data.py     # data/snapshot.json, data/snapshot.js 재생성
```

## 배포

GitHub Pages가 **`gh-pages` 브랜치**를 그대로 올리는 방식입니다(빌드 없음, `.nojekyll` 포함).

```bash
git push origin main:gh-pages     # main 내용을 배포 브랜치로
```

주소: <https://lskajax-cloud.github.io/shipment-board-demo/>
저장소 → Settings → Pages 에서 Source 가 `gh-pages` / `/ (root)` 로 잡혀 있습니다.

> GitHub Actions 워크플로(`.github/workflows/deploy.yml`)로 바꾸고 싶다면, 파일을 저장소에
> 직접 올린 뒤(GitHub 웹 UI 또는 워크플로 권한이 있는 토큰) Settings → Pages → Source 를
> **GitHub Actions** 로 바꾸면 됩니다.
