#!/usr/bin/env bash
# Finds or opens the pull request for a bot branch the workflow has just pushed.
#
#   pr="$(bash scripts/open-bot-pr.sh <branch> <title> <body>)"
#
# Prints the PR number on stdout. The repository keeps "Allow GitHub Actions to
# create and approve pull requests" OFF (owner, 28-30 Nov 2026), so a bot
# cannot open its own PR. When GitHub refuses, this opens ONE reminder issue
# with the command that opens the PR by hand, prints nothing, and exits 0: the
# branch is pushed and waiting, and the run is not a failure (a red run every
# three hours mailed the owner without saying what to do). Once someone opens
# the PR, the next run finds it and closes the reminder.
#
# With PR_TOKEN set (the ORMA_PR_TOKEN secret, a fine-grained token for this
# repository with Pull requests: read and write and Contents: read), the PR is
# opened with that token instead, so the bot opens its own PRs while the
# setting stays off. Every other call uses the workflow token in GH_TOKEN.
set -o pipefail
branch="$1"
title="$2"
body="$3"
repo="${GITHUB_REPOSITORY:-lorenzib/ORMA}"
reminder="Open the pull request for ${branch}"

reminder_issue() {
  gh issue list --state open --search "\"${reminder}\" in:title" --json number,title \
    --jq ".[] | select(.title == \"${reminder}\") | .number" | head -n 1
}

pr="$(gh pr list --head "$branch" --state open --json number --jq '.[0].number')"
if [ -n "$pr" ]; then
  issue="$(reminder_issue || true)"
  if [ -n "$issue" ]; then
    gh issue close "$issue" --comment "Pull request #${pr} is open; the workflow takes it from here." >/dev/null || true
  fi
  echo "$pr"
  exit 0
fi

create_pr() {
  GH_TOKEN="$1" gh pr create --base main --head "$branch" --title "$title" --body "$body" 2>&1
}

token_note=""
if out="$(create_pr "${PR_TOKEN:-$GH_TOKEN}")"; then
  echo "$out" | grep -oE '[0-9]+$'
  exit 0
fi

# An expired or revoked ORMA_PR_TOKEN answers 401 "Bad credentials". From 2 Dec
# 2026 that failed every offline packages run after its branch was pushed. Try
# the workflow token instead, which ends in the reminder issue below, and say
# in it that the secret needs replacing.
if [ -n "${PR_TOKEN:-}" ] && echo "$out" | grep -qE "Bad credentials|HTTP 401"; then
  echo "::warning::The ORMA_PR_TOKEN secret was refused (Bad credentials); it has expired or been revoked." >&2
  token_note=" The ORMA_PR_TOKEN secret is set but GitHub refused it (Bad credentials), so it has expired or been revoked: replace it with a new token."
  if out="$(create_pr "$GH_TOKEN")"; then
    echo "$out" | grep -oE '[0-9]+$'
    exit 0
  fi
fi

if ! echo "$out" | grep -q "not permitted to create or approve pull requests"; then
  echo "$out" >&2
  exit 1
fi

echo "::warning::GitHub Actions may not open pull requests in this repository; ${branch} is pushed and waits for one opened by hand." >&2
if [ -z "$(reminder_issue || true)" ]; then
  gh issue create --title "$reminder" --body "$(printf '%s\n\nThe branch `%s` is pushed and ready, but GitHub Actions is not allowed to open pull requests here, so it needs one opened by hand:\n\n```\ngh pr create --base main --head %s --title "%s" --fill\ngh pr merge --auto --squash %s\n```\n\nCompare: https://github.com/%s/compare/main...%s\n\nThe workflow closes this issue on its next run once the pull request is open. To let it open its own pull requests, add the repository secret `ORMA_PR_TOKEN` (a fine-grained token for this repository with Pull requests: read and write and Contents: read).%s\n' \
    "$title" "$branch" "$branch" "$title" "$branch" "$repo" "$branch" "$token_note")" >/dev/null \
    && echo "Opened a reminder issue: ${reminder}." >&2
else
  echo "A reminder issue is already open: ${reminder}." >&2
fi
exit 0
