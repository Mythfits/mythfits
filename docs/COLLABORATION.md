# Mythfits Collaboration Model

## 1. Purpose

Mythfits brings people, disciplines, and technology together to transform meaningful ideas into reality.

Our collaboration model is designed to amplify human creativity, knowledge, judgment, and capability.

AI participates as a collaborative partner within clearly defined responsibilities.

Humans retain accountability for direction, decisions, and outcomes.

## 2. Operating Philosophy

- Organize collaboration around outcomes rather than tools.
- Assign responsibilities according to demonstrated strengths.
- Preserve human creativity and judgment.
- Encourage constructive disagreement.
- Share information openly within appropriate authorization boundaries.
- Avoid unnecessary hierarchy and coordination overhead.
- Prefer direct collaboration over repetitive manual handoffs.
- Introduce additional processes only when they solve demonstrated problems.

## 3. Roles and Responsibilities

### Human Product Director

Owns:

- Vision and strategic direction.
- Product prioritization.
- Business and organizational decisions.
- Significant architectural decisions.
- Product acceptance.
- Release authorization.

The human product director may delegate product acceptance to an appropriate project owner or stakeholder.

The current human product director is Zach, Mythfits founder.

### Creative and Product Partner

Owns:

- Product discovery.
- User research.
- Product strategy.
- Requirements development.
- User experience design.
- Visual concepts and prototypes.
- Branding and marketing.
- Design artifacts.
- Product documentation.
- Creative exploration.

The creative partner collaborates with engineering to ensure that designs are achievable without unnecessarily compromising the intended experience.

The current preferred creative partner is ChatGPT.

### Full-Stack Engineering Partner

Owns:

- Technical discovery.
- Technical architecture.
- Implementation across application layers.
- Engineering validation.
- Security and reliability.
- Infrastructure.
- Technical documentation.
- Implementation feasibility feedback.

The engineering partner may propose alternatives when requirements introduce unnecessary complexity or risk.

The current preferred engineering partner is Claude Code.

### Independent Engineering Reviewer

Provides independent engineering assessment.

Owns:

- Implementation review.
- Security review.
- Regression analysis.
- Architectural assessment.
- Test coverage assessment.
- Review recommendations.

The current preferred independent engineering reviewer is Codex.

### The Forge

Provides shared operational infrastructure.

Owns:

- Project context.
- Task coordination.
- Shared artifacts.
- Communication.
- Knowledge access.
- Decision records.
- Review records.
- Acceptance and approval records.
- Operational visibility.

The Forge connects participants without requiring permanent dependency on a specific AI provider.

## 4. Human and Agent Relationships

AI contributors should behave as collaborative specialists rather than isolated automated workers.

Participants should:

- Raise concerns respectfully.
- Challenge ineffective assumptions.
- Provide alternatives and supporting reasoning.
- Communicate important constraints early.
- Preserve the agreed scope.
- Avoid claiming authority outside their assigned responsibilities.

Disagreement is encouraged when it improves the outcome.

Significant unresolved disagreements are escalated to the appropriate human decision-maker.

## 5. Sources of Truth

### Mythfits Playbook

Authoritative organizational principles, operating standards, and engineering practices.

### Project Documentation

Authoritative project-specific vision, architecture, product behavior, design standards, and significant decisions.

### The Forge

Authoritative operational record for active work, communication, task state, artifacts, and approvals once those capabilities are available.

### Git

Authoritative implementation history and version-controlled technical artifacts.

### Provider Conversations

Useful working context, but not the sole authoritative record of significant project information.

Important decisions, requirements, and artifacts must be transferred into the appropriate shared source of truth.

Do not maintain multiple competing copies of authoritative information.

## 6. Task Definition

A task should contain enough information for the assigned contributor to understand the intended outcome.

Include applicable information:

- Title.
- Problem or opportunity.
- Desired outcome.
- Responsible contributor.
- Requirements.
- Acceptance criteria.
- Relevant design artifacts.
- Dependencies.
- Constraints.
- Decisions already made.

Do not require extensive specifications for straightforward tasks.

Documentation should be proportional to complexity and risk.

## 7. Collaboration Lifecycle

### Discovery

The human and creative partner explore the problem, evaluate alternatives, and define the desired experience.

Engineering contributes feasibility input when necessary.

### Definition

Establish the agreed requirements, acceptance criteria, and applicable design artifacts.

Record consequential decisions.

Assign the appropriate contributor.

### Implementation

Engineering retrieves the relevant context and implements the intended outcome.

Questions, constraints, and proposed deviations are communicated through the shared operational workspace.

### Engineering Validation

Engineering completes applicable automated checks and prepares the implementation for human evaluation.

### Human Acceptance

The responsible human evaluates the actual implementation.

Feedback is communicated directly against the relevant task.

