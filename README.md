# darrel

my portfolio. one hand-written page: html, css, and a little javascript.
no framework, no build step, no bundler. it deploys straight to github pages.

**live at [darrelpppp.github.io/darrel](https://darrelpppp.github.io/darrel/)**

the root url, <https://darrelpppp.github.io>, still works: a second tiny repo named
`darrelpppp.github.io` holds a redirect to this one.

## what's inside

```
index.html                 the whole page
assets/style.css           paper + ink styling, lowercase type, one vermilion accent
assets/main.js             scroll reveal
assets/favicon.svg         the little seal
assets/resume.pdf          the pdf behind the resume link in the header
.github/workflows/pages.yml  deploys main to github pages
```

## run it locally

any static server works. from this folder:

```bash
python -m http.server 8000
```

then open <http://localhost:8000>. editing `index.html` and refreshing is enough,
there is nothing to rebuild.

## edit the content

everything is in `index.html`, in order: hero, projects, experience, about, stack, contact.

- **resume** — the link at the left of the header points at `assets/resume.pdf`. replace
  that file to swap the resume; the `href` only changes if the filename does.
- **projects** — each one is an `<article class="project">`. copy a block, change the
  title, description, tags, year, and link. the `01`–`04` labels are written by hand.
- **experience** — the same `<article class="project">` block, without tags. the organization
  and dates sit in `.project-meta` on the right.
- **contact** — the email, linkedin and github rows are at the bottom. change the `href`
  and the handle text to update them.
- **kaizen** — the vertical mark in the hero repeats inside `<p class="vertical" lang="ja">`.
  each `<span>` gets a smaller size and lower opacity in `assets/style.css`, so it fades
  down the corner.

## deploy

`main` deploys on every push through github actions:

1. actions builds the artifact from the repo root,
2. `actions/deploy-pages` publishes it,
3. the site appears at <https://darrelpppp.github.io/darrel/> in about a minute.

pages must be set to **build and deployment → github actions** in
*settings → pages* (the workflow asks for this itself, but check it once if a deploy fails).
`.nojekyll` is here so github serves the files as-is.

## notes on the style

lowercase throughout, cream paper, sumi ink, hairline rules, one vertical kaizen mark
and a single vermilion seal. headings are set in Newsreader, with system mincho as the
fallback for the japanese mark. no dark mode, no analytics, no dependencies beyond one
web font.
