# Brand | Mythfits

## Identity

Mythfits (the wordmark is set as MYTHFITS, with FITS in ember orange). Headline: **A better future. Built differently.** Mission line: **Technology should improve the human experience, not replace it.** Footer line: **Ideas into reality.**

The phoenix represents turning possibility into something real through shared work. The hero artwork has a scaffold-like unfinished left wing (viewer left), a finished dark metallic feathered right wing, a molten copper and orange body, and a coal base. Preserve this asymmetry.

The V1 phrases "Every idea starts as an ember" and "Bring your ember" are retired from the public site.

## Visual direction

Warm, grounded, confident and restrained. Near-black surfaces with copper and gold accents alternate with warm paper sections. Large, tight sans-serif headings carry the page, with one accent-colored phrase per heading at most. Avoid stock imagery, SaaS dashboard aesthetics, heavy gradients, neon and gratuitous animation.

## Tokens

The tokens live in `src/styles/tokens.css`. They adapt the palette of the V2 design reference.

| Role | Token | Value |
|---|---|---|
| Dark surface | `--night` | `#151311` |
| Dark call-to-action band | `--night-warm` | `#1e1814` |
| Dark panel (mobile menu) | `--panel` | `#211e1b` |
| Text on light | `--ink` | `#1b1917` |
| Light surface | `--paper` | `#f8f5f0` |
| Alternate light surface | `--cream` | `#e8e1d7` |
| Text on dark | `--white` | `#fffaf4` |
| Decorative copper (rules, large shapes) | `--copper` | `#c75e36` |
| Copper for small text on light | `--copper-text` | `#a34626` |
| Accent on dark (eyebrows, heading accent) | `--gold` | `#e5a478` |
| Wordmark accent | `--ember` | `#ef8752` |
| Action background and hover | `--action`, `--action-hover` | `#ae4c2b`, `#90391f` |
| Secondary text on light and on dark | `--muted`, `--muted-on-dark` | `#68635c`, `#c0b7ad` |
| Rules on light and on dark | `--line`, `--line-on-dark` | `#d7cfc3`, `#4b3a30` |

Components read the contextual tokens `--text`, `--text-muted`, `--accent`, `--rule` and `--focus`. A surface with the `dark` class redefines them, so a component works on either surface.

One deliberate difference from the design reference: the reference sets small uppercase eyebrows on paper in `#c75e36`, which has about 3.8:1 contrast. The site uses `--copper-text` there, which the reference already uses for text links, to meet WCAG AA.

Type is Inter throughout, in weights 400 to 800. The V1 Georgia headings are retired.

## Voice

Plainspoken, confident, warm and concrete. Write for someone running a business or an organization who has a problem to solve. Talk about outcomes rather than hours, tools or team size. Use shorter paragraphs and honest descriptions of what we do.

Avoid hype, corporate jargon, forced mythical terminology, and anything we can't support: numerical claims, testimonials, client names, benchmarks, or cheap-labor positioning. Prefer natural punctuation over double-dash sentence breaks.

## Assets

- `mythfits-assets/hero/phoenix-awakening.webp`: the hero phoenix, transparent. Don't place it on a matte or recolor it.
- `mythfits-assets/brand/phoenix-mark.webp`: the small phoenix mark beside the wordmark in the header and footer. The V2 design handoff derived it from `phoenix-emblem.png`.
- `mythfits-assets/brand/logo-*.{png,webp}`: V1 logo lockups. The site no longer displays them, and structured data still names the light-background logo.
- `docs/archive/awakening/phoenix-master.png`: source-quality phoenix artwork.
- `docs/archive/v1/`: the V1 concept illustration of a future lab. Internal only, see [vision](VISION.md).

Product images on the site must be approved real screenshots with no private data, or concept previews labeled as concepts. Don't generate replacement brand artwork or use third-party or client assets without approval. Confirm asset rights and any attribution requirements before a public release.
