import * as stylex from "@stylexjs/stylex";
import { getClip } from "@/lib/clips";
import type { Row } from "@/lib/inventory";
import { Demo, Demos } from "../Demo";
import { styles as s } from "./styles";

const gestures = [
  { name: "Peek", action: "Stay on this page", keys: "⇧ Click", film: "shift", id: "peek" },
  { name: "Split View", action: "Compare pages", keys: "⌥ Click", film: "option", id: "split-view" },
  { name: "Background tab", action: "Read it later", keys: "⌘ Click", film: "command", id: "background-tab" },
  { name: "Current tab", action: "Go there now", keys: "Click", film: "click", id: "current-tab" },
];

function Keys({ keys }: { keys: string }) {
  return (
    <span {...stylex.props(s.keys)}>
      {keys.split(" ").map((key) => (
        <kbd key={key} {...stylex.props(s.key)}>
          {key}
        </kbd>
      ))}
    </span>
  );
}

function Hero({ switcher }: { switcher: boolean }) {
  return (
    <section id="tab-switcher" {...stylex.props(s.hero, !switcher && s.fallback)}>
      <div {...stylex.props(s.sky)} />
      {switcher ? (
        <>
          <h1 {...stylex.props(s.title)}>
            Back to <i {...stylex.props(s.gold)}>your last tab.</i>
          </h1>
          <p {...stylex.props(s.intro)}>Hold Control and tap Tab to see recent tabs.</p>
          <div {...stylex.props(s.switcher)}>
            <img
              src="/features/tab-switcher.webp"
              alt="Ody’s recent tabs with Sailing trips selected between Klima and Kleftiko"
              width="1536"
              height="1024"
              {...stylex.props(s.tabs)}
            />
          </div>
          <div {...stylex.props(s.label)}>
            Tab switcher <Keys keys="Control Tab" />
          </div>
        </>
      ) : (
        <h1 {...stylex.props(s.title)}>
          Explore <i {...stylex.props(s.gold)}>Ody.</i>
        </h1>
      )}
      <div {...stylex.props(s.foam)} />
    </section>
  );
}

function Picture({ name, alt, style }: { name: string; alt: string; style?: stylex.StyleXStyles }) {
  return (
    <img
      src={`/features/${name}.webp`}
      alt={alt}
      width="1536"
      height="1024"
      loading="lazy"
      {...stylex.props(s.picture, style)}
    />
  );
}

function Film({
  name,
  label,
  style,
  poster,
}: {
  name: string;
  label: string;
  style?: stylex.StyleXStyles;
  poster?: string;
}) {
  const clip = getClip(name);
  return clip && <Demo clip={clip} label={label} style={style} poster={poster} />;
}

