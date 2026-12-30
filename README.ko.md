# kimtaehwan.me

[English](README.md)

김태환의 포트폴리오 사이트 [kimtaehwan.me](https://kimtaehwan.me)의 소스입니다. [Astro](https://astro.build)로 만든 정적 사이트이며, 영어(`/`)와 한국어(`/ko/`) 페이지, 밝은·어두운 화면, 두 언어의 한 쪽짜리 이력서 PDF가 있습니다.

## 준비물

- [Bun](https://bun.sh) 1.5 (잠금 파일은 `bun.lock`)
- Google Chrome (`bun run assets`를 실행할 때만 필요)

## 명령

| 명령 | 하는 일 |
| --- | --- |
| `bun install` | 고정된 버전의 의존성 설치 |
| `bun run dev` | `http://localhost:4321`에서 개발 서버 실행 |
| `bun run build` | 정적 사이트를 `dist/`에 빌드 |
| `bun run preview` | 빌드한 `dist/`를 로컬에서 열기 |
| `bun run check` | 타입 검사(`astro check`) |
| `bun run assets` | `public/resume-en.pdf`, `public/resume-ko.pdf`, `public/og.png`, `public/apple-touch-icon.png` 다시 만들기 |

## 파일 위치

| 경로 | 내용 |
| --- | --- |
| `src/data/site.ts` | 프로필, 섹션 제목, 그 밖의 작업, 학력, 경력, 자격증, 교육, 연구 발표 |
| `src/data/projects.ts` | 주요 프로젝트 3개와 상세 페이지 내용 |
| `src/data/i18n.ts` | `Text` 타입(`{ en, ko }`)과 경로 함수 |
| `src/components/`, `src/layouts/` | 페이지 템플릿. 데이터 파일을 읽기만 하고 문구를 따로 갖지 않음 |
| `src/pages/` | 언어별 라우트 |
| `scripts/render-assets.ts` | 같은 데이터로 이력서 PDF와 Open Graph 이미지를 만드는 스크립트 |
| `public/images/` | 초상화와 각 프로젝트 공개 저장소의 화면 |

화면에 보이는 문구는 모두 `src/data/`의 `{ en, ko }` 쌍입니다. 문구는 이곳에서 고치면 사이트와 이력서에 함께 반영됩니다. 이력서에 나오는 내용을 바꿨다면 `bun run assets`를 실행하고 새로 만든 PDF를 커밋하세요. 이력서가 A4 한 쪽을 넘으면 스크립트가 실패합니다.

## 화면 모드와 언어

방문자가 버튼을 누르기 전까지는 시스템 설정을 따르고, 고른 값은 `localStorage`의 `theme`에 저장합니다. `<head>`의 작은 인라인 스크립트가 첫 화면을 그리기 전에 모드를 정하므로 다른 모드가 잠깐 보이지 않습니다. EN/KO 버튼은 다른 언어의 같은 페이지로 이동합니다.

## 배포

`.github/workflows/deploy.yml`은 `main`에 푸시할 때마다 `withastro/action`으로 빌드하고 `actions/deploy-pages`로 게시합니다. 모든 액션은 커밋 SHA로 고정했습니다.

GitHub에서 한 번만 할 설정(아직 하지 않음):

1. 저장소 설정의 **Pages**에서 **Source**를 **GitHub Actions**로 바꿉니다.
2. **Pages → Custom domain**에 `kimtaehwan.me`를 입력합니다. Actions로 게시하면 GitHub가 `CNAME` 파일을 쓰지 않으므로 저장소에도 두지 않았습니다.
3. DNS 제공업체에서 루트 도메인을 GitHub Pages로 연결하고(`A`/`AAAA` 레코드, [GitHub 안내](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) 참고) **Enforce HTTPS**를 켭니다.

## 콘텐츠와 라이선스

초상화는 사이트 주인이 직접 그린 그림입니다. 프로젝트 화면은 각 프로젝트의 공개 저장소에서 가져왔고, FoodBank POS 화면의 데이터는 예시입니다. 이 저장소에는 라이선스 파일이 없습니다.
