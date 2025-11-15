# Git Commands to Create PR

## Step 1: Check your current status

```bash
git status
```

## Step 2: Create a new branch

```bash
git checkout -b feature/frontend-tests-and-domain-organization
```

## Step 3: Stage all changes

```bash
# Stage all new and modified files
git add .

# Or stage specific files:
git add backend/src/
git add frontend/src/
git add frontend/vitest.config.ts
git add frontend/package.json
git add README.md
git add package.json
```

## Step 4: Commit your changes

```bash
git commit -m "feat: add frontend component tests and domain organization

- Add comprehensive React Testing Library tests (37 tests)
- Reorganize backend by domain (Quiz, User)
- Remove factory pattern for simpler code
- Update documentation
- All 78 tests passing"
```

## Step 5: Push to GitHub

```bash
# First time pushing this branch
git push -u origin feature/frontend-tests-and-domain-organization

# Or if you need to set upstream
git push --set-upstream origin feature/frontend-tests-and-domain-organization
```

## Step 6: Create PR on GitHub

### Option A: Using GitHub CLI (if installed)
```bash
gh pr create --title "Add Frontend Component Tests & Domain Organization" --body-file PR_DESCRIPTION.md
```

### Option B: Using GitHub Web Interface

1. Go to your repository on GitHub
2. You'll see a yellow banner with "Compare & pull request" button
3. Click it
4. Copy the contents from `PR_DESCRIPTION.md` into the PR description
5. Review the changes
6. Click "Create pull request"

## Alternative: Shorter Commit Message

If you prefer a more concise commit:

```bash
git commit -m "feat: add frontend tests and domain organization

- Add 37 React component tests
- Reorganize backend by domain
- Update README
- All 78 tests passing
"
```

## Troubleshooting

### If you have uncommitted changes you want to include:
```bash
git add <file>
git commit --amend --no-edit
git push --force-with-lease
```

### If you need to update the commit message:
```bash
git commit --amend
# Edit message, save and close
git push --force-with-lease
```

### If the branch already exists:
```bash
git checkout feature/frontend-tests-and-domain-organization
git add .
git commit -m "your message"
git push
```

