# Run History

One structured log entry per session/run, added going forward from
2026-09-26. History from before that date lives in `progress/completed.md`
(human-readable batch narrative) and git log — it is not backfilled here.

## Format

One YAML file per entry, named `<date>-<short-slug>.yaml`:

```yaml
date: "YYYY-MM-DD"
session: "<session identifier, if known>"
summary: >
  What this run did, in a sentence or two.
branch: "<branch name>"
```

Write the entry once, in the pull request it describes, and leave it alone afterwards: the branch leads
to the pull request, and the pull request says whether it merged. Until 2026-12-25 an entry had `prs` and
`outcome`, which the next pull request had to fill in, so each one changed two of these files (roadmap #1206).
Use `outcome: isolated-on-branch` or `outcome: no-op` only for a run that ends without a pull request.

This file, not `state.yaml`, is where PRs are listed:
it is one file per session, so parallel sessions do not collide. PRs up to #563
are in `pr-log-to-2026-10-08.yaml` (see `.agent/operating-model.md`'s git workflow, step
10). This is a log, not a task queue — `.agent/current-task.yaml` is
where an in-flight task lives; a run-history entry is written once the
run is over.
