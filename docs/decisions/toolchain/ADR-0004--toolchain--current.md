# ADR-0004 · TOOL-001 개발 도구

대체: ADR-0002.

맥락: 정적 학습 제품과 로컬 카탈로그 서버만 남았다. 독립 배포 패키지는 없다(ADR-0003).

선택: mise가 실행 도구 버전과 진입 명령, 루트 pnpm 설정이 JS 의존성·잠금 파일·설치 정책을 소유한다. Vite는 다중 HTML과 module script를 빌드하고 기존 classic script 순서를 보존한다. 테스트는 Node 테스트와 Playwright로 루트에서 실행한다.

대안·비용: 전면 ESM·TypeScript·테스트 러너 교체는 변경 범위가 크다. Biome·Knip·Gitleaks·Lefthook으로 역할을 나눈다. Vite 자산 보존 목록은 유지 비용이 있지만 원본과 빌드 산출물을 같은 브라우저 계약으로 검증한다.

결과: 정적 빌드는 별도 e2e로 검증한다. hook은 빠른 피드백, CI는 전체 검증을 소유한다. 비밀정보는 실제 staged blob과 push 범위를 검사하며 검사 실패 시 차단한다.
