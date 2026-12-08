# 개발 진행 기록

## 2025-12-08: 빌드 결과물이 file://로 직접 열 때 실행되지 않던 문제 해결

- **무엇을 했는가:** `vite.config.ts`에 `base: './'`을 추가해 빌드 산출물의 assets 경로를 절대 경로(`/assets/...`)에서 상대 경로(`./assets/...`)로 바꾸고 재빌드했다.

- **왜 이렇게 했는가:** Vite는 기본적으로 `base`가 `/`라서 빌드된 `index.html`이 `/assets/index-*.js` 같은 절대 경로를 가리킨다. 브라우저에서 `file:///.../dist/index.html`로 직접 열면 `/assets/...`는 파일시스템 루트를 가리키게 되어 JS/CSS를 찾지 못하고 흰 화면만 떴다. 상대 경로로 바꾸면 파일 위치 기준 econ으로 계산되어 file://에서도 로드된다.

- **비전공자용 쉬운 설명:** Handbook에 "서울시청 how to get there"를 "서울특별시 중구 세종대로 110"(절대 주소)로 적어두면どこ서 출발하든 찾을 수 있지만, 파일 직접 열기에서는 기준점이 파일시스템 맨 위라 엉뚱한 곳을 가리킨다. "바로 옆 폴더의 assets"처럼 상대적으로 적어두면どこ에 있든 따라간다.

- **다음 단계 / 남은 확인 사항:**
  - `file://`로 직접 열면 앱 화면은 뜨지만, PWA service worker(`registerSW.js`)는 file:// 프로토콜에서 동작하지 않아 오프라인 캐시 기능은 제한된다.
  - 완전한 동작(PWA 포함)을 확인하려면 로컬 서버로 실행: `cd dist && python3 -m http.server 8080` 후 `http://localhost:8080` 접속.
  - 이 환경 터미널에서는 `LD_LIBRARY_PATH`에 VS Code 확장 경로가 섞여 있어 node 실행이 깨지므로, 빌드 시 `env -u LD_LIBRARY_PATH npm run build` 형태로 실행해야 한다.

## 2025-12-08: GitHub Pages 배포 설정 완료

- **무엇을 했는가:** `Voca-main`을 git 저장소로 초기화해 커밋하고, GitHub Actions 워크플로우(`.github/workflows/deploy.yml`)를 추가했다. main 브랜치 푸시 시 자동으로 빌드 후 GitHub Pages에 배포된다.

- **왜 이렇게 했는가:** GitHub App 커넥터로는 저장소 생성 권한이 없어(403), 사용자가 GitHub.com에서 직접 `voca-grammer` 공개 저장소를 만든 뒤 로컬에서 푸시하는 방식을 택했다. 배포는 정적 호스팅(GitHub Pages) + Actions 자동 빌드 조합이 가장簡단하다.

- **비전공자용 쉬운 설명:** GitHub Pages는 "무료 웹사이트 호스팅 서비스"다. Actions는 "코드를 올리면 자동으로 대신 빌드해서 그 웹사이트에 올려주는 로봇"이다. `vite build --base=/voca-grammer/`로 빌드해 `/voca-grammer/` 하위 경로에서도 앱이 정상 작동하게 했다.

- **다음 단계 / 남은 확인 사항:**
  1. GitHub.com에서 `voca-grammer` 공개 저장소 생성 (README 없이)
  2. 로컬에서 원격 연결 및 푸시: `git remote add origin https://github.com/<계정>/voca-grammer.git && git push -u origin main`
  3. 저장소 Settings → Pages → Source를 "GitHub Actions"로 선택
  4. Actions 탭에서 배포 완료 확인 후 `https://<계정>.github.io/voca-grammer/` 접속
