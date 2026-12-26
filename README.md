# Codevilot

Node 22.22.1에서 확인했습니다.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 4322
```

## 글 작성

`src/posts/`에 Markdown 파일을 추가합니다. 파일명이 URL의 마지막 경로가 됩니다.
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

공통 검색과 테마는 `src/components/Layout.astro`, 홈 그래픽은 `src/wave.ts`,
글 상세 화면은 `src/pages/posts/[id].astro`에서 관리합니다.
특정 글에만 필요한 데모는 Astro 컴포넌트에 마크업과 script를 함께 넣고
글 템플릿에서 post.id로 분기합니다.

## 도구 모음

`src/tools.ts` 배열에 도구 이름, 설명, 분류, 실행 주소를 추가합니다.
https://로 시작하는 주소는 새 탭에서 열립니다. 블로그 안에 직접 구현한 도구는
`src/pages/tools/` 아래에 페이지를 만들고 `tools/example/`처럼 상대 경로를 지정합니다.

## 정적 빌드

도메인 루트는 `npm run build`로 빌드합니다. GitHub Pages의 /blog/ 경로는 다음과 같이 확인합니다.

```sh
SITE_BASE=/blog/ npm run build
SITE_BASE=/blog/ npm run preview -- --host 127.0.0.1 --port 4324
```

배포 대상은 dist/입니다. 게시글과 검색 색인 모두 공개 파일이므로 비공개 초안은 src/posts/ 밖에서 작성하세요.

## 브라우저 테스트

Chrome 설치 후 개발 서버를 켜고 `node check.mjs`를 실행합니다.
정적 미리보기는 `TEST_URL=http://127.0.0.1:4324/blog/ node check.mjs`로 검사합니다.
