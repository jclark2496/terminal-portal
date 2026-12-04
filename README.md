# terminal portal

A terminal that launches into your sites. It boots, prints a pixel-font banner and the sites it knows, and waits at a prompt. Type `ls`, `open kitchen` or `theme eden`, or just click anything blue: nobody has to type.

**Try it:** https://jclark2496.github.io/terminal-portal/

It is the public version of the front door I use for my own sites. That one adds a sign-in (passkeys and invite codes) and a screen for managing who can reach which site. This one is the terminal and its themes, with sample sites, so you can make it yours.

## Commands

| Command | What it does |
|---|---|
| `help` | the list |
| `ls` | your sites; `ls /elsewhere` for your other places |
| `open <site>` | opens it in a new tab |
| `cat <site>` | what it is and where it lives |
| `theme <name>` | `amber`, `green`, `blue`, `paper`, `matrix`, `eden` |
| `fortune` | a zen fortune cookie, never the same twice until the deck runs out |
| `clear` | a clean screen (Ctrl-L) |

Tab completes, ↑ recalls, and there are a few others to find (`whoami`, `sudo`, `exit`, `pwd`, `uname`, `date`).

## Themes

Four are palettes: **amber** (the default), **green**, **blue** and **paper**. Two do more:

- **matrix**: green rain behind the screen, with the names of your sites surfacing in it. The prompt becomes `root@matrix /humans/you #`. Stop typing for 15 seconds and the machine takes the prompt, says so, and runs a few commands of its own, then hands it back. It takes three turns a visit, then leaves you alone.
- **eden**: a beach whose sky follows your clock: sun by day, moon and stars at night, gold at the edges of the day. Waves roll up the sand, and a click on dry sand leaves footprints until the next wave reaches them. `?hour=19` on the address previews another hour.

The last theme you pick is remembered in this browser. `?theme=eden` on the address opens on a theme without saving it. With reduced motion turned on, the boot lines appear at once and the cursor stops blinking.

## Make it yours

Everything that's yours is in [`site/assets/js/config.js`](site/assets/js/config.js): the banner, the prompt, and one line per site.

```js
{n:"kitchen", url:"https://kitchen.example.com", d:"The family recipes.", gate:true},
```

`gate: true` shows `[gate]` beside a site that sits behind its own login. It is only a label: this page checks nothing and holds no secrets. A site on another domain gets `to: "example.org"`.

The banner font covers A–Z, 0–9 and a few marks; on a phone each word gets its own line.

## Run it

It's a static site: HTML, CSS and JavaScript, no build step, no third-party hosts (IBM Plex Mono is included). Copy `site/` to any web host, or:

```sh
npm install    # once: jsdom for the tests
npm run serve  # http://localhost:8601
npm test       # boots it in jsdom, runs every command and theme, audits it
```

It runs under a strict Content-Security-Policy (`script-src 'self'`): there is no inline script anywhere.

The demo is published to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

## License

MIT. IBM Plex Mono is under the SIL Open Font License 1.1 (`site/assets/fonts/OFL.txt`).
