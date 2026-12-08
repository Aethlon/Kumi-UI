# Changesets

This folder holds [Changesets](https://github.com/changesets/changesets)
configuration (`config.json`: `baseBranch: main`, `access: public`,
`updateInternalDependencies: patch`) for versioning and changelogs across
the workspace packages (`@kumi/ui`, `@kumi/registry`, `@kumi/docs`,
`@kumi/playground`, and future `@kumi/tokens` / `@kumi/utils` /
`@kumi/hooks` / `@kumi/icons`).

Stage 1 (monorepo skeleton) adds the config only — the `@changesets/cli`
devDependency and the `changeset` / `version` / `release` root scripts
land in a later stage, together with the `packages/*` versioning policy
(the root `@kumi/ui` package remains the published artifact until the
`packages/ui` migration completes).

To propose a release later: run `npx changeset`, describe the change
(major / minor / patch per package), and commit the generated markdown
file from this folder alongside the code change.
