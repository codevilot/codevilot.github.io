# Codevilot

[Blog · English](https://codevilot.github.io/) · [블로그 · 한국어](https://codevilot.github.io/ko/)

하드웨어, 미들웨어, 소프트웨어를 넘나들며 해결한 문제와 직접 만든 도구를 공유합니다.
Markdown으로 글을 관리하고 Astro로 정적 페이지를 생성합니다.

## 로컬 실행

Node 22.22.1에서 확인했습니다. 빌드와 이력서 PDF 생성에는 Google Chrome이 필요합니다.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4322
```

## 글 작성

영어는 `src/posts/en/`, 한국어는 `src/posts/`에 같은 이름의 Markdown 파일을 추가합니다.
두 언어에서 파일명과 날짜, 분류를 일치시켜 주세요. 이미지 파일은 `src/posts/images/`에 두고
영어에서는 `../images/`, 한국어에서는 `./images/`로 참조합니다.
영어는 기본 경로, 한국어는 `/ko/`에서 제공하며 언어 선택은 브라우저에 저장됩니다.

기존 영문 글의 본문 초안은 [Helsinki-NLP OPUS-MT](https://huggingface.co/Helsinki-NLP/opus-mt-tc-big-ko-en)
모델로 로컬에서 생성하고 일부 문구를 수정했습니다. 서비스 실행 시 번역 모델은 필요하지 않습니다.

파일명이 URL의 마지막 경로가 됩니다.
날짜는 따옴표로 감싸 주세요.

```md
---
title: "새 글"
date: "2026-12-26"
tag: Systems
---

## 첫 번째 주제

본문
```

공통 검색과 테마는 `src/components/Layout.astro`, 홈 그래픽은 `src/omniware.ts`,
글 상세 화면은 `src/pages/[...lang]/posts/[id].astro`에서 관리합니다.
특정 글에만 필요한 데모는 Astro 컴포넌트에 마크업과 script를 함께 넣고
글 템플릿에서 post.id로 분기합니다.

## 도구 모음

`src/tools.ts` 배열에 도구 이름, 설명, 분류, 실행 주소를 추가합니다.
https://로 시작하는 주소는 새 탭에서 열립니다. 블로그 안에 직접 구현한 도구는
`src/pages/tools/` 아래에 페이지를 만들고 `tools/example/`처럼 상대 경로를 지정합니다.

## RSS와 사이트맵

글을 추가하면 한국어 피드 `/ko/rss.xml`과 영어 피드 `/rss.xml`이 자동으로 갱신됩니다.
각 페이지 하단의 RSS 링크에서 현재 언어의 피드를 열 수 있습니다.
`/sitemap.xml`에는 두 언어의 홈, 도구 모음, 글 주소를 포함합니다.
검색 제외로 설정한 이력서와 학습 페이지, 이전 주소의 리디렉션은 생략합니다.

## 이력서

`src/resume/profile.ts`에서 페이지와 DOCX, PDF의 공통 내용을 수정합니다.
`npm run build` 후 `dist/ko/resume/`에 정적 파일 세 개가 생성됩니다.
이력서와 내려받는 문서는 공개되므로 변경 전에 개인정보를 확인하세요.

## GitHub Pages 배포

`main` 브랜치에 푸시하면 [GitHub Actions](https://github.com/codevilot/codevilot.github.io/actions/workflows/pages.yml)가 사이트를 빌드하고 배포합니다.

GitHub Pages와 동일하게 루트 경로에서 정적 빌드를 확인합니다.

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4324
```

배포 대상은 dist/입니다. 게시글과 검색 색인 모두 공개 파일이므로 비공개 초안은 src/posts/ 밖에서 작성하세요.

## 브라우저 테스트

Chrome 설치 후 개발 서버를 켜고 `node check.mjs`를 실행합니다.
정적 미리보기는 `TEST_URL=http://127.0.0.1:4324/ node check.mjs`로 검사합니다.

## 웹 폰트

첫 화면에서 쓰는 Pretendard 글자를 `CodevilotUI`에, 나머지 한글을 `CodevilotText`에 담았습니다.
메뉴용 `CodevilotNav`는 Paperlogy에서 메뉴에 쓰는 글자만 추려 CSS에 포함합니다.
느린 연결에서는 `font-display: optional`로 첫 화면의 시스템 글꼴을 유지합니다.

일반 빌드는 저장소의 WOFF2를 사용합니다. 메뉴 문구가 바뀌거나 새 글에 빠진 글자가 있다면
`npm ci` 후 `fonttools[woff]`가 설치된 Python 환경에서 `python3 scripts/subset-fonts.py`를 실행하고
`src/styles/Codevilot*.woff2` 변경분도 커밋합니다.
