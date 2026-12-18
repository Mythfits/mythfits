# Mythfits website

The website for Mythfits, an independent product and operations studio. It is a Vue 3 and Vite site with five routes: `/`, `/capabilities`, `/work`, `/about` and `/contact`. The production build prerenders each route to its own HTML file with its metadata and structured data. Vite serves the local contact form endpoint and writes valid local submissions to the ignored `data/submissions.json` file. The separate Vercel function handles production submissions through Resend.

## Local Development

### Prerequisites

Install the runtime, package manager, and development services required by this project.

- **Node.js and npm.** Install dependencies with `npm ci`.
- **Python**, only to run `npm run optimize-images` when regenerating hero artwork.

### Environment Configuration

Local development needs no environment file: the Vite contact form endpoint writes to `data/submissions.json` and sends no email.

Never commit real credentials or use production credentials for routine local development.

The production contact form function (`api/ideas.js`) reads `RESEND_API_KEY`, `IDEAS_FROM` and `IDEAS_TO` from the Vercel project settings. Use scoped development credentials if you test it outside production.

### Running the Site

```sh
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Copy assets and start the Vite development server |
| `npm run build` | Production build, server render and prerender of every route |
| `npm run preview` | Build and serve the prerendered site at <http://127.0.0.1:4173/> |
| `npm run optimize-images` | Regenerate optimized hero images |

Use synthetic data when testing the local form.

### Development Workspace

Mythfits uses a single local development workspace by default.

The primary engineering agent and human operator share the project repository, enabling immediate local validation of implementation changes.

Optional development tools:

- Claude Code: Primary full-stack engineering assistant.
- Lazygit: Interactive Git management.
- Micro or Fresh: Lightweight manual editing.
- tmux: Persistent terminal workspace.
- Forge CLI: Optional local terminal workspace launcher.

If the local Forge CLI is installed, launch it from the repository:

```bash
forge
```

This opens the engineering agent, interactive terminal, and Lazygit.

The Forge CLI does not manage branches, provision worktrees, synchronize commits, or authorize releases.

The local Forge CLI is distinct from the Forge application used for shared Mythfits operations.

### Engineering Workflow

1. Fetch the latest approved remote changes.
2. Create or continue a task-specific feature branch.
3. Implement the complete feature.
4. Run applicable automated validation (`npm run build`).
5. Test the actual implementation locally.
6. Address human feedback.
7. Obtain human acceptance and independent engineering review.
8. Merge and deploy through the approved release workflow.

### Task Tracking in the Forge

This repository is registered in the Forge as the `Mythfits` product, with task keys such as `MTH-001`.

- The integration branch is `main`.
- Add a line `Task: <key>` to a pull request's description, for example `Task: MTH-001`. The Forge links the pull request to that task and moves the task to code review.
- Merging to `main` deploys to production at `https://mythfits.io`, which is the environment where tasks are verified.

Refer to `docs/ENGINEERING.md` for engineering standards and `docs/COLLABORATION.md` for the Mythfits operating model.

### Project Context

- `docs/ARCHITECTURE.md`: Routes, rendering, source layout and hosting.
- `docs/VISION.md`: Project purpose and direction.
- `docs/BRAND.md`: Brand standards.
- `docs/DESIGN.md`: Design and interaction standards.
- `docs/ROADMAP.md`: Development priorities.
- `docs/ENGINEERING.md`: Engineering standards.
- `docs/COLLABORATION.md`: Collaboration standards.
- `docs/archive/`: The V1 Awakening prototype, master artwork and V1 concept illustration.

### Mythfits Playbook

This project follows the Mythfits Playbook.

Maintain the applicable Playbook version or commit reference and document any approved project-specific exceptions.

The Playbook defines organizational standards. The Mythfits Template provides their reusable implementation.

This project records its Playbook version and commit in `PLAYBOOK_VERSION`. Project-specific standards and exceptions to the default web stack are in `docs/ENGINEERING.md`.

## Changing the site

- **Copy and metadata.** Edit `src/content/site.js`. Headings, navigation, page titles, descriptions and form labels all live there.
- **Colors, type and spacing.** Edit the tokens in `src/styles/tokens.css`. [Brand](docs/BRAND.md) explains each one.
- **Pages.** Each route has a component in `src/pages/` built from the shared components in `src/components/`. [Architecture](docs/ARCHITECTURE.md) explains how to add a route.

## Design reference

The V2 design handoff is the approved layout and copy baseline. It lives in the private Mythfits playbook, and [design](docs/DESIGN.md) explains how to open it locally. The V1 site, The Awakening, is retired and its prototype is kept in the [design archive](docs/archive/awakening/).