export function Guide({ rows }: { rows: Row[] }) {
  const confirmed = new Set(rows.filter((row) => row.status === "ok").map((row) => row.feature));
  const has = (...features: string[]) => features.every((feature) => confirmed.has(feature));
  return (
    <Demos>
      <Hero switcher={has("Recent-tab switcher")} />
      {has(
        "Search and switch to open tabs",
        "Close tabs and reopen the last closed tab",
        "Archive browser and archived-tab restoration",
      ) && (
        <section {...stylex.props(s.block)}>
          <h2 {...stylex.props(s.heading)}>
            Still looking <i {...stylex.props(s.blue)}>for that tab?</i>
          </h2>
          <div id="command-bar" {...stylex.props(s.grid, s.recovery)}>
            <Picture
              name="command-bar"
              alt="Searching for ferry in the command bar offers Switch to Tab for Ferry times."
            />
            <div>
              <article {...stylex.props(s.tip)}>
                <h3 {...stylex.props(s.name, s.line)}>
                  Know the title? <Keys keys="⌘ T" />
                </h3>
                <p {...stylex.props(s.text)}>Type the title, then choose Switch to Tab.</p>
              </article>
              <article {...stylex.props(s.tip, s.rule)}>
                <h3 {...stylex.props(s.name, s.line)}>
                  Just closed it? <Keys keys="⇧ ⌘ T" />
                </h3>
                <p {...stylex.props(s.text)}>Reopen the last tab you closed.</p>
              </article>
              <article {...stylex.props(s.tip, s.rule)}>
                <h3 {...stylex.props(s.name)}>Gone from the sidebar?</h3>
                <p {...stylex.props(s.text)}>Check the Archive to restore an older tab.</p>
              </article>
            </div>
          </div>
        </section>
      )}
      {has("Shift-click links to open Peek", "Peek interactive webpage overlay", "Multiple pages in a Split View") && (
        <section {...stylex.props(s.block, s.sea)}>
          <h2 {...stylex.props(s.heading)}>
            One link. <i {...stylex.props(s.blue)}>Four ways to open it.</i>
          </h2>
          <div {...stylex.props(s.grid, s.links)}>
            {gestures.map(({ name, action, keys, film, id }) => (
              <article key={id} id={id} {...stylex.props(s.gesture)}>
                <h3 {...stylex.props(s.name)}>{action}</h3>
                <Film name={`basics/${film}`} label={name} />
                <div {...stylex.props(s.line, s.caption)}>
                  {name} <Keys keys={keys} />
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      {has("Little Arc / quick browsing window", "Google Mail previews and Favorite unread badge", "Folder search") && (
        <section {...stylex.props(s.block)}>
          <h2 {...stylex.props(s.heading)}>
            Take a <i {...stylex.props(s.blue)}>quick look.</i>
          </h2>
          <div {...stylex.props(s.grid, s.quick)}>
            <article id="little-ody" {...stylex.props(s.wide)}>
              <Picture
                name="little-ody"
                alt="A page about Klima in a small window, with an option to open it in Weekend."
              />
              <h3 {...stylex.props(s.name, s.below)}>Little Ody</h3>
              <p {...stylex.props(s.text)}>
                Open links from other apps in a small window. Move a page into a Space to keep it.
              </p>
            </article>
            <article>
              <Picture name="gmail" alt="A preview of unread mail under the Gmail Favorite." style={s.preview} />
              <h3 {...stylex.props(s.name, s.below)}>See unread mail</h3>
            </article>
            <article>
              <Picture name="folder-search" alt="Searching for beach inside a sidebar folder." style={s.preview} />
              <h3 {...stylex.props(s.name, s.below)}>Search a folder</h3>
            </article>
          </div>
        </section>
      )}
      {has("Picture-in-Picture / automatic video mini-player", "Sidebar audio player and media controls") && (
        <section {...stylex.props(s.block, s.mint)}>
          <h2 {...stylex.props(s.heading)}>
            Switch tabs. <i {...stylex.props(s.green)}>Keep watching.</i>
          </h2>
          <div {...stylex.props(s.grid, s.watch)}>
            <article id="picture-in-picture">
              <Film name="milos/picture-in-picture" label="Picture-in-Picture" style={s.pip} />
              <h3 {...stylex.props(s.name, s.below)}>Picture-in-Picture</h3>
              <p {...stylex.props(s.text)}>Watch a floating video while you browse.</p>
            </article>
            <article id="mini-player" {...stylex.props(s.player)}>
              <Film name="mini-player" label="Mini player" style={s.mini} />
              <div>
                <h3 {...stylex.props(s.name, s.below, s.playerTitle)}>Mini player</h3>
                <p {...stylex.props(s.text)}>Pause or skip a track from the sidebar.</p>
              </div>
            </article>
          </div>
        </section>
      )}
      {has("Space colors, gradients, texture and appearance", "Switch Spaces by gesture or keyboard") && (
        <section {...stylex.props(s.block, s.coast)}>
          <h2 {...stylex.props(s.heading)}>
            Make a Space <i {...stylex.props(s.blue)}>yours.</i>
          </h2>
          <div {...stylex.props(s.grid, s.spaces)}>
            <article id="themes">
              <Picture name="space-theme" alt="Choosing the colors for the Weekend Space." style={s.theme} />
              <h3 {...stylex.props(s.name, s.below)}>Pick a theme</h3>
            </article>
            <article id="spaces">
              <Film name="spaces" label="Switch Spaces" poster="/hero/weekend.webp" style={s.weekend} />
              <h3 {...stylex.props(s.name, s.below)}>Switch Spaces</h3>
            </article>
          </div>
        </section>
      )}
    </Demos>
  );
}
