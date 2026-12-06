import * as stylex from "@stylexjs/stylex";
import type { ReactNode } from "react";
import { font } from "@/styles/tokens.stylex";

// The made-up web pages shown inside the drawn window.
const styles = stylex.create({
  picture: {
    display: "block",
    width: "100%",
    height: "100%",
  },
  site: {
    display: "flex",
    alignItems: "center",
    gap: 18,
    padding: "14px 30px",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#eee",
    font: `12px ${font.sans}`,
    color: "#777",
    whiteSpace: "nowrap",
  },
  siteName: {
    font: `600 18px ${font.serif}`,
    color: "#1c1b22",
    marginRight: "auto",
    letterSpacing: "-0.01em",
  },
  article: {
    padding: "22px 30px",
  },
  articleSmall: {
    padding: "16px 20px",
  },
  kicker: {
    font: `600 11px ${font.sans}`,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
  },
  tint: (color: string) => ({ color }),
  title: {
    font: `400 34px / 1.05 ${font.serif}`,
    letterSpacing: "-0.02em",
    margin: "8px 0",
  },
  titleSmall: {
    fontSize: 24,
  },
  titleUnderVideo: {
    fontSize: 26,
    marginTop: 14,
  },
  deck: {
    font: `15px / 1.45 ${font.sans}`,
    color: "#555",
    margin: "0 0 14px",
  },
  photo: {
    display: "block",
    width: "100%",
    height: 150,
    borderRadius: 8,
    marginBottom: 14,
  },
  text: {
    font: "14px / 1.6 Georgia, serif",
    color: "#333",
    margin: "0 0 10px",
  },
  link: {
    color: "#c2410c",
    textDecoration: "underline",
    textUnderlineOffset: 2,
  },
  tasks: {
    font: `14px / 1.5 ${font.sans}`,
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  task: {
    padding: "9px 0",
    borderBottomWidth: 1,
    borderBottomStyle: "solid",
    borderBottomColor: "#f0f0f0",
    display: "flex",
    gap: 10,
  },
  box: {
    fontStyle: "normal",
    width: 18,
    height: 18,
    borderRadius: 5,
    borderWidth: 1.5,
    borderStyle: "solid",
    borderColor: "#bbb",
    display: "grid",
    placeItems: "center",
    fontSize: 11,
    flex: "none",
  },
  boxTicked: {
    backgroundColor: "#2f7d52",
    borderColor: "#2f7d52",
    color: "#fff",
  },
  taskDone: {
    color: "#888",
    textDecoration: "line-through",
  },
  formula: {
    font: `italic 400 54px / 1 ${font.serif}`,
    textAlign: "center",
    padding: "30px 0",
    backgroundColor: "#faf7f2",
    borderRadius: 8,
    marginBottom: 14,
  },
  video: {
    position: "relative",
    height: 300,
    borderRadius: 10,
    overflow: "hidden",
  },
  map: {
    height: 150,
    borderRadius: 8,
    marginBottom: 14,
    overflow: "hidden",
  },
  notes: {
    margin: 0,
    paddingLeft: 18,
    font: `13px / 1.6 ${font.sans}`,
    color: "#333",
  },
});

const Site = ({ name, links }: { name: string; links: string[] }) => (
  <div {...stylex.props(styles.site)}>
    <b {...stylex.props(styles.siteName)}>{name}</b>
    {links.map((link) => (
      <span key={link}>{link}</span>
    ))}
  </div>
);

const Kicker = ({ color = "#c2410c", children }: { color?: string; children: ReactNode }) => (
  <div {...stylex.props(styles.kicker, styles.tint(color))}>{children}</div>
);

const Task = ({ done, children }: { done?: boolean; children: ReactNode }) => (
  <li {...stylex.props(styles.task)}>
    <i {...stylex.props(styles.box, done && styles.boxTicked)}>{done && "✓"}</i>
    <span {...stylex.props(done && styles.taskDone)}>{children}</span>
  </li>
);

const Lisbon = () => (
  <svg viewBox="0 0 600 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...stylex.props(styles.photo)}>
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffb38a" />
        <stop offset="1" stopColor="#ffd9b8" />
      </linearGradient>
    </defs>
    <rect width="600" height="150" fill="url(#sky)" />
    <circle cx="440" cy="70" r="34" fill="#fff3d6" />
    <path d="M0 110 Q120 70 240 100 T480 92 T600 100 V150 H0Z" fill="#e8866b" />
    <g fill="#f6efe6">
      <rect x="60" y="92" width="34" height="40" />
      <rect x="100" y="80" width="28" height="52" />
      <rect x="134" y="96" width="40" height="36" />
      <rect x="300" y="88" width="30" height="44" />
      <rect x="336" y="76" width="26" height="56" />
    </g>
    <g fill="#c85a44">
      <path d="M58 92 L77 80 L96 92Z" />
      <path d="M98 80 L114 68 L130 80Z" />
      <path d="M298 88 L315 76 L332 88Z" />
    </g>
    <path d="M0 132 H600 V150 H0Z" fill="#5b7fa6" />
    <rect x="200" y="118" width="70" height="14" rx="3" fill="#f5c542" />
    <circle cx="214" cy="133" r="4" fill="#333" />
    <circle cx="256" cy="133" r="4" fill="#333" />
  </svg>
);

export const Stage = () => (
  <svg viewBox="0 0 290 163" preserveAspectRatio="xMidYMid slice" aria-hidden="true" {...stylex.props(styles.picture)}>
    <defs>
      <radialGradient id="stage" cx=".5" cy=".3" r=".8">
        <stop offset="0" stopColor="#ffcf8a" />
        <stop offset=".5" stopColor="#b4436c" />
        <stop offset="1" stopColor="#2a1b3d" />
      </radialGradient>
    </defs>
    <rect width="290" height="163" fill="url(#stage)" />
    <circle cx="145" cy="70" r="26" fill="#2a1b3d" opacity=".85" />
    <rect x="132" y="92" width="26" height="60" rx="8" fill="#2a1b3d" opacity=".85" />
    <g fill="#1a1028">
      <circle cx="30" cy="160" r="22" />
      <circle cx="70" cy="165" r="24" />
      <circle cx="230" cy="162" r="22" />
      <circle cx="268" cy="166" r="24" />
    </g>
  </svg>
);

export const Weekender = () => (
  <>
    <Site name="The Weekender" links={["Cities", "Food", "Trains"]} />
    <div {...stylex.props(styles.article)}>
      <Kicker>Travel</Kicker>
      <h4 {...stylex.props(styles.title)}>A long weekend in Lisbon</h4>
      <p {...stylex.props(styles.deck)}>
        Three days of trams, tiles and custard tarts, and where to eat between the hills.
      </p>
      <Lisbon />
      <p {...stylex.props(styles.text)}>
        Start in Alfama before the crowds. By ten, walk down to the river and take the 15E tram west to Belém, where the
        queue at <span {...stylex.props(styles.link)}>Pastéis de Belém</span> moves faster than it looks.
      </p>
      <p {...stylex.props(styles.text)}>
        Spend the afternoon on the miradouros. Every hill has one, and every one claims the best sunset.
      </p>
    </div>
  </>
);

export const Checklist = () => (
  <>
    <Site name="ody / release" links={["Code", "Issues", "Pull requests"]} />
    <div {...stylex.props(styles.article)}>
      <Kicker color="#2f7d52">Milestone 0.3</Kicker>
      <h4 {...stylex.props(styles.title)}>Release checklist</h4>
      <p {...stylex.props(styles.deck)}>Two of five done. Ship when the disk image is notarized.</p>
      <ul {...stylex.props(styles.tasks)}>
        <Task done>Bump Chromium to the new stable</Task>
        <Task done>Rebase the patch series</Task>
        <Task>Notarize the disk image</Task>
        <Task>Write the release notes</Task>
        <Task>Update the features page</Task>
      </ul>
    </div>
  </>
);

export const Lecture = () => (
  <>
    <Site name="Linear Algebra" links={["Lectures", "Problems", "Exams"]} />
    <div {...stylex.props(styles.article)}>
      <Kicker color="#2b6cb0">Lecture 8</Kicker>
      <h4 {...stylex.props(styles.title)}>Eigenvalues, explained</h4>
      <p {...stylex.props(styles.deck)}>
        Some vectors only stretch when a matrix acts on them. Those are the interesting ones.
      </p>
      <div {...stylex.props(styles.formula)}>A v = λ v</div>
      <p {...stylex.props(styles.text)}>
        Here λ is the eigenvalue: how much v is stretched. To find it, solve det(A − λI) = 0.
      </p>
    </div>
  </>
);

export const Concert = () => (
  <>
    <Site name="Fado Live" links={["Schedule", "Artists"]} />
    <div {...stylex.props(styles.article)}>
      <div {...stylex.props(styles.video)}>
        <Stage />
      </div>
      <h4 {...stylex.props(styles.title, styles.titleUnderVideo)}>Fado live, tonight from Alfama</h4>
    </div>
  </>
);

export const Recipe = () => (
  <>
    <Site name="Lentils & Co." links={["Recipes", "Basics"]} />
    <div {...stylex.props(styles.article)}>
      <Kicker color="#4d7c0f">Recipe · 40 min</Kicker>
      <h4 {...stylex.props(styles.title)}>Lentil soup, the easy way</h4>
      <p {...stylex.props(styles.deck)}>One pot, eight ingredients, and a squeeze of lemon at the end.</p>
      <p {...stylex.props(styles.text)}>
        Soften the onion, carrot and celery in olive oil. Add the garlic, cumin and lentils, then the stock, and simmer
        until the lentils give.
      </p>
    </div>
  </>
);

export const Bakery = () => (
  <div {...stylex.props(styles.article)}>
    <Kicker>Bakery · Belém</Kicker>
    <h4 {...stylex.props(styles.title)}>Pastéis de Belém</h4>
    <p {...stylex.props(styles.deck)}>Rua de Belém 84–92 · Open today 8:00–20:00</p>
    <div {...stylex.props(styles.map)}>
      <svg
        viewBox="0 0 400 150"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        {...stylex.props(styles.picture)}
      >
        <rect width="400" height="150" fill="#eef1e6" />
        <path d="M0 110 H400" stroke="#a9c7e8" strokeWidth="26" />
        <path d="M0 70 H400 M120 0 V150 M260 0 V95 M40 0 L180 150" stroke="#fff" strokeWidth="7" />
        <rect x="150" y="20" width="80" height="34" rx="4" fill="#dfe8d0" />
        <circle cx="214" cy="62" r="9" fill="#e0533d" stroke="#fff" strokeWidth="3" />
      </svg>
    </div>
    <p {...stylex.props(styles.text)}>
      Baking the same custard tarts since 1837, from a recipe kept by the monastery next door.
    </p>
  </div>
);

export const Notes = () => (
  <div {...stylex.props(styles.article, styles.articleSmall)}>
    <Kicker color="#1a73e8">Shared from Slack</Kicker>
    <h4 {...stylex.props(styles.title, styles.titleSmall)}>Q1 planning notes</h4>
    <ul {...stylex.props(styles.notes)}>
      <li>Ship Little Ody to everyone</li>
      <li>Record new feature clips</li>
      <li>Write the migration guide</li>
    </ul>
  </div>
);
