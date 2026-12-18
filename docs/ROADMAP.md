# Roadmap | Mythfits website

## V2: product and operations studio

V2 repositions the site from an idea-submission studio to an independent product and operations studio with paid client engagements and owned products. See [vision](VISION.md). Work is tracked in the Forge under the `MTH` keys below. The order is a plan, not authorization to release: nothing in V2 launches publicly before human visual acceptance, independent engineering review and release approval.

| Task | Goal | Status |
|---|---|---|
| MTH-001 | Configure the repository and release workflow in the Forge. | Done |
| MTH-002 | Foundation: five prerendered routes, shared header and footer, design tokens, centralized copy, updated docs. | Implemented, in review |
| MTH-003 | Rebuild the homepage and phoenix hero from the design reference. | Implemented, in review |
| MTH-004 | Capabilities and About pages. | Implemented, in review |
| MTH-005 | Portfolio page and product visuals. | Page implemented with screenshots supplied by Zach. Product status wording and Kerry's review outstanding |
| MTH-006 | Replace idea submission with a commercial inquiry. | Implemented, in review. Delivery test through Resend outstanding |
| MTH-007 | SEO, responsive QA and release readiness. | Local checks done. Human acceptance, independent review and release outstanding |

V2 work is held on the `v2` branch. Task branches are stacked pull requests into it, and `v2` merges to `main` only at release, because merging to `main` deploys to mythfits.io.

### V2 local release checks (2026-12-18)

Run against `npm run preview` in headless Chromium with synthetic data.

- **Routes and links.** All five routes and the 404 page load directly with their own prerendered HTML. Every internal link and the three `/work` anchors resolve. No console errors, failed requests or broken images.
- **Search and sharing.** Each route has a unique title and description, a canonical URL matching its address, social tags and valid structured data. Only `404.html` carries `noindex`. The sitemap lists the five routes. The share image is unchanged from V1.
- **Responsive behavior.** No horizontal overflow at 320, 360, 390, 480, 768 and 1440 pixels wide or at 844×390. Renders were inspected at 390, 768 and 1440.
- **Accessibility.** Axe reported zero WCAG 2.0/2.1 A/AA violations on every route at 390 and 1440 and in the form's error state, and left some contrast checks for manual review. One `h1` per page with no skipped heading levels. Skip link, tab order, mobile menu, Escape and no-JavaScript navigation work. With reduced motion, transitions are off and no animation runs. The hero copy never depends on motion.
- **Contact form.** Validation, error focus, a failed request that keeps the visitor's answers, a successful synthetic inquiry and reset work by keyboard at 390. The local endpoint and the production function reject invalid, malformed and oversize requests and drop honeypot submissions.
- **Weight.** The homepage loads about 459 kB of same-origin files uncompressed, of which the hero artwork is 295 kB and the script 104 kB.

### Before V2 can release

1. **Product acceptance.** Kerry reviews layout, copy, meta descriptions and the share image on every page.
2. **Founder descriptions.** Zach and Kerry approve the descriptions on the homepage and About page.
3. **Product visuals and status.** Confirm each product's release status and wording. Confirm the three screenshots are cleared for public use: the YourPTA image names Swansfield Elementary PTA, and the Forge image shows real product and task names.
4. **Hosted checks.** On a Vercel preview or staging deployment, confirm each route, the trailing-slash redirect, the 404 page and its status, and the indexing headers.
5. **Form delivery.** With the Resend configuration confirmed, send a synthetic inquiry to a designated test recipient and check the email content and reply-to.
6. **Independent engineering review** of the `v2` branch, and checks in browsers other than Chromium and with a screen reader.
7. **Release approval.** Merge `v2` to `main` on approval, keep the previous deployment available for rollback, then smoke-test production: pages, form, canonical URLs, robots file and sitemap.

### Open questions

- Founder descriptions, product status labels and product images need approval from Zach and Kerry.
- The Hearth screenshot names disciplines such as Tinker Town and carries the Mythfits name and the tagline "Real-world quests for a more capable, connected life". Kerry should confirm they are right for the public product page.
- Whether to make a V2 share image.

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
