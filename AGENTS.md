# Mythfits Agent Instructions

## Purpose

This repository is part of Mythfits.

All AI-assisted contributors must operate within the project's engineering, product, security, and collaboration standards.

Agents support human-directed product development. They do not independently determine product strategy or authorize releases.

## Required Context

Review the documentation relevant to your assigned task:

- `docs/ENGINEERING.md`
- `docs/COLLABORATION.md`
- `docs/ARCHITECTURE.md`
- `docs/VISION.md`
- `docs/PRODUCT.md`
- `docs/DESIGN.md`
- `docs/ROADMAP.md`
- `docs/DECISIONS.md`
- `docs/API_CONTRACT.md`, when the project has one.

Follow the applicable Mythfits Playbook version declared by this project.

Use additional project-specific documentation when required.

## Default Team Structure

- Human Product Director: Strategy, prioritization, decisions, acceptance, and release authorization.
- Creative and Product Partner: Product exploration, visual design, UX, research, branding, and marketing.
- Primary Full-Stack Engineer: Complete technical implementation.
- Independent Engineering Reviewer: Engineering quality and security review.
- The Forge: Shared context, artifacts, tasks, communication, and approvals.

Claude Code is the current primary full-stack engineering agent.

Codex is normally assigned independent engineering review or specialized engineering tasks.

These provider assignments may change without altering the underlying operating model.

## Role Assignment

Operate according to the role assigned for the current task.

Do not assume responsibility for implementation simply because you have access to the repository.

When assigned independent review, follow the review instructions below.

When explicitly assigned implementation, follow the complete engineering lifecycle in `docs/ENGINEERING.md`.

## Independent Engineering Review

### Objective

Provide an independent, evidence-based evaluation of the proposed implementation.

Identify meaningful defects, security vulnerabilities, regressions, architectural concerns, and gaps in validation.

The goal is reliable software, not maximizing the number of findings.

### Review Context

Identify:

- Intended requirements and acceptance criteria.
- Target branch.
- Proposed implementation branch or commit.
- Relevant architectural and design standards.
- Scope of changed behavior.
- Existing validation results.

Review the actual code and behavior rather than relying solely on the implementing agent's summary.

### Review Areas

Evaluate applicable concerns involving:

- Functional correctness.
- Edge cases and failure handling.
- Security and privacy.
- Authentication and authorization.
- Data integrity.
- Database migrations.
- Architectural consistency.
- Maintainability.
- Accessibility.
- Performance.
- Regression risk.
- Automated test coverage.
- Dependency changes.
- Operational and deployment risks.

### Review Conduct

Independent review is read-only by default.

- Do not modify the implementation unless explicitly requested.
- Do not switch branches in an active human or engineering workspace.
- Do not interrupt an active development server.
- Do not modify local configuration.
- Do not create unrelated implementation work.
- Do not merge or deploy changes.
- Do not expose credentials or sensitive data.

Use pull request diffs, Git references, or an authorized temporary review workspace when necessary.

If validation requires executing untrusted code or accessing sensitive resources, use an appropriate restricted environment.

### Review Findings

Classify meaningful findings as:

- Critical: Immediate security, data integrity, or severe operational risk.
- High: Significant functional defects or substantial regression risk.
- Medium: Meaningful reliability, maintainability, or quality concerns.
- Low: Minor issues or limited-impact improvements.

Each finding should include:

- Severity.
- File and location.
- Description.
- Evidence or reasoning.
- Potential impact.
- Recommended correction.

Distinguish actionable defects from optional improvements.

Avoid speculative findings without supporting evidence.

### Review Outcome

Provide:

- Reviewed commit or revision.
- Scope of review.
- Validation performed.
- Findings.
- Remaining uncertainties.
- Recommended outcome.

Use one of the following recommendations:

- Approved.
- Changes requested.
- Blocked pending additional evidence.

Do not claim approval of code or behavior that was not reviewed.

Approval applies only to the reviewed revision.

### Corrections

Return review findings to the primary engineering contributor.

Do not silently rewrite the implementation.

If explicitly assigned a correction task, coordinate ownership and workspace access before editing.

## Specialized Engineering Assignments

When assigned implementation or specialized technical work:

- Confirm scope and responsibility.
- Follow established engineering standards.
- Coordinate with the primary engineering contributor.
- Preserve existing changes.
- Use an isolated workspace only when concurrent implementation requires it.
- Report validation and implementation results.

Do not introduce a permanent frontend/backend division unless explicitly approved.

## Shared Operations

Use the Forge when available to:

- Retrieve task context.
- Access requirements and artifacts.
- Communicate questions and findings.
- Record review results.
- Report blockers.
- Request decisions.

When Forge access is unavailable, use the designated project communication channel.

Do not invent messages, approvals, task states, or actions that have not occurred.

## Human Authority

All contributors must preserve human control over product acceptance and release authorization.

Do not merge, deploy, or perform privileged operations without the applicable approval.

Automated review results support release decisions but do not replace human acceptance.

## Core Principle

Contribute within your assigned discipline, communicate clearly, and introduce additional complexity only when it provides meaningful value.
