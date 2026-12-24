import { type ReactNode, useState } from "react";
import { INVENTORY } from "@/lib/site";
import { Icon, Keys } from "../Icon";
import { Demo } from "./Demo";

function Tip({ title, keys, children }: { title: string; keys?: string; children: ReactNode }) {
  return (
    <div className="row">
      <div className="cap">
        <h3>{title}</h3>
        {keys && <Keys value={keys} />}
      </div>
      <p>{children}</p>
    </div>
  );
}
function Choices({ labels, value, onChange }: { labels: string[]; value: number; onChange: (index: number) => void }) {
  return (
    <div className="seg">
      {labels.map((label, index) => (
        <button type="button" key={label} aria-pressed={value === index} onClick={() => onChange(index)}>
          {label}
        </button>
      ))}
    </div>
  );
}

function Introduction({ searching }: { searching: boolean }) {
  return (
    <div className="intro" id="overview">
      {!searching && (
        <div className="tasks">
          <h1>
            I want <i>to…</i>
          </h1>
          <div className="topics">
            <a href="#links">
              <Icon name="link" />
              <span>Preview or compare a link</span>
              <Icon name="arrow" />
            </a>
            <a href="#lost">
              <Icon name="tab" />
              <span>Find a tab I lost</span>
              <Icon name="arrow" />
            </a>
            <a href="#work">
              <Icon name="folder" />
              <span>Organize a project</span>
              <Icon name="arrow" />
            </a>
            <a href="#watch">
              <Icon name="play" />
              <span>Keep watching while I browse</span>
              <Icon name="arrow" />
            </a>
            <a href="#share">
              <Icon name="share" />
              <span>Share what I found</span>
              <Icon name="arrow" />
            </a>
            <a href="#moving">
              <Icon name="archive" />
              <span>Bring my bookmarks over</span>
              <Icon name="arrow" />
            </a>
          </div>
        </div>
      )}
      <section className="bay night" id="links">
        <img className="sky landscape" alt="" src="/hero/milos-night.webp" width="1585" height="992" loading="eager" />
        <h2 className="headline">
          Take a peek <i>or compare?</i>
        </h2>
        <div className="pair">
          <article id="peek">
            <Demo name="basics/shift" label="Preview a link" />
            <div className="cap">
              <h3>Peek</h3>
              <Keys value="Shift Click" />
            </div>
          </article>
          <article id="split-view">
            <Demo name="basics/option" label="See both pages" />
            <div className="cap">
              <h3>Split View</h3>
              <Keys value="Option Click" />
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}

function LinkOptions() {
  return (
    <section className="block more">
      <h2>
        More ways to <i>open a link.</i>
      </h2>
      <div className="grid">
        <article className="mini">
          <Demo name="basics/command" label="Read it later" />
          <div>
            <h3>Read it later</h3>
            <p>Open a background tab and keep reading.</p>
            <Keys value="⌘ Click" />
          </div>
        </article>
        <article className="mini">
          <div className="shot">
            <img src="/features/little-ody.webp" alt="Use a small window" width="1536" height="1024" loading="lazy" />
          </div>
          <div>
            <h3>Use a small window</h3>
            <p>Open it in Little Ody, outside your tabs.</p>
            <Keys value="⌥ ⌘ Click" />
          </div>
        </article>
        <article className="mini">
          <Demo name="basics/click" label="Go there now" />
          <div>
            <h3>Go there now</h3>
            <p>Follow the link in this tab.</p>
            <Keys value="Click" />
          </div>
        </article>
      </div>
    </section>
  );
}

function LostTabs() {
  return (
    <section id="lost" className="block mint">
      <h2>
        Where did <i>my tab go?</i>
      </h2>
      <div className="recover">
        <div>
          <article className="recent">
            <div className="shot">
              <img
                src="/features/tab-switcher.webp"
                alt="I was just there."
                width="1536"
                height="1024"
                loading="lazy"
              />
            </div>
            <div className="cap">
              <h3>I was just there.</h3>
              <Keys value="Control Tab" />
            </div>
            <p>Tap Control-Tab to go back one tab. Hold Control to see up to five recent tabs.</p>
          </article>
        </div>
        <div>
          <article className="mini">
            <div className="shot">
              <img
                src="/features/command-bar.webp"
                alt="I remember the title."
                width="1536"
                height="1024"
                loading="lazy"
              />
            </div>
            <div>
              <h3>I remember the title.</h3>
              <p>Type it in the command bar and choose Switch to Tab.</p>
              <Keys value="⌘ T" />
            </div>
          </article>
          <Tip title="I closed it by mistake." keys="⇧ ⌘ T">
            Reopen the last tab you closed in this window.
          </Tip>
          <Tip title="It’s been a few days.">
            Search by title or URL in Library → Archived Tabs. Click a result to preview it, or choose Restore to bring
            it back.
          </Tip>
        </div>
      </div>
    </section>
  );
}

function Compare() {
  return (
    <section className="block compose" id="compare">
      <div className="comparecase">
        <div>
          <h2 className="headline">
            Make room for <i>one more page.</i>
          </h2>
          <p>
            Drag a tab to the edge of the page. Split View keeps two to four pages together, even when you pin the
            group.
          </p>
          <div className="comparelist">
            <Tip title="Need the other page just once?">
              Shift-click a link to open Peek. Use ⌘O to keep it as a tab.
            </Tip>
            <Tip title="Want more room for the map?">
              Drag the divider to give one page more room while keeping the others visible.
            </Tip>
          </div>
        </div>
        <Demo name="milos/split-view" label="Two Milos travel guides side by side in Ody" />
      </div>
    </section>
  );
}

function Organize() {
  const [format, setFormat] = useState(0);
  return (
    <section id="work" className="block project">
      <h2>
        Give a project <i>its own place.</i>
      </h2>
      <div className="grid">
        <article>
          <div className="shot">
            <img
              src="/features/folder-search.webp"
              alt="Start with a folder"
              width="1536"
              height="1024"
              loading="lazy"
            />
          </div>
          <div className="cap">
            <h3>Start with a folder</h3>
          </div>
          <p>
            Hover over a collapsed folder and type “beach” to find matching tabs, including those in nested folders.
          </p>
        </article>
        <article>
          <div className="shot">
            <img
              src="/features/space-theme.webp"
              alt="Give the trip its own Space"
              width="1536"
              height="1024"
              loading="lazy"
            />
          </div>
          <div className="cap">
            <h3>Give the trip its own Space</h3>
          </div>
          <p>Create a Space, pin the pages you need and choose a color to spot it at a glance.</p>
        </article>
        <article>
          <div className="shot">
            <img src="/features/gmail.webp" alt="Keep logins separate" width="1536" height="1024" loading="lazy" />
          </div>
          <div className="cap">
            <h3>Keep logins separate</h3>
          </div>
          <p>
            Give Work and Weekend different profiles. Hover over a Gmail Favorite to see unread mail for that account.
          </p>
        </article>
      </div>
      <div className="quick">
        <div>
          <Tip title="Check your next meeting">
            Connect Google or Notion Calendar from a pinned tab or Favorite. Availability depends on Google sign-in
            support.
          </Tip>
        </div>
        <div>
          <Tip title="Jump back into a file">
            Hover over a pinned Notion, Linear or Figma page to find recent pages in the same profile.
          </Tip>
        </div>
        <div>
          <Tip title="Keep today’s tabs under control">
            Choose when inactive unpinned tabs are archived, from 12 hours to 30 days, in Settings → Profiles.
          </Tip>
        </div>
      </div>
      <div className="notebook">
        <div className="explain">
          <h3>Share a reading list.</h3>
          <p>
            Select multiple tabs to copy their links together. For a single page, use <b>Copy URL as Markdown</b> to
            include its title.
          </p>
          <p>This copies a list. Ody doesn’t host a shared folder.</p>
        </div>
        <div className="sheet">
          <div className="sheethead">
            <span>
              <Icon name="folder" /> Beaches
            </span>
            <Choices labels={["Links", "Markdown"]} value={format} onChange={setFormat} />
          </div>
          <div className="linklines" hidden={format !== 0}>
            <span>https://milos.example/sarakiniko</span>
            <span>https://milos.example/firiplaka</span>
            <span>https://milos.example/bus</span>
          </div>
          <div className="linklines" hidden={format !== 1}>
            <span>[Sarakiniko](https://milos.example/sarakiniko)</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Routing() {
  return (
    <section className="block rules" id="routes">
      <div className="howto">
        <div className="scene shell">
          <img src="/features/arch.webp" alt="The coast of Milos" width="1100" height="734" loading="lazy" />
          <div className="rulecard">
            <div className="barhead">
              <span className="traffic"></span>Air Traffic Control
            </div>
            <div className="rule">
              <span>URL contains</span>
              <b>figma.com</b>
              <Icon name="arrow" />
              <strong>Work</strong>
            </div>
            <div className="rule">
              <span>URL contains</span>
              <b>milos.example</b>
              <Icon name="arrow" />
              <strong>Weekend</strong>
            </div>
            <div className="rule">
              <span>Other links</span>
              <Icon name="arrow" />
              <strong>Little Ody</strong>
            </div>
          </div>
        </div>
        <div>
          <h2 className="headline">
            Send work links <i>to Work.</i>
          </h2>
          <p>
            A design file from a message can open in Work. A ferry timetable can land in Weekend. In Settings → Links,
            add a rule for each site.
          </p>
          <div className="quiet">
            <Tip title="Which rule wins?">
              The first match. For other links from apps, choose a default Space or a Little Ody window.
            </Tip>
          </div>
        </div>
      </div>
    </section>
  );
}

function Watch() {
  return (
    <section className="block night media" id="watch">
      <div id="picture-in-picture">
        <Demo name="milos/picture-in-picture" label="A video floating over the itinerary" />
      </div>
      <div>
        <h2 className="headline">
          Switch tabs. <br />
          <i>Keep watching.</i>
        </h2>
        <p>
          With automatic Picture-in-Picture on, a supported video floats over your next tab. Go back and it returns to
          the page.
        </p>
        <div className="quiet">
          <Tip title="Taking notes in Split View?">
            Clicking the other pane leaves the video where it is. Switch away from both pages and it can pop out.
          </Tip>
        </div>
        <article className="mini">
          <Demo name="mini-player" label="Just listening?" />
          <div>
            <h3>Just listening?</h3>
            <p>Pause or resume audio from the sidebar without hunting for the tab.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function Share() {
  return (
    <section id="share" className="block send">
      <h2>
        What should <i>I send?</i>
      </h2>
      <div className="transmit">
        <div>
          <article>
            <div className="shot">
              <img
                src="/features/annotation.webp"
                alt="Point out the exact spot"
                width="1536"
                height="1024"
                loading="lazy"
              />
            </div>
            <div className="cap">
              <h3>Point out the exact spot</h3>
              <Keys value="⇧ ⌘ 2" />
            </div>
            <p>Drag over part of the page, then add an arrow or some text. Copy the image or save it to the Library.</p>
          </article>
        </div>
        <div>
          <article className="mini">
            <div className="shot">
              <img src="/features/clean-link.webp" alt="A clean link" width="1536" height="1024" loading="lazy" />
            </div>
            <div>
              <h3>A clean link</h3>
              <p>Copy the page address without common tracking tags.</p>
              <Keys value="⇧ ⌘ C" />
            </div>
          </article>
          <article className="mini">
            <div className="shot">
              <img src="/features/capture-menu.webp" alt="Capture a page" width="1536" height="1024" loading="lazy" />
            </div>
            <div>
              <h3>Capture a page</h3>
              <p>Use Site Controls to capture a region or the full page. Very tall pages may be cut off.</p>
            </div>
          </article>
        </div>
      </div>
      <div className="quote">
        <div>
          <div className="cap">
            <h3>A quote with its source</h3>
            <Keys value="⌃ ⇧ ⌘ C" />
          </div>
          <p>Select text and use Copy URL as Quote. Paste it into a message as plain text.</p>
        </div>
        <div className="paste">
          <div>&quot;Meet at the harbor&quot;</div>
          <span>https://milos.example/sail#:~:text=Meet%20at%20the%20harbor</span>
        </div>
      </div>
    </section>
  );
}

function Present() {
  const [shared, setShared] = useState(0);
  return (
    <section className={shared ? "block call switched" : "block call"} id="call">
      <div className="demogrid">
        <div>
          <h2 className="headline">
            What can <i>others see?</i>
          </h2>
          <p>
            When you’re sharing a single tab on a call, opening a different one only changes your view. A yellow ring in
            the sidebar marks the shared tab.
          </p>
          <p>
            To switch what everyone sees, hover over the next tab in the sidebar. If available, choose{" "}
            <b>Share this tab instead</b>.
          </p>
          <Choices labels={["Just switch tabs", "Switch the share"]} value={shared} onChange={setShared} />
        </div>
        <div>
          <div className="twoview">
            <figure>
              <figcaption>You see</figcaption>
              <div className="shot">
                <img src="/clips/basics/click.webp" alt="Sunset sail" width="696" height="500" loading="lazy" />
              </div>
            </figure>
            <figure>
              <figcaption>
                <span className="ring"></span>They see
              </figcaption>
              <div className="shot oncall">
                <img src="/features/little-ody.webp" alt="Morning in Klima" width="1536" height="1024" loading="lazy" />
                <img src="/clips/basics/click.webp" alt="Sunset sail" width="696" height="500" loading="lazy" />
              </div>
            </figure>
          </div>
          <p className="result" aria-live="polite">
            {shared
              ? "Now everyone sees the sunset sail. The call stays connected."
              : "You’re checking the sunset sail. The call still shows Klima."}
          </p>
        </div>
      </div>
    </section>
  );
}

function Downloads() {
  return (
    <section id="downloads" className="block downloads">
      <div className="howto">
        <div>
          <h2 className="headline">
            Where did I <i>save that?</i>
          </h2>
          <p>
            Hover over Library for the four most recent downloads and saved captures. Drag a finished file straight into
            a message.
          </p>
          <div className="quiet">
            <Tip title="Find an older download" keys="⇧ ⌘ J">
              Search by filename or narrow the list to one profile.
            </Tip>
            <Tip title="Check the file before you send it">
              Click a finished download to preview it. From there, open it in its app or show it in Finder.
            </Tip>
          </div>
        </div>
        <div className="scene filescene">
          <img src="/features/klima.webp" alt="Klima boat houses" width="950" height="475" loading="lazy" />
          <div className="filecard">
            <div className="barhead">
              <Icon name="archive" /> Library
            </div>
            <div className="file">
              <img src="/features/arch.webp" alt="" width="1100" height="734" loading="lazy" />
              <div>
                <b>Kleftiko.jpg</b>
                <small>Image · Yesterday</small>
              </div>
            </div>
            <div className="file">
              <img src="/features/evening.webp" alt="" width="1586" height="992" loading="lazy" />
              <div>
                <b>Harbor at dusk.webp</b>
                <small>Image · 45 minutes ago</small>
              </div>
            </div>
            <div className="file">
              <img src="/features/annotation.webp" alt="" width="1536" height="1024" loading="lazy" />
              <div>
                <b>Meeting spot.png</b>
                <small>Capture · 12 minutes ago</small>
              </div>
            </div>
            <div className="file">
              <img src="/features/klima.webp" alt="" width="950" height="475" loading="lazy" />
              <div>
                <b>Klima.jpg</b>
                <small>Image · Just now</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Customize() {
  return (
    <section id="tools" className="block workbench">
      <h2>
        Make Ody <i>work your way.</i>
      </h2>
      <div className="triptych">
        <div>
          <div className="sample prefs">
            <div className="popup">
              <div className="barhead">General</div>
              <div>
                Block Ads <span className="switch"></span>
              </div>
              <div>
                Block Trackers <span className="switch"></span>
              </div>
            </div>
          </div>
          <div className="cap">
            <h3>Choose what to block</h3>
          </div>
          <p>
            Turn on ad and tracker blocking in General. Make exceptions in Site Controls. These choices apply to all
            profiles.
          </p>
        </div>
        <div>
          <div className="sample keyboard">
            <div className="keypile">
              <span>⌘</span>
              <span>T</span>
            </div>
          </div>
          <div className="cap">
            <h3>Search a site directly</h3>
          </div>
          <p>Press ⌘T, type a site keyword and press Tab when prompted. Your next words search that site.</p>
        </div>
        <div>
          <div className="sample adjust">
            <div className="popup">
              <div className="barhead">View</div>
              <div>
                Show Sidebar <Keys value="⌘ S" />
              </div>
              <div>
                Refresh the Page <Keys value="⌘ R" />
              </div>
            </div>
          </div>
          <div className="cap">
            <h3>Give the page more space</h3>
          </div>
          <p>
            Hide the sidebar and move to the edge when you need it. Show a top toolbar if you prefer the address above
            the page.
          </p>
        </div>
      </div>
    </section>
  );
}

function DeveloperTools() {
  return (
    <section id="code" className="block dev">
      <div className="howto">
        <div className="scene codepic">
          <div className="editor">
            <div className="editorbar">
              <span className="traffic"></span> localhost
            </div>
            <div className="codebox">
              <div>
                <b>Elements</b>　 Console　 Network
              </div>
              <code>
                &lt;<em>main</em>&gt;
                <br />
                　&lt;<em>h1</em>&gt;A weekend in Milos&lt;/<em>h1</em>&gt;
                <br />
                <mark>
                  　&lt;<em>img</em> <i>alt</i>=<u>"Klima"</u>&gt;
                </mark>
                &lt;/<em>main</em>&gt;
              </code>
            </div>
          </div>
        </div>
        <div>
          <h2 className="headline">
            See how a page <i>works.</i>
          </h2>
          <div className="quiet">
            <Tip title="Inspect an element" keys="⌥ ⌘ I">
              Open Chromium DevTools for the DOM, console and network inspector.
            </Tip>
            <Tip title="Work on localhost" keys="⌃ D">
              Toggle Developer Mode for a site to get a developer toolbar and a distinctive tab.
            </Tip>
            <Tip title="Read a JSON response">
              Developer Mode installs JSON Formatter once per regular profile so you can read structured data.
            </Tip>
          </div>
        </div>
      </div>
    </section>
  );
}

const imports = [
  {
    name: "Chrome & more",
    text: "Bring history and bookmarks from one Chrome, Edge, Brave or Dia profile at a time. Pick an existing Ody profile or create one.",
  },
  {
    name: "Safari",
    text: "Bring history and bookmarks from the default Safari profile. Import passwords separately from an exported file.",
  },
  { name: "Firefox", text: "Bring Firefox history, bookmarks and saved form entries into Ody." },
  {
    name: "Arc",
    text: "Bring local Spaces, shared Favorites and history into Ody. An exported Markdown list imports links with less structure.",
  },
];

function Import() {
  const [browser, setBrowser] = useState(0);
  return (
    <section className="block migrate" id="moving">
      <div className="howto">
        <div>
          <h2 className="headline">
            Bring your <i>bookmarks.</i>
          </h2>
          <p>Choose Ody → Import from Another Browser. What comes over depends on the browser you’re leaving.</p>
          <div className="choose">
            <Choices labels={imports.map((item) => item.name)} value={browser} onChange={setBrowser} />
            <div className="summary" aria-live="polite">
              {imports[browser].text}
            </div>
          </div>
        </div>
        <Demo name="import" label="Choosing bookmarks to import into Ody" />
      </div>
    </section>
  );
}

const cards = [
  {
    Card: Introduction,
    terms: "take peek preview open link without leaving compare two pages side by side split view option shift click",
  },
  {
    Card: LinkOptions,
    terms:
      "more ways open link read later background tab little ody small window go there now current click ⌘Click ⌥⌘Click",
  },
  {
    Card: LostTabs,
    terms:
      "find lost missing tab where did go just there recent last previous switch switcher remember title command bar search closed mistake accidentally reopen restore archive history days control tab ⌃Tab ⌘T ⇧⌘T",
  },
  {
    Card: Compare,
    terms:
      "make room compare two four pages side by side split view screen pane wider drag divider pin preview link peek shift click ⌘O",
  },
  {
    Card: Organize,
    terms:
      "organize project work weekend folder search nested tab space pin color keep logins separate profile account gmail email favorite meeting calendar google notion linear figma file today archive reading list share copy links markdown",
  },
  {
    Card: Routing,
    terms: "send work links space route routing air traffic control rule settings url default little ody other apps",
  },
  {
    Card: Watch,
    terms:
      "switch tabs keep watching video browse floating picture in picture pip automatic split view audio music background play pause resume mini player listen sidebar",
  },
  {
    Card: Share,
    terms:
      "share what should found send part page screenshot screen shot capture full region take image save library mark up copy clean link url quote selected text source highlight tracking ⇧⌘2 ⇧⌘C ⌃⇧⌘C",
  },
  { Card: Present, terms: "share sharing switch tab screen present call meeting others see yellow ring" },
  {
    Card: Downloads,
    terms: "find downloads library files where did save older preview finder screenshot capture drag ⇧⌘J",
  },
  {
    Card: Customize,
    terms:
      "make ody work your way settings customize block ads trackers privacy site controls search site keyword shortcuts keyboard page space show hide sidebar toolbar refresh ⌘T ⌘S ⌘R",
  },
  {
    Card: DeveloperTools,
    terms:
      "see how page works inspect element chromium developer mode tools devtools console network localhost json formatter ⌥⌘I ⌃D",
  },
  {
    Card: Import,
    terms:
      "bring bookmarks over import migrate browser chrome edge brave dia safari firefox arc passwords history spaces profiles favorites markdown",
  },
];

function normalize(text: string) {
  return text
    .toLowerCase()
    .replace(/([⌘⇧⌃⌥])\s+/g, "$1")
    .replace(/[^\p{L}\p{N}⌘⇧⌃⌥]+/gu, " ")
    .trim();
}

const filler = new Set("i a an my the is to and it how do can in for on while from of want".split(" "));

export function Guide({ query }: { query: string }) {
  const words = normalize(query)
    .split(" ")
    .filter((word) => word && !filler.has(word))
    .map((word) => word.replace(/^(tab|link|page|folder|window|profile|space|screenshot|video|site)s$/, "$1"));
  const matches = cards.filter(({ terms }) => {
    const text = normalize(terms);
    return words.every((word) => text.includes(word));
  });
  if (!matches.length)
    return (
      <section className="block empty" role="status">
        <h1>
          No matching <i>cards.</i>
        </h1>
        <p>Try “lost tab”, “preview a link” or “screenshot”.</p>
        <a href={INVENTORY}>Check the feature inventory ↗</a>
      </section>
    );
  return matches.map(({ Card, terms }) => <Card key={terms} searching={Boolean(query)} />);
}
