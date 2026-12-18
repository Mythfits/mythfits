# Website experience | V2

## Scope and reference

V2 is a five-page site: `/`, `/capabilities`, `/work`, `/about` and `/contact`. The approved design reference is the V2 design handoff, a static five-page prototype with its stylesheet and assets. It is the baseline for layout and copy, subject to human validation. It is a reference, not production code: the site implements it as Vue components, shared styles and centralized copy.

### Opening the reference locally

The handoff lives in the private `Mythfits/mythfits-playbook` repository, pinned at commit `b1242cb328b8a747840b16ed7a953940dbaad8f9`. It is not copied into this public repository. With access to the playbook:

```sh
mkdir -p /tmp/mythfits-v2 && cd /tmp/mythfits-v2
gh api "repos/Mythfits/mythfits-playbook/contents/handoffs/mythfits-v2/Mythfits-V2-Design-Handoff.zip?ref=b1242cb328b8a747840b16ed7a953940dbaad8f9" \
  -H "Accept: application/vnd.github.raw" > handoff.zip
unzip handoff.zip
python3 -m http.server 4174 --directory preview
```

Open <http://localhost:4174/>. The prototype's contact form sends nothing, and its product interface panels are illustrations, not screenshots.

The V1 experience, The Awakening, is retired. Its prototype and master artwork remain in [the archive](archive/awakening/).

## Page structure

Every page has the shared header, one `h1`, and the shared footer.

- **Header.** Phoenix mark and wordmark linking home, then Capabilities, Our Work, About Us and a Let's Talk button. The current page is marked with `aria-current` and an underline. Below 700px the links collapse behind a Menu button. Escape closes the menu and returns focus to the button. Without JavaScript the links stay visible.
- **Home hero.** Eyebrow, headline, mission copy and both calls to action are visible immediately beside the phoenix. Nothing is gated behind an animation. Only the main hero area has a minimum height. The mission line sits in a compact strip beneath it.
- **Page hero.** Eyebrow, headline and one lede on the dark surface, for every page other than home.
- **Call to action band.** A centered closing invitation linking to `/contact`.
- **Footer.** Mark and wordmark, the footer line and links to the four inner pages.

Page bodies, in order:

- **Home.** Why we're different with three pillars, the four capabilities, three product teaser cards linking to their stories, the five process steps, and the founders.
- **Capabilities.** The four offerings, each with examples of what it could look like, then how an engagement starts and the process steps.
- **Our Work.** A story for each product at `/work#pta`, `/work#forge` and `/work#hearth`.
- **About.** The two founders, the operating philosophy and its three values.
- **Contact.** An introduction, what happens next, and the inquiry form.

### Product concept panels

Until approved screenshots exist, each product is shown with an illustrated panel drawn in HTML and CSS. Every panel carries a visible "Interface concept" label and is exposed to assistive technology as one image with a label that says it is a concept. Don't remove the label or present a panel as a screenshot.

## Requirements

- Keep headings, copy, navigation and calls to action as real HTML in the prerendered page. The site must be readable and navigable without JavaScript.
- Keep one `h1` per page and a sensible heading order. Keep the skip link, visible focus indicators and labeled controls.
- Text and controls meet WCAG AA contrast. See the token notes in [brand](BRAND.md).
- No horizontal overflow, clipping or overlap at 320, 390, 768 and 1440 pixels wide or in a short landscape viewport. Check browser zoom and larger text.
- Respect `prefers-reduced-motion`. Motion is limited to short hover transitions. Keep any future animation decoupled from content and navigation.
- Give images their dimensions to avoid layout shift. Preload only the image a page needs first. Load images below the fold lazily.
- Each page has its own title, description, canonical URL and social metadata. Don't copy the prototype's `noindex` into the site.
- No physical hub imagery or location content, no invented clients, results or testimonials, and no placeholder presented as a real screenshot.
- The contact form keeps server-side validation, the honeypot, body limits, the privacy note, and accessible sending, error and success states. Don't replace the real form with a mock.

## Responsive design principles

- **Left-align information.** Heroes, section headings, narrative copy, cards and form fields are left-aligned, matching the V2 reference. This supersedes the V1 guidance to center hero content.
- **Center the closing invitation.** The call to action band is centered.
- **Spacing.** Maintain generous breathing room and consistent horizontal margins through the shared `shell` container.
- **Hierarchy.** Preserve visual hierarchy across screen sizes rather than shrinking the desktop layout.
- **Intentionality.** Each breakpoint should feel designed for that device.

These are guiding principles. Exceptions should serve a clear experiential or usability purpose.

## Decisions still open

- Whether to keep ordinary page loads between routes or add client-side transitions later.
- Final founder descriptions, product status labels and product images, which need approval from Zach and Kerry.
- Whether the homepage should carry any motion from The Awakening, such as drifting sparks, as decoration.
