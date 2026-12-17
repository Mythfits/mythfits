# Mythfits website

Mythfits is a Vue 3 and Vite single-page site. The production build prerenders the page and adds structured data. Vite serves the local idea form endpoint and writes valid local submissions to the ignored `data/submissions.json` file. The separate Vercel function handles production submissions through Resend.

## Local Development

### Prerequisites

Install the runtime, package manager, and development services required by this project.

- **Node.js and npm.** Install dependencies with `npm ci`.
- **Python**, only to run `npm run optimize-images` when regenerating hero artwork.

### Environment Configuration

Local development needs no environment file: the Vite idea form endpoint writes to `data/submissions.json` and sends no email.

Never commit real credentials or use production credentials for routine local development.

The production idea form function (`api/ideas.js`) reads `RESEND_API_KEY`, `IDEAS_FROM` and `IDEAS_TO` from the Vercel project settings. Use scoped development credentials if you test it outside production.

### Running the Site

```sh
npm ci
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Copy assets and start the Vite development server |
| `npm run build` | Production build, server render and prerender |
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

- `docs/VISION.md`: Project purpose and direction.
- `docs/BRAND.md`: Brand standards.
- `docs/DESIGN.md`: Design and interaction standards.
- `docs/ROADMAP.md`: Development priorities.
- `docs/ENGINEERING.md`: Engineering standards.
- `docs/COLLABORATION.md`: Collaboration standards.
- `docs/archive/awakening/`: Original Awakening prototype and master artwork.

### Mythfits Playbook

This project follows the Mythfits Playbook.

Maintain the applicable Playbook version or commit reference and document any approved project-specific exceptions.

The Playbook defines organizational standards. The Mythfits Template provides their reusable implementation.

This project records its Playbook version and commit in `PLAYBOOK_VERSION`. Project-specific standards and exceptions to the default web stack are in `docs/ENGINEERING.md`.

## The Awakening

The hero uses the transparent WebP from the v3 prototype. Vue manages its static, idle, igniting and revealed states. Canvas composites the staged body, wings and coals during ignition, then hands off to the static image. The prerendered page ships with the complete hero copy and links. Once the artwork decodes, visitors who allow motion can light the ember. Reduced motion keeps the static hero. The sticky header preserves access to the rest of the page across all hero states.
