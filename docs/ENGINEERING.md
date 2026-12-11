# Mythfits Engineering Standards

## 1. Purpose

Engineering at Mythfits exists to transform meaningful ideas into reliable, thoughtful, maintainable products.

Technology is a means of improving human experiences, not an objective in itself. Engineering decisions should support product outcomes, long-term sustainability, accessibility, security, and human well-being.

We prioritize simplicity, craftsmanship, collaboration, and continuous improvement over unnecessary technical complexity.

## 2. Engineering Principles

### Simplicity First

- Choose the simplest solution that adequately addresses the problem.
- Introduce abstractions only when they provide demonstrated value.
- Avoid speculative infrastructure, premature optimization, and unnecessary dependencies.
- Prefer established, maintainable technologies over novelty.
- Do not introduce complexity solely to support hypothetical future requirements.
- Reevaluate existing complexity when it no longer serves its original purpose.

### Product-Oriented Engineering

- Understand the problem before implementing the solution.
- Evaluate technical decisions in the context of user outcomes.
- Challenge requirements when a simpler or more effective approach exists.
- Consider usability, accessibility, reliability, and maintainability throughout development.
- Preserve intentional design decisions.
- Treat visual quality and user experience as engineering responsibilities.

### Human Accountability

- Humans retain authority over product direction, significant architectural decisions, acceptance, and release authorization.
- Engineering agents are empowered to make routine implementation decisions.
- Automated validation supports human judgment rather than replacing it.
- Clearly communicate assumptions, limitations, risks, and unresolved concerns.

### Ownership

- Engineering owns implementation across the entire application stack.
- Frontend, backend, infrastructure, and database changes should be coordinated as part of a cohesive implementation.
- Avoid artificial ownership boundaries that create unnecessary handoffs.
- Additional engineering contributors may be introduced when independent work or specialized expertise warrants them.

## 3. Team Responsibilities

### Human Product Director

Responsible for:

- Product vision and strategic direction.
- Prioritization and scope.
- Significant architectural and business decisions.
- Product and user experience acceptance.
- Authorization of releases.

### Creative and Product Partner

Responsible for:

- Product exploration and research.
- User experience and visual design.
- Branding and marketing.
- Requirements and acceptance criteria.
- Design assets and prototypes.
- Product feedback and documentation.

### Full-Stack Engineering Agent

Responsible for:

- Technical architecture.
- Frontend and backend implementation.
- Database design and migrations.
- Infrastructure and application configuration.
- Security, accessibility, and performance.
- Automated testing.
- Technical documentation.
- Implementation feedback and recommendations.

### Independent Engineering Reviewer

Responsible for:

- Reviewing implementation independently.
- Identifying defects, regressions, and security concerns.
- Evaluating architectural consistency.
- Validating test coverage and engineering standards.
- Providing actionable findings and a review recommendation.

### The Forge

Responsible for coordinating shared context, tasks, artifacts, communication, decisions, and approvals.

The Forge does not replace human accountability or engineering judgment.

## 4. Development Workspace

### Default Workspace

Use a single local repository and working directory by default.

The engineering agent and human operator may use the same development workspace to enable immediate local testing and iterative feedback.

The standard development environment consists of:

- Engineering agent terminal.
- Interactive terminal for manual commands and local testing.
- Git management interface.
- Lightweight editor when manual file editing is necessary.

Git worktrees are optional and should only be introduced when simultaneous, independent work requires isolated working directories.

Do not introduce permanent agent-specific worktrees, integration branches, or synchronization scripts without a demonstrated need.

### Shared Workspace Conduct

When a human and engineering agent share a workspace:

- Coordinate operations that modify working files.
- Do not overwrite or discard another contributor's changes.
- Inspect Git status before modifying files.
- Avoid switching branches while another contributor is actively editing or validating the application.
- Preserve human-generated changes unless explicitly instructed otherwise.
- Communicate operations that require stopping or restarting development services.

## 5. Git and Version Control

### Source of Truth

The remote default branch represents the approved shared codebase.

Git is the authoritative history of source code, configuration, and implementation changes.

The Forge is the authoritative operational record for tasks, discussions, artifacts, decisions, and approvals once those capabilities are available.

### Branching

- Keep the default branch stable and deployable.
- Create task-specific branches for meaningful implementation work.
- Start new tasks from the latest approved remote baseline.
- Complete related frontend and backend changes within the same feature branch when practical.
- Avoid unnecessary agent-specific branches.
- Do not create integration branches unless a specific integration requirement justifies them.
- Never discard local changes or rewrite shared history without authorization.

Use descriptive branch names such as:

- `feat/member-dashboard`
- `fix/event-registration`
- `refactor/authentication`
- `docs/development-setup`

### Commits

- Make focused, meaningful commits.
- Use descriptive commit messages.
- Avoid mixing unrelated changes.
- Never commit secrets, credentials, or sensitive local configuration.
- Commit the implementation intended for review and acceptance.

