import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { Headline, AsOf } from '@site/src/components/Status';
import styles from './index.module.css';

// Official Westwood Studios artwork, credited to its owners in every caption.
const PRESS = '/img/press';
const PRESS_CREDIT = '© Electronic Arts Inc.';

// The two game families, side by side and in the same shape: the same number of screenshots for each.
const GAMES = [
  {
    id: 'ts',
    name: 'Tiberian Sun and Firestorm',
    logos: [
      ['tiberian-sun/ts-logo.png', 'Command & Conquer: Tiberian Sun'],
      ['tiberian-sun/firestorm-logo.png', 'Command & Conquer: Tiberian Sun Firestorm'],
    ],
    badge: 'Playable now',
    body: 'Skirmish and both campaigns, from the original menus to the score screen, with movies, saving, random maps, network play and mods.',
    next: 'Next: the last long games checked against the original, and Modern mode, now in preview.',
    action: { href: 'https://rets-web.dassheep.tech', label: 'Play in your browser' },
    shots: [
      ['tiberian-sun-grand-canyon-disruptor-assault', 'Tiberian Sun, Grand Canyon: Disruptors, Hover MLRS and jump jet infantry break into a Nod base.'],
      ['firestorm-tiberium-forest-base-under-fire', 'Firestorm, Tiberium Forest: deployed Juggernauts shell a GDI base at dusk.'],
      ['firestorm-cityscape-devils-tongue-attack', "Firestorm, Cityscape: two Devil's Tongue flame tanks inside a rival Nod base."],
      ['tiberian-sun-tunnel-training-snow-battle', 'Tiberian Sun, Tunnel Training: a GDI base under attack in the snow.'],
      ['firestorm-xcapades-gdi-snow-base', 'Firestorm, Xcapades: a GDI base on the ice, Titans on guard by a Tiberium field.'],
      ['tiberian-sun-grand-canyon-wide', 'Tiberian Sun, Grand Canyon: a GDI base above the road and river bridge, 1920×1080.'],
    ],
  },
  {
    id: 'ra2',
    name: "Red Alert 2 and Yuri's Revenge",
    logos: [
      ['red-alert-2/ra2-icon.png', 'Command & Conquer: Red Alert 2'],
      ['red-alert-2/yr-logo.png', "Command & Conquer: Yuri's Revenge"],
    ],
    badge: 'Early preview',
    body: 'Skirmish, the campaigns, co-operative missions and network play run, with superweapons, aircraft, computer opponents, movies and saving. It is still being built: parts are missing, and matches do not follow the original exactly yet.',
    next: 'Next: the missing parts, then checking every frame against the original.',
    action: { href: 'https://rets-web.dassheep.tech', label: 'Try it in your browser' },
    shots: [
      ['red-alert-2-dc-uprising-tank-battle', 'Red Alert 2, DC Uprising: Soviet tanks, V3 launchers and Tesla troopers attack an Allied base. Staged.'],
      ['yuris-revenge-manhattan-mayhem-kirov-attack', "Yuri's Revenge, Manhattan Mayhem: a Kirov airship and Soviet tanks over an Allied base. Staged."],
      ['yuris-revenge-paris-revisited-yuri-base', "Yuri's Revenge, Paris Revisited: Yuri's base beside the boulevards."],
      ['red-alert-2-anytown-amerika-allied-base', 'Red Alert 2, Anytown, Amerika: an Allied base on the wheat fields.'],
      ['yuris-revenge-dry-heat-soviet-base', "Yuri's Revenge, Dry Heat: a Soviet base in the desert, ringed by Tesla coils."],
      ['red-alert-2-dc-uprising-soviet-riverside', 'Red Alert 2, DC Uprising: the edge of a Soviet base on the riverside.'],
    ],
  },
];

const DOCS = [
  { title: 'Build and run', href: 'https://github.com/DasSheep/reTS/wiki/Build-from-source', body: 'Prerequisites, building the client from source, running it against your game data, and testing.' },
  { title: 'Architecture', href: 'https://github.com/DasSheep/reTS/wiki/Architecture-overview', body: 'How the engine is put together: crates, modules, the game loop, determinism, content loading and rendering.' },
  { title: 'Engine Reference', href: 'https://github.com/DasSheep/reTS/wiki/Engine-Reference', body: 'Exactly how the engine behaves, system by system, with what is confirmed for each game.' },
  { title: 'For AI agents', href: 'https://github.com/DasSheep/reTS/wiki/For-AI-agents', body: 'The whole wiki as a git repository of markdown, status as JSON, and the MCP gateway into the engine.' },
];

const PILLARS = [
  {
    title: 'Faithful first',
    body: 'Same rules, same timing, same quirks. The simulation is checked against the original game frame by frame, and anything that does not match is a bug.',
  },
  {
    title: 'Standalone',
    body: 'A native engine written in Rust for modern systems. It needs no original executable and no compatibility layer. You bring your own copy of the game data.',
  },
  {
    title: 'Built to grow',
    body: 'A Modern mode grows beside the classic games: new menus, touch controls, a multicore simulation and a GPU renderer, on the same rules and art. A first preview runs in the browser; bigger maps and more players come later.',
  },
];

