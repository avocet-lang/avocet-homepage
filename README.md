# Avocet 홈페이지

Avocet의 주요 기능을 소개하고 코드 예제로 보여주는 정적 웹사이트입니다. Avocet은 정적 타입과 네이티브 컴파일을 지원하는 프로그래밍 언어입니다. 홈페이지에서 메모리 관리, C·Python 연동, 구조화된 동시성, GPU 지원을 살펴볼 수 있습니다. [데모 및 예제](public/demos.html)에서는 예제 코드를 복사하거나 `.avo` 파일로 내려받을 수 있습니다.

홈페이지를 로컬에서 확인할 때 사용하는 HTTP 서버도 Avocet으로 작성했습니다. [서버 소스](src/main.avo)에서 `std.http`와 `std.fs`, `async`/`await`, `Result`를 함께 사용하는 예를 볼 수 있습니다.

## 로컬에서 실행하기

1. Avocet CLI를 설치하고 `PATH`에 추가합니다. [Avocet 설치 가이드](https://github.com/doosik71/avocet/blob/v0.1.0-beta.4/docs/installation-guide.md)
2. 이 저장소의 루트에서 다음 명령을 실행합니다.

   ```sh
   avocet --version
   avocet run
   ```

3. 브라우저에서 [http://127.0.0.1:8080/](http://127.0.0.1:8080/)을 엽니다. 서버를 종료하려면 터미널에서 `Ctrl+C`를 누릅니다.

서버는 저장소 루트의 `public/`에서 정적 파일을 읽고, `/` 요청에는 `public/index.html`을 반환합니다. [홈페이지](public/index.html)를 브라우저에서 직접 열어 확인할 수도 있습니다. 명세의 목차 위에 있는 **한국어**와 **English** 링크로 언어를 전환할 수 있습니다.

## Cloudflare Pages에 배포하기

Cloudflare Pages에서 이 저장소를 연결하고 다음 빌드 설정을 사용합니다. 배포에 필요한 HTML, CSS, JavaScript는 모두 `public/`에 있습니다. [Cloudflare Pages 정적 HTML 배포 가이드](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/)

| 설정 | 값 |
| --- | --- |
| Framework preset | None |
| Root directory | 저장소 루트 (기본값) |
| Build command | `exit 0` |
| Build output directory | `public` |

## 파일 구성

| 파일 | 내용 |
| --- | --- |
| [public/index.html](public/index.html) | 언어 소개, 코드 예제, 컴파일러 아키텍처, 문법 원칙 |
| [public/demos.html](public/demos.html) | 코드 예제 모음 |
| [public/avocet-spec-compact.html](public/avocet-spec-compact.html) | 한국어와 영어를 전환할 수 있는 Avocet 요약 명세 |
| [public/assets/](public/assets/) | 페이지별 CSS와 명세 언어 전환 스크립트 |
| [docs/aovcet-spec.md](docs/aovcet-spec.md) | Avocet 요약 명세의 Markdown 문서 |
| [src/main.avo](src/main.avo) | 정적 파일을 제공하는 HTTP 서버와 인라인 테스트 |
| [Avocet.toml](Avocet.toml) · [Avocet.lock](Avocet.lock) | Avocet 패키지 설정과 잠금 파일 |

## 서버 테스트

저장소 루트에서 서버의 경로 매핑, 콘텐츠 유형, 오류 응답을 확인하는 인라인 테스트를 실행합니다.

```sh
avocet test
```
