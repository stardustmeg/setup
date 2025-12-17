module.exports = {
  errorMsg: 'Please use correct branch name 🌿',
  pattern: '^(rss-puzzle){1}$|^(feat|fix|hotfix|chore|refactor|test|docs|ci)/RSS-PZ-\\d{2}_[a-z]+[a-zA-Z0-9]*$',
};

// Branch Name Examples:
// "rss-puzzle"
// "feat/RSS-PZ-01_addLoginForm"
// "fix/RSS-PZ-01_loginFormPasswordValidation"
// "chore/RSS-PZ-01_setupEslintPrettier"

// more info here https://www.conventionalcommits.org/en/v1.0.0/

// ci: Changes to our CI configuration files and scripts (example scopes: Travis, Circle, BrowserStack, SauceLabs)
// chore: Changes that affect the build system or external dependencies (example scopes: gulp, broccoli, npm)
// docs: Documentation only changes
// feat: A new feature
// fix: A bug fix
// perf: A code change that improves performance
// refactor: A code change that neither fixes a bug nor adds a feature
// style: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
// test: Adding missing tests or correcting existing tests