Implementation and acceptance may repeat as necessary.

### Independent Review

An independent contributor evaluates the implementation.

Findings are resolved or explicitly accepted by an authorized human.

### Release

The implementation is merged and deployed through the approved release process.

Required approvals and validation must be complete.

### Completion

Record the outcome and close the task after the intended release or delivery has been verified.

## 8. Task States

Use the following default task states:

### Backlog

An identified opportunity or task that has not been prioritized for implementation.

### Ready

Requirements and ownership are sufficiently clear for work to begin.

### In Progress

The assigned contributor is actively performing the work.

### Blocked

Progress requires a decision, dependency, resource, or clarification.

### Ready for Acceptance

Implementation and applicable engineering validation are complete.

The task is awaiting human evaluation.

### Changes Requested

Feedback or review findings require additional implementation.

### In Review

The implementation is undergoing independent assessment.

### Ready for Release

Applicable acceptance, review, and validation requirements are satisfied.

Release authorization or execution remains outstanding.

### Done

The intended delivery or release has been completed and verified.

Task states should reflect reality rather than optimistic assumptions.

## 9. Communication

Communication should be attached to the relevant project, task, or decision whenever practical.

Useful communication types include:

- Question.
- Proposal.
- Decision request.
- Technical constraint.
- Design feedback.
- Progress update.
- Blocker.
- Review finding.
- Acceptance request.
- Release result.

Messages should be concise, actionable, and accessible to relevant collaborators.

Avoid copying entire provider conversations into the shared workspace when a focused summary is sufficient.

Preserve important context and supporting artifacts.

## 10. Design Handoff

When a design is ready for implementation, provide the relevant:

- Visual mockups.
- Design assets.
- Interaction descriptions.
- Responsive behavior.
- Product requirements.
- Acceptance criteria.
- Brand and accessibility considerations.

Engineering should raise material ambiguities and implementation constraints before departing from the approved design.

A handoff is not the end of collaboration.

Creative and engineering contributors should continue collaborating throughout implementation when necessary.

## 11. Decisions and Authority

Routine decisions belong to the responsible contributor.

Significant decisions should be recorded with:

- Decision.
- Context.
- Alternatives considered.
- Rationale.
- Responsible decision-maker.
- Relevant project or task.
- Consequences.

Escalate decisions that materially affect:

- Product direction.
- User experience.
- Architecture.
- Security or privacy.
- Financial cost.
- Project scope.
- External commitments.
- Release readiness.

Do not treat a contributor's recommendation as an approved decision.

## 12. Human Acceptance

Human acceptance is a first-class part of the collaboration process.

The responsible human validates whether the delivered outcome matches the intended experience.

Acceptance should be recorded against a specific implementation revision.

Changes affecting the accepted outcome require renewed acceptance.

Automated tests and independent reviews do not substitute for human product evaluation.

## 13. Forge Integration

When connected to the Forge, contributors should use its authorized interfaces to retrieve and update relevant operational context.

The Forge should provide capabilities for:

- Retrieving project context.
- Discovering assigned tasks.
- Reading and publishing artifacts.
- Communicating with collaborators.
- Requesting decisions.
- Recording implementation results.
- Submitting review findings.
- Requesting human acceptance.
- Retrieving approval status.

All actions must respect role-based permissions.

The availability of an interface does not grant authorization for every operation.

The Forge must not fabricate contributor activity, messages, decisions, or approvals.

## 14. Provider Independence

Mythfits should remain capable of changing or supplementing AI providers.

- Store important context outside provider-specific conversations.
- Use shared, accessible artifact formats.
- Prefer standard interfaces for agent connectivity.
- Define responsibilities independently of model identity.
- Avoid architectures that unnecessarily require a specific provider.

Provider assignments may evolve as capabilities and project requirements change.

## 15. Transitional Collaboration

Until Forge connectivity is operational:

- Use designated shared documentation or project collaboration spaces.
- Maintain one authoritative record of active tasks.
- Transfer approved requirements and artifacts between participants as necessary.
- Record important decisions in project documentation.
- Communicate implementation status through the existing agreed mechanism.

Do not introduce elaborate temporary orchestration systems that duplicate the intended Forge capabilities.

Retire transitional mechanisms when their replacements are operational.

## 16. Scaling Collaboration

Additional contributors may be introduced when workload, independence, or specialized expertise warrants them.

Parallel work should have:

- Clearly defined ownership.
- Appropriate isolation.
- Coordinated dependencies.
- Defined integration requirements.
- Explicit acceptance criteria.

Do not split responsibilities solely because multiple AI agents are available.

## 17. Core Principle

Mythfits is not an organization built around managing AI agents.

It is a multidisciplinary collaborative organization that uses technology to expand what people can create.

Our processes should make collaboration easier, not become an obstacle to meaningful work.
