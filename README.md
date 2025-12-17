# setup 🚀

## Setup Steps 📋

### 1. Install Bun (if not installed yet) 📦

Check with:

```bash
bun --version
bun --revision
```

[Installation guide](https://bun.com/docs/installation)

### 2. Create a new project with Vite ⚡

[Vite documentation](https://vite.dev/guide/)

```bash
bun create vite
```

### 3. Move into the project directory 📁

```bash
cd my-project
```

### 4. Learn more about TypeScript and its config 📚

[TypeScript configuration cheat sheet](https://www.totaltypescript.com/tsconfig-cheat-sheet)

### 5. Package.json (add typecheck script) ⚙️

```json
"typecheck": "tsc --noEmit"
```

### 6. Install ESLint 🔍

[ESLint getting started](https://eslint.org/docs/latest/use/getting-started)

```bash
bun create @eslint/config@latest
```

Additional plugins:

```bash
bun add -d eslint-plugin-perfectionist eslint-plugin-import eslint-plugin-unused-imports
```

Package.json scripts:

```json
"lint": "eslint .",
"lint:fix": "eslint --fix ."
```

To lint CSS you can also use Stylelint. Learn more here: <https://stylelint.io/user-guide/get-started>

### 7. Install Prettier 🎨

[Prettier installation](https://prettier.io/docs/install)

```bash
bun add --dev --exact prettier eslint-config-prettier
```

Add package.json scripts:

```json
"ci:format": "prettier --check .",
"format": "prettier --write ."
```

Create `prettier.config.js` and `.prettierignore` (if needed)

Add eslintConfigPrettier to ESLint config file:

```js
import eslintConfigPrettier from 'eslint-config-prettier/flat';

export default defineConfig([
    ...
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
    ...
      eslintConfigPrettier,
    ],
    ...
  },
]);
```

[Prettier ignore documentation](https://prettier.io/docs/ignore)

## Alternative Setup ↗️

### Install Biome (instead of ESLint and Prettier) 🌿

[Biome getting started](https://biomejs.dev/guides/getting-started/)

```bash
bun add -D -E @biomejs/biome
```

### 8. Add EditorConfig file ⚙️

[EditorConfig documentation](https://editorconfig.org/)

### 8.1 Add .gitattributes file 📄

Create `.gitattributes` in the root directory:

```text
* text=auto eol=lf
```

**Purpose:** 🎯

- `text=auto`: Automatically detects whether files are text or binary
- `eol=lf`: Ensures all text files use LF (Unix-style) line endings
- Prevents cross-platform line ending issues between Windows (CRLF) and Unix/Linux (LF) systems

### 9. Install Husky 🐶

[Husky getting started](https://typicode.github.io/husky/get-started.html)

#### Guide for Husky in Nested Folders 🗂️

- <https://stardustmeg.github.io/rs-random/how-to-husky/>
- <https://typicode.github.io/husky/how-to.html#project-not-in-git-root-directory>

```bash
bun add --dev husky
```

Add a package.json script:

```json
"prepare": "cd .. && husky my-project/.husky"
```

```bash
bun run prepare
```

Create hook scripts starting with `cd <directory-name>`

#### Default Husky Setup

✨ *Install [Husky](https://typicode.github.io/husky/get-started.html)*

```bash
bun add --dev husky
bunx husky init
```

🪝 *Husky hook* in `.husky` > `commit-msg`

  ```bash
  npx --no -- commitlint --edit ${1}
  ```

🧪 *Test a hook*

```bash
bash .husky/commit-msg
# (you might need to create a test commit: echo "test: add some test commit message" > .git/COMMIT_EDITMSG)
```

### 10. Install commitlint 💬

[Commitlint documentation](https://commitlint.js.org/)

🦥 *Install [Commitlint](https://www.npmjs.com/package/@commitlint/config-conventional)*
[Commit convention](https://www.conventionalcommits.org/en/v1.0.0/)

```bash
bun add -d @commitlint/cli @commitlint/config-conventional
```

Add `commitlint.config.js`

### 11. Install lint-staged 🎭

[lint-staged documentation](https://github.com/lint-staged/lint-staged)

```bash
bun add -d lint-staged
```

Add `lint-staged.config.js`

### 12. Install validate-branch-name 🌳

[validate-branch-name documentation](https://www.npmjs.com/package/validate-branch-name)

```bash
bun add -d validate-branch-name
```

Add `validate-branch-name.config.cjs`

### Git Hooks Setup 🪝

#### Pre-commit Hook (.husky/pre-commit) 🔒

- Runs `lint-staged` to format and lint only staged files
- Runs TypeScript type checking
- Provides colored output with clear success/failure messages

#### Commit-msg Hook (.husky/commit-msg) 💬

- Validates commit messages against conventional commit standards
- Ensures proper formatting like `feat: add new feature` or `fix: resolve bug`

#### Pre-push Hook (.husky/pre-push) ⬆️

- Validates branch names against the configured pattern
- Ensures consistent branch naming across the team

### Development Workflow 💻

1. **Start development server:**

   ```bash
   bun run dev
   ```

2. **Run linting:**

   ```bash
   bun run lint          # Check for issues
   bun run lint:fix      # Auto-fix issues
   ```

3. **Check formatting:**

   ```bash
   bun run ci:format     # Check if properly formatted
   bun run format        # Format all files
   ```

4. **Type checking:**

   ```bash
   bun run typecheck
   ```

5. **Build for production:**

   ```bash
   bun run build
   bun run preview       # Preview production build
   ```

### Git Workflow 🌿

**Creating a new feature branch:**

```bash
git switch -c feat/RSS-PZ-01_addNewFeature
```

**Making commits:**

```bash
git add .
git commit -m "feat: add user authentication system"
```

**Pushing changes:**

```bash
git push origin feat/RSS-PZ-01_addNewFeature
```

### Troubleshooting 🆘

**Common Issues:**

1. **Husky hooks not working:**

   - Ensure `bun run prepare` was executed
   - Check that `.husky` directory exists and hooks are executable
   - Verify you're in the correct directory structure

2. **ESLint/Prettier conflicts:**

   - The setup includes `eslint-config-prettier` to prevent conflicts
   - Run `bun run lint:fix` to auto-resolve most issues

3. **TypeScript errors in pre-commit:**

   - Fix type errors before committing
   - Use `bun run typecheck` to check without committing

4. **Branch name validation failing:**

   - Rename branch to match pattern: `feat/RSS-PZ-XX_description`
   - Use camelCase for description part