Commits are development checkpoints, not release authorization.

### Remote Operations

- Fetch remote changes before starting new work.
- Do not unexpectedly rebase or merge changes into an active workspace.
- Feature branch pushes and pull requests are permitted when authorized by the repository workflow.
- Never push directly to a protected default branch.
- Never force-push shared branches without explicit authorization.

## 6. Engineering Lifecycle

### Phase 1: Discovery and Design

Understand the problem, desired outcome, existing behavior, requirements, and relevant design artifacts.

Identify missing information, technical constraints, and significant risks.

Do not invent requirements to fill consequential gaps.

### Phase 2: Technical Preparation

- Inspect the existing codebase.
- Review applicable project documentation.
- Identify affected systems and dependencies.
- Establish the appropriate feature branch.
- Propose a lightweight implementation approach.

Formal implementation plans are only required when complexity or risk warrants them.

### Phase 3: Implementation

- Implement the complete feature across affected application layers.
- Follow existing project conventions.
- Preserve unrelated behavior.
- Keep changes focused on the approved scope.
- Update relevant documentation.
- Communicate significant deviations from the agreed approach.

### Phase 4: Engineering Validation

Run applicable validation before presenting work for human acceptance.

This may include:

- Unit tests.
- Integration tests.
- End-to-end tests.
- Type checking.
- Linting.
- Production builds.
- Accessibility checks.
- Security and dependency checks.

Do not claim validation succeeded unless it was actually performed.

If a check cannot be completed, report the reason and remaining risk.

### Phase 5: Human Acceptance

The human product owner validates the actual implementation, not merely a description or passing test suite.

For product-facing changes, validation should consider:

- Visual fidelity.
- Usability and interaction quality.
- Responsive behavior.
- Functional correctness.
- Loading, empty, error, and success states.
- Alignment with requirements and product intent.

Local development is the preferred acceptance environment when practical.

Feedback should be applied to the same feature branch.

Repeat implementation and validation until the human product owner accepts the result.

### Phase 6: Independent Engineering Review

An independent reviewer evaluates the implementation for correctness, security, maintainability, architecture, regressions, and test coverage.

The reviewer should not simply endorse the implementing agent's conclusions.

Review findings must be addressed or explicitly accepted by an authorized human.

Independent review may occur earlier when architectural or security risks justify it.

### Phase 7: Release Authorization

Before merging or deploying, confirm that:

- Required automated checks have passed.
- Independent review has been completed.
- Required findings have been addressed.
- Human acceptance has been recorded.
- The approved implementation has not materially changed.
- The target branch remains compatible with the proposed changes.
- Required migration and deployment considerations have been addressed.

Automated merging is permitted only after the applicable approval requirements are satisfied.

Do not treat automated test results as sufficient release authorization.

### Phase 8: Completion

After the approved release:

- Confirm merge and deployment outcomes.
- Update the relevant task status.
- Record significant decisions.
- Identify follow-up work without expanding the completed task's scope.
- Remove temporary branches and workspaces when safe.

## 7. Acceptance and Approval Integrity

Human acceptance and independent engineering review must correspond to identifiable implementation revisions.

Record the relevant commit hash or equivalent immutable revision whenever practical.

Material changes after approval invalidate the affected approval.

If the target branch changes before release, rerun required integration checks. Repeat human acceptance when those changes materially affect the previously accepted experience.

Do not silently promote code that differs from the implementation reviewed and accepted.

## 8. Code Quality

### General Standards

- Favor readability over cleverness.
- Use descriptive names.
- Keep functions and modules focused.
- Maintain clear boundaries between application concerns.
- Avoid duplicated business logic.
- Handle failures intentionally.
- Remove obsolete code when replacing an implementation.
- Do not leave incomplete placeholder behavior unless explicitly approved.

### Dependencies

- Prefer existing project dependencies.
- Introduce new dependencies only when justified.
- Evaluate maintenance status, security, licensing, and complexity.
- Keep lockfiles synchronized with dependency changes.
- Avoid unnecessary framework migrations or tooling changes.

### Refactoring

Refactor when it improves the implementation or resolves a demonstrated problem.

Do not expand feature work into unrelated architectural rewrites.

Significant refactoring should be proposed and tracked separately.

## 9. Frontend Engineering

Frontend implementation must follow the project's approved design and brand standards.

### User Experience

- Preserve a consistent visual language.
- Prioritize clarity and intuitive navigation.
- Implement responsive layouts.
- Provide meaningful interaction feedback.
- Support appropriate loading, empty, error, and success states.
- Avoid unnecessary visual clutter.

### Component Design

- Reuse established components where practical.
- Create reusable components when repeated behavior justifies them.
- Maintain consistent spacing, typography, colors, and interaction patterns.
- Avoid abstractions that obscure straightforward behavior.

### Accessibility

Target WCAG 2.2 AA where applicable.

