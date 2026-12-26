# Codevilot

[Blog · English](https://codevilot.github.io/blog/) · [블로그 · 한국어](https://codevilot.github.io/blog/ko/)

하드웨어, 미들웨어, 소프트웨어를 넘나들며 해결한 문제와 직접 만든 도구를 공유합니다.
Markdown으로 글을 관리하고 Astro로 정적 페이지를 생성합니다.

## 로컬 실행

Node 22.22.1에서 확인했습니다.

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

## GitHub Pages 배포

`main` 브랜치에 푸시하면 [GitHub Actions](https://github.com/codevilot/blog/actions/workflows/pages.yml)가 사이트를 빌드하고 배포합니다.

도메인 루트는 `npm run build`로 빌드합니다. GitHub Pages의 /blog/ 경로는 다음과 같이 확인합니다.

```sh
SITE_BASE=/blog/ npm run build
SITE_BASE=/blog/ npm run preview -- --host 127.0.0.1 --port 4324
```

배포 대상은 dist/입니다. 게시글과 검색 색인 모두 공개 파일이므로 비공개 초안은 src/posts/ 밖에서 작성하세요.

## 브라우저 테스트

Chrome 설치 후 개발 서버를 켜고 `node check.mjs`를 실행합니다.
정적 미리보기는 `TEST_URL=http://127.0.0.1:4324/blog/ node check.mjs`로 검사합니다.
