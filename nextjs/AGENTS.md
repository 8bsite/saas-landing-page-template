# AGENTS.md: SaaS landing page template (Next.js)

One-page website for a SaaS or app that sends small businesses one short weekly message, with a phone mockup, two plans and a contact form. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; the counts the CSS fixes are listed below.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.noise__stage` `.noise__head` `.noise__field` (noise), `.sources__cols` (sources), `.note__panel` `.note__phone` `.note__part` `.note__block` `data-part` (note), `.makers__stage` `.makers__track` (makers), `.field__stage` `.field__grid` `data-field-zoom` (field), `.pricing__plan` (pricing).
- Selectors the interactive parts use: `.nav__toggle`, `.nav__overlay`, `.nav__close` (`components/sections/Nav.tsx`) and `.contact__done`, `.contact__error` (`components/ui/ContactForm.tsx`). The footer element carries `data-paused` while off screen (`components/ui/FooterSection.tsx`).
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `No dashboards.` is 14, `No streaks.` is 11, `No charts at midnight.` is 22, `One sentence on Monday.` is 23. The contact address is 20.
- The wordmark is six pieces of drawn SVG stroke paths (top bar, menu overlay, phone, two surface tiles, footer), not text in a font. Changing the name needs new paths in each of them (the `MARK_PATHS` list in `components/sections/Nav.tsx` and the footer's six glyph paths, which the footer wave moves one by one).
- The four manifesto lines and the contact address carry `--len`, their character count, which sets the font size so they fit the width. Update it when the text changes.
- The first screen has 18 signal chips, the sources section exactly five columns, the makers track five cards, the field grid exactly eight tiles, the pricing row two plans and the manifesto four lines; the motion CSS and the scene measurements are built for those counts. The field zoom starts from the tile marked `data-field-zoom`.
- The phone mockup, tiles, chips and arches are HTML and CSS, not images: recolour them through the colour variables in `styles/tokens.css`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #6e1c1a (maroon: page ground, buttons, the note panel, manifesto and contact backgrounds), `--color-2` #fee7a6 (butter: first screen, moodboard and FAQ backgrounds, signal chips, form fields), `--color-3` #3d2217 (dark brown: body text, makers, surfaces and footer backgrounds, borders), `--color-4` #8c4f25 (rust), `--color-5` #bb9657 (gold), `--color-6` #171616 (near-black: sources and pricing backgrounds, the phone body). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Start free button in the top bar and the phone menu, Start listening button in the first screen: now `#pricing`; the owner's sign-up or trial page.
- Read a Monday note link in the first screen: now `#note`; keep it, or link to a sample note or a demo.
- Start four free weeks buttons in the two plans (Studio, Collective): now `#contact`; the owner's checkout or sign-up page for each plan.
- Email links in the questions and the large address in the contact section: now `mailto:hello@murmur.example`; the owner's support address.
- Phone link in the contact section: now a placeholder number; the owner's number, or delete the line.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `shop`, `message`) sends nothing: post `new FormData(form)` to the owner's service (Formspree or similar) in `submit()` when the fields are valid, or delete the form.
- The name murmur (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (11, Unsplash: makers 5, field 5, faq 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: Studio €9 a month, Collective €24 a month, "Prices include VAT", billing terms, "Four Mondays free" and "No card needed until your fifth note" (pricing, FAQ).
- Customer count and customers: "forty-one small studios" and the five named makers with trades, towns and quotes (makers, field notes).
- What the product connects to and does: five sources, read-only access, "under twenty" words per sentence, "The common online shop platforms and card readers" (sources, note, FAQ).
- Delivery: Monday at 7:40, by app, email or text, a Thursday check-in, a printed card posted weekly (note, surfaces, pricing).
- Privacy promises: no ads, no data sold, stored in the EU, deleted the day an account closes, no notifications after six (manifesto, FAQ).
- Pause and cancel terms: pause up to eight weeks without billing, cancel in two taps (FAQ, pricing).
- Plan limits: one shop, up to five shops, up to eight people, replies from a person within a day (pricing, FAQ, contact).
- Sample signals and figures: 41 shop visits, 3 returns, a green vase saved 12 times, card fees up 0.2%, a postage change in May, and the other chips (first screen, sources).
- Company: "murmur AB, Stockholm", the Stockholm studio address, phone, email and hours Monday to Thursday 9:00 to 16:00 are placeholders (contact, footer, FAQ).
- Languages and time zones: "Notes arrive in your language and your time zone" (note).
- The note's date "Monday, 13 October" and "Week 42" (note, surfaces).
- "Posted weekly on Collective" and the Collective plan features (surfaces, pricing).

## Known limits
- On phones the "Heard this week" lines in the five sources columns are hidden to fit the screen.
- The contact form has no backend: it checks the name and email, shows the thank-you line and sends nothing until you connect a form service.
- The first screen, the sources, the makers and the moodboard pin the page (300svh, 290svh, a long horizontal track and a zoom), which feels long on short laptop screens.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, nothing is pinned and the smooth wheel is off: every section shows its finished layout, the makers as a grid, the whole moodboard, and the phone's blocks are not lit as you read the three parts. In Firefox the first-screen load-in and the footer wave still play; with reduced motion they stop.
- Five Unsplash portraits and five moodboard photos load from Unsplash's servers, and the maker names on them are invented.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and murmur left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #6e1c1a, `neutral` or `surface` #fee7a6, `secondary` or `on-surface` #3d2217, `rust` #8c4f25, `tertiary` #bb9657, `near-black` #171616. Fonts: `font-gabarito`, `font-rethink-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`;
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - badges and tags: `.m-chip`, `.m-chip-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
