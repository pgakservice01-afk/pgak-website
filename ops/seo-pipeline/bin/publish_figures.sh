#!/bin/bash
# Publish gate + push for the figure backfill (RUNBOOK step 8b). Pushing to main = Vercel production deploy.
#   bash ops/seo-pipeline/bin/publish_figures.sh slug1 [slug2 slug3]
#   bash ops/seo-pipeline/bin/publish_figures.sh --dry-run slug1 [...]
# Allowed changes: in content/insights/<slug>.md ONLY added figure lines
# (![alt](/insights/figures/<slug>-<n>.webp)) and blank lines; the new figure files
# public/insights/figures/<slug>-<n>.webp; and ops/seo-pipeline/plan/figures.json.
# Prints FIGURES_PUBLISH_OK sha=<sha> | FIGURES_DRYRUN_OK | FIGURES_PUBLISH_FAIL:<reason>
main() {
  set -u
  PD="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
  REPO="$(cd "$PD/../.." && pwd)"
  DRY=0; if [ "${1:-}" = "--dry-run" ]; then DRY=1; shift; fi
  SLUGS=("$@")
  fail() { echo "FIGURES_PUBLISH_FAIL:$1"; exit 1; }
  [ ${#SLUGS[@]} -gt 0 ] || fail "no slugs given"
  [ ${#SLUGS[@]} -le 3 ] || fail "more than 3 posts (the backfill does a few a day)"
  cd "$REPO" || fail "repo missing"
  [ "$(git rev-parse --abbrev-ref HEAD)" = "main" ] || fail "checkout is not on main"

  # 1. scope: only today's figure work
  while IFS= read -r line; do
    [ -z "$line" ] && continue
    st="${line:0:2}"; f="${line:3}"
    ok=0
    for s in "${SLUGS[@]}"; do
      [ "$f" = "content/insights/$s.md" ] && [ "$st" = " M" ] && ok=1
      [[ "$f" =~ ^public/insights/figures/$s-[1-3]\.webp$ ]] && [ "$st" = "??" ] && ok=1
    done
    [ "$f" = "ops/seo-pipeline/plan/figures.json" ] && ok=1
    [ $ok = 1 ] || fail "unexpected change: '$line' (the backfill only adds figures; revert it)"
  done < <(git status --porcelain --untracked-files=all)

  # 2. each post: only figure lines and blank lines added, nothing removed, files present
  for s in "${SLUGS[@]}"; do
    git diff --quiet -- "content/insights/$s.md" && fail "$s has no figure changes"
    # Checked in node, not grep: BSD grep rejects {25,320} (repeat limit 255)
    # and a grep error must never let a text change through.
    BAD=$(git diff -U0 -- "content/insights/$s.md" | node -e '
      const s = process.argv[1];
      const fig = new RegExp("^\\+!\\[[^\\]]{25,320}\\]\\(/insights/figures/" + s + "-[1-3]\\.webp\\)$");
      let added = 0;
      const bad = [];
      for (const l of require("fs").readFileSync(0, "utf8").split("\n")) {
        if (!/^[-+]/.test(l) || /^(\+\+\+|---) /.test(l) || l === "+") continue;
        if (fig.test(l)) added++;
        else bad.push(l.slice(0, 120));
      }
      if (!added) bad.push("(no figure line added)");
      console.log(bad.slice(0, 2).join(" | "));
    ' "$s") || fail "$s: could not check the diff"
    [ -z "$BAD" ] || fail "$s: the text changed, not just figures: $BAD"
    for href in $(grep -oE "/insights/figures/$s-[1-3]\.webp" "content/insights/$s.md"); do
      [ -f "public$href" ] || fail "$s: figure public$href is missing"
    done
    grep -q "\"slug\": \"$s\"" "$PD/plan/figures.json" || fail "$s is not in plan/figures.json"
  done

  # 3. production build must pass and show each figure
  echo "building (npm run build)..."
  mkdir -p "$PD/.state"
  npm run build >"$PD/.state/build.log" 2>&1 || { tail -30 "$PD/.state/build.log"; fail "next build failed"; }
  for s in "${SLUGS[@]}"; do
    grep -q "/insights/figures/$s-1.webp" ".next/server/app/insights/$s.html" 2>/dev/null || fail "build did not render the figures on /insights/$s"
  done
  echo "build OK"
  if [ $DRY = 1 ]; then echo "FIGURES_DRYRUN_OK"; exit 0; fi

  # 4. one commit
  git add -- "$PD/plan/figures.json"
  for s in "${SLUGS[@]}"; do
    git add -- "content/insights/$s.md" public/insights/figures/"$s"-[1-3].webp
  done
  git -c user.name="PGAK SEO Pipeline (Claude)" -c user.email="pgak.service01@gmail.com" \
    commit --quiet -m "Insight figures: ${SLUGS[*]}" -m "Figure backfill (owner, 18 Dec 2026). Only figure lines and figure files added; text and dates unchanged." \
    || fail "commit failed"

  # 5. push (rebase onto anything pushed meanwhile)
  for i in 1 2 3; do
    if git push --quiet origin HEAD:main 2>"$PD/.state/push.err"; then
      echo "FIGURES_PUBLISH_OK sha=$(git rev-parse HEAD)"; exit 0
    fi
    echo "push attempt $i rejected: $(head -2 "$PD/.state/push.err" | tr '\n' ' ')"
    git pull --quiet --rebase origin main || { git rebase --abort 2>/dev/null; fail "rebase conflict with newer origin/main"; }
    sleep 5
  done
  fail "push rejected 3 times"
}
main "$@"
