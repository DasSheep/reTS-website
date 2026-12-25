# reTS website

The source of **https://rets.dassheep.tech**, the website of
[reTS](https://github.com/DasSheep/reTS), the Tiberian Sun and Red Alert 2 engine rebuilt in
Rust. The engine, its issues, releases and [documentation](https://github.com/DasSheep/reTS/wiki)
are in the [reTS repository](https://github.com/DasSheep/reTS).

The site is built with [Docusaurus](https://docusaurus.io/):

```sh
npm ci
npm start          # live preview at http://localhost:3000
npm run build      # static output in build/
```

| Path | What it is |
|---|---|
| `src/pages/` | Home, status, roadmap, FAQ, credits and legal pages |
| `blog/` | Devblog posts |
| `static/img/` | Logos and screenshots |
| `src/data/status.json` | Status figures. Generated; do not edit by hand |
| `src/data/ra2-work.json` | What runs of Red Alert 2 and Yuri's Revenge, kept by hand |
| `tools/sync_status.py` | Refreshes `status.json` from an engine checkout: `python tools/sync_status.py --rets <engine checkout>` |
| `tools/leak_check.py` | Checks the built site against a pattern list supplied by the maintainer |

Every push to `main` is built, checked and published to GitHub Pages by
`.github/workflows/deploy.yml`.

## Changing the site

Found a mistake or a broken page? Open an issue or a pull request here. Problems with the engine
itself belong in the [reTS issues](https://github.com/DasSheep/reTS/issues).

Everything here is public. Site text describes what reTS does and how far along it is, in plain
language for players and modders. New devblog posts are published only after the maintainer
approves them.
