# 경찰학 숫자 암기 트레이너

## GitHub에 올릴 때 가장 중요한 점
압축을 풀고 **`police-number-trainer` 폴더 안의 내용물 전체**를 GitHub 저장소 최상위(root)에 올리세요. `index.html`만 올리면 원문 이미지와 PDF가 표시되지 않습니다.

정상적인 저장소 구조는 다음과 같습니다.

```text
저장소(root)/
├── index.html
├── sw.js
├── manifest.webmanifest
├── README.md
├── CHANGELOG.md
└── assets/
    ├── page-01.jpg ~ page-27.jpg
    ├── original-number-summary.pdf
    ├── 2027-after-publication-supplement.pdf
    ├── filgi-note-supplement.pdf
    ├── icon-192.png
    └── icon-512.png
```

만약 `police-number-trainer` 폴더 자체를 저장소에 올렸다면 Pages 배포 경로가 그 폴더를 가리키도록 설정하거나, 폴더 안의 파일을 저장소 root로 옮기세요. 앱은 흔한 중첩 폴더 경로도 추가로 탐색합니다.

## 구성
- `index.html`: 학습 웹앱 본체
- `assets/page-01.jpg` ~ `page-27.jpg`: 기본 숫자정리 PDF 27쪽 이미지
- `assets/original-number-summary.pdf`: 기본 숫자정리 원본 PDF 전체
- `assets/2027-after-publication-supplement.pdf`: 2027 출간 이후 추록
- `assets/filgi-note-supplement.pdf`: 필기노트 추록 정리
- `sw.js`: 오프라인 캐시 (v4, 이전 캐시 자동 교체)
- `manifest.webmanifest`: 홈 화면 추가용 앱 정보

## 학습 기능
- 빈칸 문제, 암기 묶음, OX 훈련, 오답 복습
- 법령·규칙 목차별 학습: 경찰 인권보호 규칙, 경찰청 공무원 행동강령 등 36개 분류
- 홈에서 목차를 선택해 해당 목차의 암기·빈칸·OX로 바로 진입
- 암기 화면에서 목차별 핵심 숫자 전체 보기
- 원문 27쪽 이미지 넘겨보기
- 현재 페이지 크게 보기 및 원본 PDF 전체 열기
- 이미지 경로를 여러 위치에서 탐색하고, 로딩 실패 시 원인 안내
- 학습 기록은 사용 중인 브라우저의 로컬 저장소에 저장

## GitHub Pages 배포
1. ZIP 압축을 풉니다.
2. `police-number-trainer` 폴더 안의 **파일과 assets 폴더 전체**를 저장소 최상위(root)에 업로드합니다.
3. Settings → Pages → Deploy from a branch → `main` / `/ (root)`를 선택합니다.
4. 배포 후 Safari에서 사이트를 다시 엽니다.
5. 홈 화면에 추가한 앱이 이전 화면을 계속 보여주면 Safari에서 사이트를 한 번 직접 열어 새 서비스워커가 교체될 때까지 기다린 뒤 다시 실행합니다.

## 기존 기록
- 기존 학습 기록을 유지하는 저장소 키를 사용합니다.
- 서비스워커 캐시 버전을 v3로 올려 원문 파일을 새로 가져오도록 했습니다.

## 목차별 학습
- 기존의 넓은 주제 분류 대신 제공된 숫자정리와 추록의 법령·규칙 제목을 기준으로 36개 목차로 분리했습니다.
- 암기법·빈칸·OX에서 같은 목차 분류를 사용합니다.
- 목차별 암기 화면에는 기존 연상법과 해당 목차의 숫자 전체 목록을 함께 표시합니다.
