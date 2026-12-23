# Project closure preparation · v1.0.0 RC

## Portfolio copy

**FORM — a fictional architecture and interiors portfolio.** Explore architecture through light, materials and movement across 13 static pages. Six studies pair editorial photography with original schematic floor plans, keyboard-accessible comparisons and linked room notes. A private consultation exercise demonstrates validation and review without a backend.

**Engineering focus** — React static rendering, TypeScript, Vite, native browser navigation and CSS motion. The interface respects reduced motion and keeps essential content available without JavaScript. The release candidate combines enforceable asset limits with tests across three browser engines. Results are local laboratory observations. No commercial client, live usage, revenue or field performance is claimed.

**Suggested visuals** — Home at 1440 px for art direction, Architecture at 768 px for the grid, House of Light at 375 px for the plan and Inquiry at 320 px for reflow. Crop only after rights review. Preserve captions and fictional context. Do not publish local evidence automatically.

## Official release procedure · blocked until explicit approvals

1. Keep the RC designation while owner acceptance, Git publication, hosting, validation and official release remain open. Record approvals separately. No automatic tag from a branch, pre-merge SHA or unverified build.
2. After owner-authorized Git integration, verify the exact full main SHA against the approved deployed revision and passing checks. Rebuild that revision and compare its output with a second build using the same environment. The real origin changes metadata, so local example hashes will differ.
3. After hosted sign-off and separate tag authorization use Git Bash from C:/FORM. Set RELEASE_SHA to the verified full commit. Check a clean working tree, ensure no existing local or remote tag and stop on any mismatch or command error. The following block creates a local annotated tag only.

```bash
(
  set -eu
  : "${RELEASE_SHA:?Set the approved deployed commit}"
  git fetch origin main --tags
  test -z "$(git status --porcelain)"
  test "$(git rev-parse origin/main)" = "$RELEASE_SHA"
  test "$(git rev-parse HEAD)" = "$RELEASE_SHA"
  test -z "$(git tag --list v1.0.0)"
  remote_tag=$(git ls-remote --tags origin refs/tags/v1.0.0)
  test -z "$remote_tag"
  git tag -a v1.0.0 "$RELEASE_SHA" -m "FORM v1.0.0 — architecture and interiors"
  test "$(git cat-file -t v1.0.0)" = tag
  test "$(git rev-parse 'v1.0.0^{commit}')" = "$RELEASE_SHA"
  git show --no-patch v1.0.0
)
```

4. Only after reviewing the annotation and receiving push approval, use `git push origin refs/tags/v1.0.0`. Read back `git ls-remote origin 'refs/tags/v1.0.0*'` and verify the peeled SHA. Never overwrite an existing release tag. See [annotated tags](https://git-scm.com/docs/git-tag).
5. Only with separate release authorization, use [GitHub Releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository), select the existing tag, and adapt [the draft](../RELEASE_NOTES.md). Replace relative links with verified links at the tag, add the verified live URL and release SHA, remove draft-only instructions, review credits and verify publication. Do not attach raw traces, fixture output or personal data.
6. Record the actual production URL and deployment ID, rollback target and rehearsal, hosted evidence, accepted deferrals, owner decisions, tag object and peeled SHA, public GitHub release URL and date. Update the roadmap, repository progress and scoped workspace memory only after verification. Until then remain a release candidate.

## Open record

- Owner RC decision, Git publication and hosting authorization — pending.
- Real origin, hosted validation, rights approval and rollback rehearsal — pending.
- Safari and VoiceOver — deferred, with no pass recorded.
- Annotated tag, GitHub release and closure date — pending.
- Obsidian — unchanged. Suggested learning note only after owner approval: compare protected previews with verified production origins and explain why a browser can skip a transition under load.
