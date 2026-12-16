# PR-Sentinel — Automated GitHub PR Reviewer

TypeScript GitHub Action that inspects Pull Request diffs on every `opened` or `synchronize` event and posts structured code reviews covering bugs, security risks, and performance improvements via the Gemini API.

## Tech Stack
- **Language & SDKs:** TypeScript, Node.js, `@actions/core`, `@actions/github`, `@google/genai` (`gemini-2.5-flash`)
- **Automation:** GitHub Actions

## Setup
1. Add `GEMINI_API_KEY` under **Settings → Secrets and variables → Actions** in your repository.
2. Copy `.github/workflows/pr-review.yml` into your target repository.
3. Build locally with:
```bash
npm install
npm run build
```
