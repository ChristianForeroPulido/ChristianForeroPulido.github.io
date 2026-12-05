# christianforeropulido.github.io

Personal website built with [Hugo](https://gohugo.io). Every push to `main` rebuilds the site and the CV PDF and publishes them with GitHub Pages.

## Where things live

| What | File |
| --- | --- |
| Home text | `content/_index.md` |
| Research summary, preprints, publications, in preparation | `data/research.yaml` |
| Talks, posters, seminars organized, teaching | `data/talks.yaml` |
| CV web page | `data/cv.yaml` |
| CV PDF (LaTeX) | `cv-latex/main.tex` (compiled automatically) |
| Math notes | `content/notes/*.md` |
| Essays | `content/writing/*.md` |
| LaTeX macros (`\HH`, `\QCoh`, ...) | `data/macros.yaml` |
| Name, email, links, note topics | `hugo.toml` |
| Design (fonts, colours) | `assets/main.css` |

## Adding a note

Copy `content/notes/_template.md`, set `draft: false`, and write as in Obsidian:

- Math: `$...$` and `$$...$$`.
- Links to other notes: `[[Note title]]` or `[[Note title|text]]`.
- Environments (numbered automatically): `> [!theorem] Optional name`, `> [!definition]`, `> [!lemma]`, `> [!proposition]`, `> [!example]`, `> [!remark]`, `> [!proof]`.
- `topic:` must be one of `noteTopics` in `hugo.toml`.

An essay in `content/writing/` only needs `title` and `date`.

## Preview locally

```
hugo server
```
then open http://localhost:1313.
