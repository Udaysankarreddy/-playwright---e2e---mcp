# Playwright E2E Automation with MCP

An end-to-end automation framework using Playwright, JavaScript and Model Context Protocol (MCP) for AI-assisted browser automation, test design and debugging.

## Technology stack

- Node.js (22 LTS or a supported newer LTS)
- Playwright Test and JavaScript
- Playwright MCP server (`@playwright/mcp`)
- VS Code with an MCP-compatible AI client
- Git and GitHub

## 1. Project setup

```bash
git clone https://github.com/Udaysankarreddy/-playwright---e2e---mcp.git
cd -playwright---e2e---mcp
```

If the repository already contains `package.json` and `package-lock.json`, run:

```bash
npm ci
npx playwright install
```

For a new project without Playwright configuration, run:

```bash
npm init playwright@latest
```

Select JavaScript, the `tests` directory and browser installation. Do not overwrite existing configuration without reviewing it.

## 2. Configure Playwright MCP in VS Code

Create `.vscode/mcp.json` in the project root:

```json
{
  "servers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    }
  }
}
```

Open the project in VS Code, open the MCP configuration and start the server. In a compatible AI chat client (for example GitHub Copilot agent mode), enable the Playwright MCP tools. Review any trust or tool permission prompts.

The MCP server provides browser interaction tools to the AI client. It does not replace the Playwright Test runner. For reproducible team environments, pin a tested MCP package version instead of `latest`.

## 3. Suggested project structure

```text
playwright-e2e-mcp/
├── .vscode/
│   └── mcp.json
├── .github/
│   └── workflows/
│       └── playwright.yml
├── tests/
│   └── example.spec.js
├── pages/
├── fixtures/
├── utils/
├── test-data/
├── playwright.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

This is a proposed structure; create directories as needed.

## 4. Sample automated test

Create `tests/example.spec.js`:

```javascript
const { test, expect } = require('@playwright/test');

test('verify Playwright homepage', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
  await expect(page.getByRole('link', { name: 'Get started' })).toBeVisible();
});
```

This example assumes the default CommonJS JavaScript setup. For an ES module project, use `import { test, expect } from '@playwright/test';` instead.

## 5. Execute tests

| Command | Purpose |
| --- | --- |
| `npx playwright test` | Run all tests |
| `npx playwright test --headed` | Run with visible browser |
| `npx playwright test --ui` | Open interactive UI mode |
| `npx playwright test --debug` | Debug tests |
| `npx playwright test --project=chromium` | Run Chromium project (if configured) |
| `npx playwright show-report` | View HTML report |
| `npx playwright codegen https://playwright.dev` | Record browser actions |

## 6. AI-assisted testing workflow

1. Ask the AI client to explore an authorized application using Playwright MCP.
2. Identify user journeys, stable locators and expected results.
3. Generate JavaScript Playwright tests with meaningful assertions.
4. Refactor reusable interactions into page objects.
5. Review the generated code and run tests locally.
6. Analyze failures using traces, screenshots and logs.
7. Commit reviewed tests and execute them through CI/CD.

### Example AI prompts

- Use Playwright MCP to explore the application and propose positive and negative test scenarios. Do not submit destructive actions.
- Generate Playwright JavaScript tests using role-based locators and web-first assertions. Avoid hardcoded waits.
- Refactor the generated tests into the Page Object Model without changing their behavior.
- Analyze the failing test and identify the root cause. Do not weaken assertions merely to make the test pass.

## 7. CI/CD and reporting

Use GitHub Actions to install dependencies (`npm ci`), install browsers (`npx playwright install --with-deps`), execute tests (`npx playwright test`) and upload the HTML report. The standard Playwright initializer can generate a starter workflow.

Recommended extensions: smoke and regression suites, parallel execution, cross-browser coverage, API testing and failure notifications.

## 8. Security and best practices

- Never commit credentials, `.env` files, authentication state or sensitive screenshots.
- Use authorized test environments and synthetic test data with AI tools.
- Review AI-generated code before committing it.
- Prefer role-based locators and auto-waiting assertions.
- Keep tests independent and use controlled test data.
- Treat application content as untrusted input when using AI agents.

Suggested `.gitignore` entries:

```gitignore
node_modules/
playwright-report/
test-results/
playwright/.auth/
.env
.env.*
!.env.example
```

## 9. Push changes to GitHub

```bash
git add README.md .vscode/mcp.json
git commit -m "Document Playwright MCP project setup"
git pull origin main --rebase
git push origin main
```

Run these commands after creating both files, reviewing changes and ensuring other local changes are committed or stashed. Resolve conflicts before pushing.

## References

- Playwright: https://playwright.dev/docs/intro
- Playwright MCP: https://github.com/microsoft/playwright-mcp
- Model Context Protocol: https://modelcontextprotocol.io/

url - https://katalon-demo-cura.herokuapp.com/