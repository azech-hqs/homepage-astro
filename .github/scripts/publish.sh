#!/usr/bin/env bash
# Commit the contents of a build directory to a branch that holds only built files.
# Usage: publish.sh <build-dir> <branch>
set -euo pipefail

build_dir=$(cd "$1" && pwd)
branch=$2
source_sha=$(git rev-parse --short HEAD)

if [[ ! -s "$build_dir/index.html" ]]; then
    echo "No index.html in $build_dir, refusing to publish" >&2
    exit 1
fi

worktree=$(mktemp -d)
trap 'git worktree remove --force "$worktree"' EXIT
git worktree add --detach "$worktree" HEAD

# ls-remote exits with 2 only when the branch does not exist yet.
status=0
git ls-remote --exit-code --heads origin "$branch" >/dev/null || status=$?
if [[ $status -eq 0 ]]; then
    git fetch --depth=1 origin "$branch"
    # FETCH_HEAD is per worktree, so resolve it here first.
    git -C "$worktree" checkout --quiet --detach "$(git rev-parse FETCH_HEAD)"
elif [[ $status -eq 2 ]]; then
    git -C "$worktree" checkout --orphan "$branch"
else
    exit "$status"
fi

git -C "$worktree" rm -rfq --ignore-unmatch .
cp -R "$build_dir/." "$worktree/"
git -C "$worktree" add --all --force

if git -C "$worktree" diff --cached --quiet; then
    echo "Build output unchanged, nothing to publish"
    exit 0
fi

git -C "$worktree" \
    -c user.name="github-actions[bot]" \
    -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
    commit --quiet --no-verify -m "deploy: $source_sha"
git -C "$worktree" push origin "HEAD:refs/heads/$branch"
