<h1 align="center">Design Home</h1>

<p align="center"><strong>디자인을 보고, 직접 해보며 배우기.</strong><br>UI·UX·모션 패턴과 용어를 화면에서 바로 조작하며 익히는 디자인 학습 사이트</p>

<p align="center">
<a href="https://pollux-o4.github.io/design-home/"><b>사이트 열기 →</b></a>
&nbsp;·&nbsp;
<a href="https://github.com/pollux-o4/design-home/releases">새로 바뀐 점</a>
</p>

<p align="center"><a href="https://pollux-o4.github.io/design-home/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/home-dark.png"><img src=".github/readme/home-light.png" alt="Design Home 첫 화면: 디자인을 보고, 직접 해보며 배우기" width="100%"></picture></a></p>

<table>
<tr>
<td width="33%" valign="top"><a href="https://pollux-o4.github.io/design-home/ui-components/index.html"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/patterns-dark.png"><img src=".github/readme/patterns-light.png" alt="컴포넌트·인터랙션·제스처·접근성 등 분야별로 나뉜 Patterns 화면"></picture></a><br><b>Patterns</b><br>컴포넌트부터 모션까지, 직접 눌러 보는 예시</td>
<td width="33%" valign="top"><a href="https://pollux-o4.github.io/design-home/glossary/index.html"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/glossary-dark.png"><img src=".github/readme/glossary-light.png" alt="UI·UX·모션 용어집으로 나뉜 Glossary 화면"></picture></a><br><b>Glossary</b><br>UI·UX·모션 용어를 펼쳐 보고 움직여 보기</td>
<td width="33%" valign="top"><a href="https://pollux-o4.github.io/design-home/trend-style/index.html"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/trends-dark.png"><img src=".github/readme/trends-light.png" alt="하나의 대시보드를 여러 스타일로 보여 주는 디자인 트렌드 화면"></picture></a><br><b>Trends</b><br>같은 화면, 서른다섯 가지 스타일</td>
</tr>
</table>

## 이렇게 둘러보세요

- **처음이라면** — [Patterns](https://pollux-o4.github.io/design-home/ui-components/index.html)에서 관심 있는 분야를 고르고 예시를 직접 조작해 보세요. UI 관점과 UX 관점을 전환할 수 있습니다.
- **용어가 막힐 때** — [Glossary](https://pollux-o4.github.io/design-home/glossary/index.html)에서 한글·영어로 찾고, 모션 용어는 움직이는 예시로 확인하세요.
- **스타일을 고를 때** — [Trends](https://pollux-o4.github.io/design-home/trend-style/index.html)에서 같은 화면에 입힌 스타일을 비교하세요. 도구는 [Libraries](https://pollux-o4.github.io/design-home/libraries/index.html)에서 찾을 수 있습니다.
- **무엇이 새로 생겼는지** — [Releases](https://github.com/pollux-o4/design-home/releases)에 출시마다 바뀐 점을 정리합니다.

한국어·영어, 라이트·다크 테마를 지원하며 설치 없이 브라우저에서 바로 볼 수 있습니다.

## 개발

<details>
<summary>로컬 실행과 검증</summary>

[mise](https://mise.jdx.dev/)로 Node·pnpm 버전을 맞춥니다.

```bash
mise trust && mise install && mise run setup
```

```bash
mise run hub
```

`http://127.0.0.1:4184/`에서 카탈로그 검색까지 포함한 사이트가 열립니다. 학습 화면만 볼 때는 `mise run dev`를 씁니다.

| 작업                  | 명령                 |
| --------------------- | -------------------- |
| 빠른 검사             | `mise run check`     |
| 전체 검증             | `mise run test`      |
| 정적 배포물           | `mise run build`     |
| 학습 문서 데이터 갱신 | `pnpm build:library` |

설치·검사는 `docs/operations`의 **OPS-001**, 출시 절차는 **OPS-002**, 구조는 `docs/architecture`의 **ARCH-** ID로 찾으세요. 작업 기준은 [AGENTS.md](AGENTS.md)에 있습니다.

`impeccable/`·`mengto-skills/`는 참고용 외부 디자인 스킬 원본입니다(pbakaus/impeccable, MengTo/Skills).

</details>

[문의·제안](https://github.com/pollux-o4/design-home/issues)
