# P. (Mei) Vaish

Source for [portfolio.enigmach.nl](https://portfolio.enigmach.nl/). Jekyll builds a static site. The existing GitHub Actions workflow deploys pushes to `main`.

## Editing the site

- Update the short biography and contact links in `_config.yml`. Restart Jekyll after configuration changes.
- Edit the affiliation, doctoral research, teaching, reviewing, funding and honours in `_data/profile.yml`. The Academic CV page has a print stylesheet for saving the current information as a PDF.
- Edit `_data/navigation.yml` to change the navigation. Short labels are used on narrow screens.
- Edit the community project in `applied/index.html`. The SailScan image and store links come from its project record.

## Adding a publication or software release

Copy a similar Markdown file in `_projects/` and choose a new filename. Keep existing filenames stable because they form the project URLs. The Markdown body appears on the project detail page. Put the image in `assets/images/project/` and set `thumbnail` to its filename and `alt` to a description.

| Front matter | Where it appears |
| --- | --- |
| `title`, `description`, `links` | Project detail and shared metadata |
| `categories: [publication]`, `authors`, `venue`, `publication_order` | Publications |
| `selected`, `short_title`, `selected_summary`, `selected_venue` | Home |
| `software`, `software_title`, `software_summary` | Software & Data |

The three ordering fields are numbers, lowest first. Omit `selected` or `software` to leave a project out of that view. The optional `selected_links` and `software_links` lists override `links` when a view needs different resources. Each link has a `label` and `url`.

## Publishing a blog post

Create a Markdown file in `_posts/` named `YYYY-MM-DD-title.md`. The post layout is assigned automatically.

```markdown
---
title: "Notes on Fourier harmonics"
---

Write the post here.
```

The navigation shows Blog only when Jekyll includes a published post. Until then, `/blog/` redirects home. Future-dated posts need a build after their publication time. Keep private drafts outside this public repository.

## Local checks

With Ruby and Jekyll 4 installed, run the following in the repository root.

```sh
jekyll build --strict_front_matter
jekyll serve
```

Open [localhost:4000](http://localhost:4000/). Check both themes, the Fourier slider, the expandable figures and print preview on the CV page. Try a temporary post to check Blog visibility.

## Credits

The site began with [Takeru Miyato’s template](https://takerum.github.io/) and the [Modernist theme](https://github.com/orderedlist/modernist). The original template is licensed under [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

The locally served DM Sans Latin variable font is distributed under the [SIL Open Font License](assets/fonts/OFL.txt). The Manekko and compositionality figures come from the [Manekko](https://github.com/MIAGroupUT/Manekko) and [Compositionality with Primitives](https://github.com/nis-research/compositionality-with-primitives) research repositories.
