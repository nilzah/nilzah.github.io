# Portfolio site

Static site. No build step, no dependencies, no accounts needed to run it.

## See it right now

Double-click `index.html`. It opens in your browser and everything works,
including the project filter and the adaptive resume.

## Files

```
index.html      Home — a little of everything, pointing at the other pages
work.html       Projects — cards only, click one to open its case study
project.html    ONE template that renders every case study
about.html      About me
resume.html     The interactive resume
contact.html    Contact
anti.html       Anti-Portfolio (route ready, content to come)

assets/css/core.css     The design system. Every page uses it.
assets/css/resume.css   Only the resume's artboard positioning.
assets/css/sheet.css    The Oasis Market page design ("sheet" layout).
assets/css/dark.css     The Barstow page design ("dark" layout).
assets/js/content.js    ← EVERYTHING YOU WOULD EVER CHANGE LIVES HERE
assets/js/core.js       Header, footer, accent colour, reveals, cards, connectors
assets/js/sheet.js      Renders a project that uses the "sheet" layout
assets/js/dark.js       Renders a project that uses the "dark" layout
assets/img/             Drop images here
assets/cv/              The four CV PDFs
```

## Design system

Montserrat throughout, 400 and 700. Background `#0c0706`, white text,
cards in white or olive (`#736e4e`), and one accent that carries the
category meaning:

| Choice | Accent |
| --- | --- |
| Show me all | blue `#abc9db` |
| Research & Development | blue `#abc9db` |
| Design | yellow `#fbf190` |

Everything that is not the background and not white takes that accent,
including the page title. Cards never change colour: Research &
Development cards are white, Design cards are olive. Card connectors take
the project's own category colour, and the one that bridges two
categories fades from the first to the second.

### The unit

Every measurement is written as `calc(<n> * var(--u))`, where

```css
--u: calc(min(100vw, 1920px) / 1920);
```

is one pixel of the 1920-wide Illustrator artboard. So `n` is literally
the number measured off the artboard, and the whole site scales
proportionally at any width up to 1920. Below 900px `--u` becomes `1px`
and the layout reflows into a single column.

Change a colour in the `:root` block at the top of `core.css` and it
re-skins the whole site.

## Interactions

- **Cards** rise on hover, the tick stretches, the arrow leans out.
- **Connectors** are measured in JavaScript from the real card positions,
  so they always join one card to the next no matter what the content
  does, including after "Show more".
- **Section rules** draw in from the page edge as you reach them, and the
  two dashed rules around the CV download read as one continuous stroke.
- **Reveals** replay every time an element passes through the viewport,
  so scrolling back up and down shows them again.
- **"Let's Talk"** hands you a smiley cursor, inviting the click.

### The Barstow page ("dark" design)

Barstow uses a dark page drawn in Illustrator on 16 October 2026. Any
project can use it by setting `layout: "dark"` in `content.js` and filling
the same fields Barstow has. The design lives in `assets/css/dark.css` and
`assets/js/dark.js`, and shares its hero type with the sheet design.

- Sections alternate between a left and a right column.
- A section's `note` is a margin note: its `term` is highlighted in blue
  where it first appears, and the note sits in the opposite column.
  Hovering either one lights up both. On phones the note follows the text.
- Wrap words in `**double stars**` to set them in bold.
- `photo` places one image in the right column, which settles from a
  slight zoom as it scrolls in.

### The Oasis Market page ("sheet" design)

Oasis Market uses its own page design, drawn in Illustrator in October
2026. Any project can use it by setting `layout: "sheet"` in `content.js`
and filling the same fields Oasis has. The design lives in
`assets/css/sheet.css` and `assets/js/sheet.js`.

- **Hero** text arrives once on load, the photo settles from a slight
  zoom, then drifts a little slower than the page as you scroll.
- **Tickets** (Summary, Results) rise in, and lift with a deeper shadow
  on hover. Their notches are real cut-outs.
- **Rules** draw in from alternating edges.
- **Study steps** rise in one after another. The step crossing the middle
  of the screen lights its number yellow. Hovering a step turns it yellow
  and dims the others.
- **LinkedIn** in the Results ticket is a live link.
- **Footer** is yellow here, with a white smiley cursor on "Let's Talk".

All of it is off under `prefers-reduced-motion`, where content renders
fully visible and static.

## Changing the site

Tell Claude. For example:

- "add a 'What I'd do differently' section to every project page"
- "the Tavendi results section should say [...]"
- "add a new project called X, UX and design, 2026"
- "make Design use a warmer yellow"

Almost every change is a `content.js` edit, which is why adding a project
never touches HTML.

## Adding images

Drop the file into `assets/img/` using the exact filename already listed in
`content.js`. For example Tavendi's hero is `tavendi-hero.jpg`.

Missing images are handled deliberately: a missing hero, portrait or step
image removes itself rather than leaving a grey box. The site looks
finished with zero images and better with each one you add. Nothing
breaks.

Recommended sizes: hero 1600x700, gallery 1000x750, portrait 900x1125.

## The visitor view

The resume page asks who is visiting and what they came for. That choice
is saved in the visitor's own browser and applies site-wide: the Projects
page leads with their interest, the accent colour follows it, and the CV
download switches to the matching PDF.

Nothing is ever hidden. Non-matching content dims and drops down the page
rather than disappearing.

## Embedding the resume in Framer

`resume.html?embed=1` drops its own header and footer so Framer's are the
only ones, and posts its height to the parent page so there is no inner
scrollbar. `framer-embed-snippet.html` has the code to paste into a
Framer Embed component.

## Publishing to GitHub Pages (free, about 10 minutes, once)

1. Create a free account at github.com. Pick your username carefully, it
   becomes your URL. `nilooz` gives you `nilooz.github.io`.
2. Click the **+** at top right, then **New repository**.
3. Name it exactly `<your-username>.github.io`.
4. Set it to **Public**. Click **Create repository**.
5. On the next screen click **uploading an existing file**.
6. Drag in everything from this folder: the seven `.html` files, the
   `assets` folder, and this README. Wait for the upload to finish.
7. Click **Commit changes**.
8. Go to **Settings** → **Pages**. Under Branch pick `main` and `/ (root)`,
   then **Save**.
9. Wait two or three minutes. Your site is live at
   `https://<your-username>.github.io`.

To update anything later, upload the changed file the same way and it
replaces the old one.

## Custom domain (optional, about $12 a year)

Buy a domain, add a file named `CNAME` to the repository containing just
your domain name, then point the domain's DNS at GitHub Pages. Settings →
Pages has the exact records. Not needed for launch.

## Contact form

The contact page uses a plain `mailto:` link, which works everywhere and
needs no service. If you want a real form later, Formspree has a free tier
and drops in with no backend.

## Accessibility

Semantic landmarks, skip link, visible focus rings, keyboard-operable
controls with `aria-pressed`, live regions on the result count and the
tailoring line, `prefers-reduced-motion` respected, and contrast checked
against the background.
