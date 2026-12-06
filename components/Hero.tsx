import * as stylex from "@stylexjs/stylex";
import { REPO } from "@/lib/site";
import { color, font, home } from "@/styles/tokens.stylex";
import { ui } from "@/styles/ui";
import { Nav } from "./chrome";
import { Fit } from "./Fit";
import { Little, Pip, place, Win } from "./Window";

const u = home.u;
const PHONE = "@media (max-width: 820px)";

const styles = stylex.create({
  // The copy and the windows sit on one wash, which fades into the paper below.
  hero: {
    position: "relative",
    isolation: "isolate",
    backgroundImage: `radial-gradient(ellipse at 87% 60%, #e1c7ec 0, transparent 54%), radial-gradient(ellipse at 53% 65%, #f6d5df 0, transparent 50%), linear-gradient(180deg, #f4eef8, ${color.paper})`,
    paddingBottom: { default: null, [PHONE]: 28 },
    "::after": {
      content: '""',
      position: "absolute",
      zIndex: -1,
      inset: "75% 0 0",
      backgroundImage: `linear-gradient(transparent, ${color.paper})`,
    },
  },
  nav: {
    minHeight: `max(56px, calc(5.5 * ${u}))`,
    padding: `0 ${home.edge}`,
  },
  columns: {
    display: { default: "grid", [PHONE]: "block" },
    gridTemplateColumns: "47% 47.2%",
    columnGap: "1.15%",
    alignItems: "start",
    minHeight: { default: `calc(37.5 * ${u})`, [PHONE]: 0 },
  },
  copy: {
    padding: { default: `calc(7.3 * ${u}) 0 calc(5 * ${u}) ${home.edge}`, [PHONE]: `28px ${home.edge} 0` },
  },
  title: {
    fontFamily: font.serif,
    fontWeight: 400,
    fontSize: { default: `calc(6.7 * ${u})`, [PHONE]: "clamp(44px, 13vw, 76px)" },
    lineHeight: 0.96,
    letterSpacing: "-0.045em",
    margin: 0,
  },
  text: {
    fontFamily: font.sans,
    fontSize: { default: `max(15px, calc(1.4 * ${u}))`, [PHONE]: 17 },
    lineHeight: 1.42,
    maxWidth: "33ch",
    margin: { default: `calc(1.4 * ${u}) 0 0`, [PHONE]: "16px 0 0" },
  },
  actions: {
    display: "flex",
    flexWrap: "wrap",
    gap: `max(8px, calc(0.65 * ${u}))`,
    marginTop: `max(18px, calc(1.85 * ${u}))`,
  },
  action: {
    fontSize: `max(15px, calc(1.22 * ${u}))`,
    padding: "0.9em 1.2em",
  },
  scene: {
    marginTop: { default: `calc(3.7 * ${u})`, [PHONE]: 36 },
    marginInline: { default: null, [PHONE]: home.edge },
  },
  window: {
    boxShadow: "0 22px 66px -32px rgba(64, 36, 73, 0.47), 0 0 0 1px rgba(64, 36, 73, 0.14)",
  },
  tag: (left: number, top: number) => ({
    position: "absolute",
    left,
    top,
    borderRadius: 30,
    backgroundColor: "#211e28",
    color: "#fff",
    padding: "7px 12px",
    boxShadow: "0 3px 9px rgba(22, 17, 27, 0.15)",
    font: `600 13px / 1.15 ${font.sans}`,
  }),
});

export function Hero({ download }: { download: string }) {
  return (
    <header {...stylex.props(styles.hero)}>
      <Nav style={[ui.column, styles.nav]} />
      <div {...stylex.props(ui.column, styles.columns)}>
        <div {...stylex.props(styles.copy)}>
          <h1 {...stylex.props(styles.title)}>
            A space for work.
            <br />
            <i>A space for you.</i>
          </h1>
          <p {...stylex.props(styles.text)}>
            A Mac browser with a place for your tabs, your links, and whatever’s playing.
          </p>
          <div {...stylex.props(styles.actions)}>
            <a {...stylex.props(ui.btn, styles.action)} href={download}>
              Download for Mac
            </a>
            <a {...stylex.props(ui.btn, ui.btnLight, styles.action)} href={REPO}>
              View on GitHub
            </a>
          </div>
        </div>
        <div
          {...stylex.props(styles.scene)}
          role="img"
          aria-label="Ody with the Personal Space sidebar, a Lisbon bakery open in Peek, a floating concert player, and planning notes in Little Ody"
        >
          <Fit w={1048} h={592} open>
            <div {...stylex.props(place.at(0, 4, 820, 580))}>
              <Win si={0} peek="shown" style={styles.window} />
            </div>
            <Little style={place.at(715, 248, 330, 270)} />
            <Pip style={place.at(13, 443, 260, 147)} />
            <span {...stylex.props(styles.tag(376, 12))}>Peek</span>
            <span {...stylex.props(styles.tag(13, 404))}>Picture-in-picture</span>
          </Fit>
        </div>
      </div>
    </header>
  );
}