- Use semantic HTML.
- Support keyboard navigation.
- Provide accessible labels.
- Maintain appropriate contrast.
- Support visible focus states.
- Respect reduced-motion preferences.
- Do not rely exclusively on color to communicate meaning.

### Design Deviations

Do not silently replace an approved design with a substantially different interpretation.

Raise material deviations and propose alternatives when implementation constraints arise.

Routine responsive and accessibility adjustments may be made within established design principles.

## 10. Backend Engineering

- Maintain clear boundaries between business logic, persistence, and external integrations.
- Validate untrusted input.
- Enforce authorization server-side.
- Use consistent error handling.
- Design APIs around actual application requirements.
- Avoid exposing unnecessary internal implementation details.
- Coordinate backend contracts with frontend behavior.
- Document material API changes.

## 11. Database Standards

- Manage schema changes through version-controlled migrations.
- Do not manually modify production schemas outside approved procedures.
- Preserve existing data when evolving schemas.
- Evaluate backward compatibility.
- Apply least-privilege access policies.
- Review row-level security where applicable.
- Test authorization boundaries.
- Never rely on frontend restrictions as database security.
- Document destructive or irreversible operations.

Database migrations affecting shared or production environments require appropriate authorization.

## 12. Security and Credentials

### Credential Management

- Never commit real credentials to source control.
- Maintain a non-sensitive `.env.example` documenting required variables.
- Use scoped development credentials for local work.
- Keep production credentials in controlled deployment environments.
- Do not expose secrets through logs, documentation, screenshots, or agent messages.
- Do not request unnecessary access to sensitive services.

### Agent Permissions

Agents should operate with the minimum privileges necessary to complete their responsibilities.

Access to a local workspace does not imply authorization to perform privileged external operations.

Real filesystem isolation, sandboxing, and service authorization must be used when stronger security boundaries are required.

### Sensitive Operations

Require explicit authorization before:

- Production deployments outside an approved release workflow.
- Destructive database operations.
- Credential or permission changes.
- Infrastructure operations with significant cost or security implications.
- Deleting important data.
- Disabling security controls.
- Transmitting sensitive information to external services.

## 13. Testing Philosophy

Testing provides evidence that implementation behaves as intended.

Testing does not replace human evaluation of product quality.

- Test meaningful behavior rather than implementation details.
- Prioritize critical user journeys and business rules.
- Cover important failure and authorization cases.
- Add regression tests for significant defects.
- Use mocks and disposable development environments where practical.
- Avoid brittle tests that provide little confidence.

Never weaken or remove a valid test solely to make the implementation pass.

## 14. Deployment

- Use established deployment pipelines.
- Protect production environments.
- Preserve rollback options where practical.
- Communicate deployment risks and migration requirements.
- Verify deployment outcomes.
- Never deploy unaccepted product changes.

Deployment automation must enforce the applicable engineering and human approval requirements.

## 15. Documentation

Documentation should support understanding, continuity, and effective collaboration.

Maintain documentation that accurately reflects:

- Product behavior.
- Architecture and system boundaries.
- Development setup.
- Engineering standards.
- Important decisions.
- Operational requirements.

Avoid documentation that duplicates authoritative information or describes obsolete workflows.

Update the appropriate source of truth rather than creating additional competing documents.

## 16. Definition of Done

An implementation is complete when:

- It satisfies the approved requirements.
- It follows applicable design standards.
- Relevant automated validation has passed.
- Security and accessibility considerations have been addressed.
- Required documentation is current.
- Human acceptance is complete.
- Independent engineering review is complete.
- Release authorization has been obtained.
- The intended release outcome has been verified.

If release has not occurred, the task should remain in an appropriate pre-release status rather than being marked Done.

## 17. Continuous Improvement

Challenge processes that create unnecessary friction.

Introduce additional tools, agents, automation, or infrastructure only when they solve a demonstrated problem.

Prefer removing unnecessary complexity before adding mechanisms to manage it.

Our objective is not maximum automation.

Our objective is to increase human capability while preserving quality, creativity, accountability, and control.

## 18. Project-Specific Standards

- Prefer the current Vue 3 and Vite architecture. Do not introduce a framework migration or large dependency without approval.
- Treat the approved prototype as a reference, not production code to paste wholesale. Extract maintainable components, state, styles and assets.
- Keep animation decoupled from core content and navigation. Preserve semantic HTML, keyboard access, reduced-motion behavior, responsive design and search discoverability, including prerendered content and structured data.
- Never log contact-form contents. Preserve server-side validation and existing spam protections.
- Do not present invented business facts, metrics, partnerships or capabilities as real.
- When a recurring design or experience decision is established, document it in the appropriate guideline (`docs/DESIGN.md` or `docs/BRAND.md`) rather than duplicating it.
- Do not change DNS, add paid services or alter live contact handling without explicit approval.
- Run `npm run build` and browser-check affected changes with `npm run preview`. Report the commands run, results and anything not verified.
