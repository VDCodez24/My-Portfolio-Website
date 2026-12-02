# Security Guidelines (Prompt 1)

- No secrets, API keys, or credentials are used in Prompt 1.
- Never expose secrets in `NEXT_PUBLIC_*` environment variables.
- Reference images (`docs/design/references/`) and Blender workbench files (`workbench/`) must never be placed in `public/`.
- No analytics, tracking cookies, or third-party scripts are included.
- Contact form / server endpoints are deferred to Prompt 2.
