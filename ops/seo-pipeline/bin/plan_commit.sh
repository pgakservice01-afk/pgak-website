#!/bin/bash
# Ship one content-plan change (queue item) to main: only the item's files, after a passing build.
#   bash ops/seo-pipeline/bin/plan_commit.sh <item-id>
# Run `node ops/seo-pipeline/bin/plan.mjs apply <item-id>` first.
# Prints PLAN_SHIPPED sha=<sha> | PLAN_FAIL:<reason>
main() {
  set -u
  PD="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
  REPO="$(cd "$PD/../.." && pwd)"
  ID="${1:-}"
  fail() { echo "PLAN_FAIL:$1"; exit 1; }
  [ -n "$ID" ] || fail "no item id"
  cd "$REPO" || fail "repo missing"
  mkdir -p "$PD/.state"
  [ "$(git rev-parse --abbrev-ref HEAD)" = "main" ] || fail "checkout is not on main"
  ALLOWED=$(node "$PD/bin/plan.mjs" files "$ID") || fail "unknown item $ID"
  ITEMFILES=$(node "$PD/bin/plan.mjs" files "$ID" | grep -v '^ops/seo-pipeline/plan/')
  [ -n "$(git status --porcelain -- $ITEMFILES)" ] || fail "no change to commit (run plan.mjs apply $ID first)"
  while IFS= read -r line; do
    [ -z "$line" ] && continue
    f="${line:3}"
    printf '%s\n' "$ALLOWED" | grep -qx "$f" || fail "unexpected change outside item $ID: '$line'"
  done < <(git status --porcelain --untracked-files=all)

  echo "building (npm run build)..."
  npm run build >"$PD/.state/build.log" 2>&1 || { tail -30 "$PD/.state/build.log"; fail "next build failed"; }
  echo "build OK"

  SUMMARY=$(node --input-type=module -e "import {readFileSync} from 'node:fs'; const q=JSON.parse(readFileSync('$PD/plan/queue.json','utf8')); process.stdout.write(q.items.find(x=>x.id==='$ID').summary)")
  git add -- $ITEMFILES
  git -c user.name="PGAK SEO Pipeline (Claude)" -c user.email="pgak.service01@gmail.com" \
    commit --quiet -m "Plan $ID: $SUMMARY" -m "Content plan change (ops/seo-pipeline/plan/queue.json). Checkpoints are logged in changes.json." || fail "commit failed"
  SHA=$(git rev-parse --short HEAD)
  node "$PD/bin/plan.mjs" ship "$ID" "$SHA" || fail "could not log the change"
  git add -- ops/seo-pipeline/plan
  git -c user.name="PGAK SEO Pipeline (Claude)" -c user.email="pgak.service01@gmail.com" \
    commit --quiet -m "Plan $ID: log change and checkpoints" || fail "log commit failed"

  for i in 1 2 3; do
    if git push --quiet origin HEAD:main 2>"$PD/.state/push.err"; then
      echo "PLAN_SHIPPED sha=$SHA"; exit 0
    fi
    echo "push attempt $i rejected: $(head -2 "$PD/.state/push.err" | tr '\n' ' ')"
    git pull --quiet --rebase origin main || { git rebase --abort 2>/dev/null; fail "rebase conflict with newer origin/main"; }
    sleep 5
  done
  fail "push rejected 3 times"
}
main "$@"
