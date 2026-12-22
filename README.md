# Fernway

A small online store for desk goods: shop, product options, cart with coupons, a 3-step checkout, orders and an account.
It is the demo codebase that [Verixa](https://github.com/verixaoffical-spec/Verixa) watches: every pull request here is
risk-scored, the related tests run on staging, and the results go to the team's Jira board.

## Run

    pip install -r requirements.txt
    python -m uvicorn app:app --port 8031

Staging only: data is kept in memory. Demo account `demo@fernway.test` / `fernway-demo-1` (not a secret).

## Tests

- `tests/playwright/*.spec.ts`: browser journeys. `STAGING_BASE_URL=http://localhost:8031 npx playwright test -c tests`
- `tests/postman/fernway.postman_collection.json`: API requests, each with a test script.