export default function Home() {
  return (
    <Layout
      title="Tiberian Sun and Red Alert 2, rebuilt in Rust"
      description="reTS is a faithful, standalone Rust engine for Tiberian Sun, Firestorm, Red Alert 2 and Yuri's Revenge. Bring your own game data.">
      <header className={styles.hero}>
        <div className={`${styles.heroArt} ${styles.heroTs}`} />
        <div className={`${styles.heroArt} ${styles.heroRa2}`} />
        <div className={styles.heroInner}>
          <img src="/img/brand/rets-wordmark-solid-white.svg" alt="reTS" className={styles.wordmark} />
          <p className={styles.tagline}>
            The Tiberian Sun and Red Alert 2 engine, rebuilt in Rust to match the originals down to the frame.
          </p>
          <div className={styles.buttons}>
            <a className="button button--primary button--lg" href="https://rets-web.dassheep.tech">Play in your browser</a>
            <a className="button button--secondary button--lg" href="https://github.com/DasSheep/reTS/wiki">Read the docs</a>
            <Link className="button button--secondary button--lg" to="/status">Where it stands</Link>
          </div>
        </div>
      </header>
      <main className="container margin-vert--lg">
        <section className={`margin-bottom--xl ${styles.games}`} aria-label="The games">
          {GAMES.map((g) => (
            <article key={g.id} className={`${styles.game} ${styles[g.id]}`}>
              <div className={styles.logos}>
                {g.logos.map(([file, alt]) => <img key={file} src={`${PRESS}/${file}`} alt={alt} />)}
              </div>
              <h2>{g.name}</h2>
              <span className={styles.badge}>{g.badge}</span>
              <p>{g.body}</p>
              <p className={styles.small}>{g.next}</p>
              <Link className="button button--primary" {...g.action}>{g.action.label}</Link>
              <p className={styles.credit}>Logos: Westwood Studios. {PRESS_CREDIT}</p>
            </article>
          ))}
        </section>

        <section className={styles.pillars}>
          {PILLARS.map((p) => (
            <div key={p.title} className={styles.pillar}>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </section>

        <section className="margin-vert--xl">
          <h2>Documentation</h2>
          <div className={styles.pillars}>
            {DOCS.map((d) => (
              <a key={d.href} href={d.href} className={styles.docCard}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </a>
            ))}
          </div>
        </section>

        <section className="margin-vert--xl">
          <h2>Where it stands</h2>
          <p>
            All four games run on one engine. Tiberian Sun and Firestorm came first and are complete enough
            to play from start to finish. Red Alert 2 and Yuri's Revenge are an early preview, and where the work is now.
          </p>
          <Headline />
          <p className={styles.small}>
            Figures come straight from the project's tracker, last updated <AsOf />.{' '}
            <Link to="/status">Full status</Link>
          </p>
        </section>

        <section className="margin-vert--xl">
          <h2>Screenshots</h2>
          {GAMES.map((g) => (
            <React.Fragment key={g.id}>
              <h3>{g.name}</h3>
              <div className={styles.gallery}>
                {g.shots.map(([file, caption]) => (
                  <figure key={file} className={styles.figure}>
                    <a href={`/img/shots/${file}.png`}>
                      <img src={`/img/shots/${file}.png`} alt={caption} loading="lazy" />
                    </a>
                    <figcaption>{caption}</figcaption>
                  </figure>
                ))}
              </div>
            </React.Fragment>
          ))}
          <p className={styles.small}>
            Drawn by the reTS engine from installed game data. These are computer-versus-computer
            skirmishes with the map revealed. In the two marked "Staged", extra units were placed and sent to
            attack. The Red Alert 2 pictures are from work in progress: the sidebar in them lists every side's
            buildings.
          </p>
        </section>

        <section className={`margin-vert--xl ${styles.westwood}`}>
          <figure className={styles.westwoodLogo}>
            <img src={`${PRESS}/tiberian-sun/westwood-logo.png`} alt="Westwood Studios logo" loading="lazy" />
            <figcaption>Westwood Studios logo. {PRESS_CREDIT}</figcaption>
          </figure>
          <div>
          <h2>Made by Westwood</h2>
          <p>
            Tiberian Sun, Firestorm, Red Alert 2 and Yuri's Revenge were created by Westwood Studios
            between 1999 and 2001. Every rule, timing and quirk reTS reproduces is their design, and
            the art, music and voices you see and hear are theirs, loaded from your own copy of the
            games. <Link to="/credits">Credits</Link>
          </p>
          </div>
        </section>

        <section className="margin-vert--xl">
          <h2>What you need</h2>
          <p>
            The reTS engine ships no game code or assets. To play, you need your own copy of the
            games. Tiberian Sun and Firestorm were made freeware by EA in 2010; Red Alert 2 and Yuri's Revenge
            are sold in the Command & Conquer collections. All four open in your browser at{' '}
            <a href="https://rets-web.dassheep.tech">rets-web.dassheep.tech</a>. The{' '}
            <Link to="/devblog">devblog</Link> will announce the desktop builds.
          </p>
        </section>
      </main>
    </Layout>
  );
}
