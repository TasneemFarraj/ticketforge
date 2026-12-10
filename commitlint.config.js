// Enforces Conventional Commits (see CONTRIBUTING.md §3).
// Used locally by the commit-msg hook and in CI to check the PR title.
export default {
  extends: ["@commitlint/config-conventional"],
};
