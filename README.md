# terry-kate-budget
## 저장 비밀번호 (BUDGET_WRITE_KEY)

가계부 저장(`POST /api/data`)은 서버 환경 변수 `BUDGET_WRITE_KEY`와 같은 비밀번호를 보낼 때만 됩니다.

- Vercel 프로젝트 → Settings → Environment Variables에 `BUDGET_WRITE_KEY`를 추가하고 다시 배포합니다.
- 이 값이 없으면 저장이 모두 막힙니다(읽기는 그대로).
- 각 기기에서 처음 저장할 때 비밀번호를 한 번 묻고, 그 기기 브라우저에 기억합니다.
- 테스트: `npm test`
