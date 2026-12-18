# Roadmap | Mythfits website

## V2: product and operations studio

V2 repositions the site from an idea-submission studio to an independent product and operations studio with paid client engagements and owned products. See [vision](VISION.md). Work is tracked in the Forge under the `MTH` keys below. The order is a plan, not authorization to release: nothing in V2 launches publicly before human visual acceptance, independent engineering review and release approval.

| Task | Goal | Status |
|---|---|---|
| MTH-001 | Configure the repository and release workflow in the Forge. | Done |
| MTH-002 | Foundation: five prerendered routes, shared header and footer, design tokens, centralized copy, updated docs. | In progress |
| MTH-003 | Rebuild the homepage and phoenix hero from the design reference. | Not started |
| MTH-004 | Capabilities and About pages. | Not started |
| MTH-005 | Portfolio page and approved product visuals. | Not started |
| MTH-006 | Replace idea submission with a commercial inquiry. | Not started |
| MTH-007 | SEO, responsive QA and release readiness. | Not started |

### What the foundation leaves for later tasks

- The homepage has the V2 hero and closing call to action. Its other sections are MTH-003.
- Capabilities, Our Work and About have their page hero and closing call to action. Their bodies are MTH-004 and MTH-005.
- `/contact` still serves the V1 idea form and its wording, with delivery unchanged, until MTH-006.

### Open questions

- **How V2 reaches production.** Merging to `main` deploys to mythfits.io, and V2 should not launch page by page. The founder needs to choose how task branches are held until release.
- Founder descriptions, product status labels and product images need approval from Zach and Kerry.

## V1: The Awakening (complete)

V1 shipped as a single page with an interactive ember-to-phoenix hero, approach, vision, FAQ and idea form. V2 replaces it. The record below is kept for history.

### Review status


- Phase 1 was approved after the floating sparks were verified in the local preview.
- Phase 2 was approved after the hero copy and controls were aligned throughout the reveal. The hero leads into the process overview, which links to the detailed approach. The header and footer provide direct links to Approach, Vision, and Contact. In-page links jump directly to their targets so focus and scroll position update together.
- Phase 3 was approved after the responsive alignment guidelines were applied. The Approach section describes what we do together in each step, how we agree on contributions and ownership, and how to start a conversation. The funding FAQ distinguishes reaching out from agreeing to build.
- Phase 4 was approved after local review of the hearth illustration and proposed spaces. The Vision section identifies the current prototyping studio and presents the future lab as a concept through the existing hearth illustration and expandable descriptions of the proposed spaces.
- Phase 5 was approved after local review of the idea submission flow. The idea form explains how submissions are used, guides visitors to field errors, preserves answers when a request fails, and confirms receipt on success. The local file and production email delivery paths use the existing submission contract.
- **Phase 6 is complete.** [PR #1](https://github.com/zdiehlio/mythfits/pull/1) was merged, and the site is live at [mythfits.io](https://mythfits.io/). The founder verified that the production idea submission form works.

### Phase 6 local release checks

- **Accessibility.** Axe 4.14.1 reported zero automated WCAG 2.0/2.1 A/AA violations at 390px and 1440px in the idle hero, revealed hero, and form validation states. Axe left some contrast checks for manual review. The revised orange button has 6.01:1 contrast with white text, and the revised eyebrow color has 7.64:1 contrast on ivory. The mobile no-JavaScript path exposes the navigation and static phoenix and disables submission.
- **Responsive behavior.** The hero copy and controls retained their positions through ignition and replay at 320px, 390px, 768px, and 1440px, and at 844×390 in landscape after fonts loaded. Actual 200% and 400% browser zoom showed no horizontal overflow, hero overlap, or clipped form fields.
- **Performance.** The hero preload now requests the artwork used by the page, and the footer logo loads lazily. The Vision illustration went from about 2.28 MB to 381 kB while keeping its dimensions and transparency. One cold local browser run per viewport measured about 403 kB of same-origin subresources, 312 ms LCP, and CLS of 0.0006 on mobile and 0.0022 on desktop. The mobile baseline transferred about 663 kB of same-origin subresources. These unthrottled loopback readings are local estimates.
- **Search and sharing.** The built HTML contains the static hero, section anchors, canonical URL, social metadata, and structured data. The social image, robots file, sitemap, and configured preview-domain noindex rule were checked in the build and configuration.
- **Idea submission.** An isolated preview with synthetic data verified validation, retained answers after failure, duplicate-submit protection, one local save, and a clean reset.

## Checklist for future releases

1. Review the candidate and confirm public artwork rights and any attribution requirements.
2. Verify the authorized Vercel preview’s indexing headers and confirm the Resend configuration. Send a synthetic idea to a designated test recipient and confirm delivery and reply-to.
3. On approval to deploy, use the reviewed revision and keep the previous deployment available for rollback. After deployment, smoke-test the production page, form, canonical URL, robots file, and sitemap.
