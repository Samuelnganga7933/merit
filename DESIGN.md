# Merit design notes

## Positioning

Merit is the operational layer around legal work: matter administration, records,
documents, systems, billing support, reporting and process. The design should feel
like a serious operating partner, not a law firm and not a generic consultancy.

The core line is **“Your legal operations department.”** The visual system should
support that claim with order, calm and precision.

## Visual grammar

- **Palette:** warm off-white `#F7F8F6`, deep teal `#263E43`, brass `#B79B70`,
  sage supporting tones, near-black text.
- **Typography:** Manrope for display and headings; Inter for body and UI.
- **Layout:** wide margins, strong left alignment, thin rules, asymmetric grids,
  editorial pacing, occasional full-bleed dark sections.
- **Surfaces:** mostly flat. No gradients, glass effects, floating cards or soft
  rounded containers. Borders are hairlines, not boxes.
- **Accents:** brass is used sparingly for labels, indices, focus states and
  small rules. Teal carries authority and large quiet areas.
- **Imagery:** architectural, documentary and textural. No gavels, scales, wigs,
  handshakes, generic boardrooms or staged “legal” stock photography.
- **Motion:** short, quiet reveals and hover transitions. Respect reduced motion.

## Type and spacing

- Display sizes are fluid with `clamp()`; headings use tight tracking and
  balanced wrapping.
- Body copy is capped around 60–66 characters per line.
- Section spacing is generous and consistent. Dense information is organised with
  rules, indices and mono labels rather than cards.
- Uppercase mono labels are functional wayfinding, not decoration on every block.

## Page patterns

- **PageHero:** eyebrow, large title, lead paragraph, optional image or metadata
  list, breadcrumbs.
- **Section header:** eyebrow, heading, short lead, optional action.
- **Service catalogue:** grouped by audience with numbered rows, not tiles.
- **Service detail:** scope, how Merit supports the work, outcomes, boundary note,
  related services, CTA.
- **Operating model:** staged process with explicit responsibilities and limits.
- **Contact:** form first, practical guidance and boundaries alongside.
- **Legal pages:** readable prose, sticky note, visible last-updated date.

## Content rules

- Prefer concrete operational language over legal jargon.
- Describe what Merit does, how it is controlled and where responsibility sits.
- Never imply legal advice, representation, advocacy, reserved legal activity or
  client money handling.
- Do not invent credentials, regulators, client names, case results, testimonials,
  addresses or company numbers.
- State that engagements begin only under a written agreement.
- Keep “no obligation” language about enquiries, not about outcomes.

## Accessibility

- Semantic landmarks and heading order.
- Visible focus styles and a skip link.
- Form labels, descriptions, error messages and live status announcements.
- Sufficient colour contrast for body text and interactive elements.
- Reduced-motion support for reveals and transitions.
- No information conveyed by colour alone.
