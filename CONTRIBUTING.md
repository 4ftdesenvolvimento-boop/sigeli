# Contributing to Sigeli

## Branching Policy

1. **Always branch from `dev`** — never from `main`.

   ```bash
   git checkout dev && git pull origin dev
   git checkout -b feat/minha-feature
   ```

2. **Branch naming:**
   - New features: `feat/<scope>`
   - Bug fixes: `fix/<scope>`
   - Chores / infra: `chore/<scope>`
   - Refactors: `refactor/<scope>`

3. **Pull Requests must target `dev`** — PRs targeting `main` will be rejected.

4. **Never push directly to `main` or `dev`.**

## Commit Message Convention

Use the imperative mood. Reference the issue ID in the body. Footer is mandatory:

```
<type>(<scope>): <short description>

<body — what and why, not how>

refs #<issue-id>

Co-Authored-By: Paperclip <noreply@paperclip.ing>
```

**Examples:**

```
feat(licitacao): add status filter to search endpoint

Adds ?status= query param to GET /api/licitacoes.
Needed for the dashboard quick filters.

refs #SIG-5

Co-Authored-By: Paperclip <noreply@paperclip.ing>
```

## Code Standards

- **Backend:** follow Spring Boot layered architecture (controller → service → repository). No SQL in controllers or services.
- **Frontend:** typed contracts in `src/types`, queries via React Query, forms with Zod + react-hook-form.
- No `any` types in TypeScript without explicit justification.
- Tests required for new features and bug fixes.

## Review Process

All PRs require at least one review before merge. Security-sensitive changes (auth, JWT, permissions) require CTO review.
