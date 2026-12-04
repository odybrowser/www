// The made-up web pages shown inside the drawn window.

const Lisbon = () => (
  <svg viewBox="0 0 600 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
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
  <svg viewBox="0 0 290 163" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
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
    <div className="site">
      <b>The Weekender</b>
      <span>Cities</span>
      <span>Food</span>
      <span>Trains</span>
    </div>
    <div className="art">
      <div className="kick">Travel</div>
      <h4>A long weekend in Lisbon</h4>
      <p className="deck">Three days of trams, tiles and custard tarts, and where to eat between the hills.</p>
      <Lisbon />
      <p>
        Start in Alfama before the crowds. By ten, walk down to the river and take the 15E tram west to Belém, where the
        queue at{" "}
        <span className="a" data-link>
          Pastéis de Belém
        </span>{" "}
        moves faster than it looks.
      </p>
      <p>Spend the afternoon on the miradouros. Every hill has one, and every one claims the best sunset.</p>
    </div>
  </>
);

export const Checklist = () => (
  <>
    <div className="site">
      <b>ody / release</b>
      <span>Code</span>
      <span>Issues</span>
      <span>Pull requests</span>
    </div>
    <div className="art">
      <div className="kick" style={{ color: "#2f7d52" }}>
        Milestone 0.3
      </div>
      <h4>Release checklist</h4>
      <p className="deck">Two of five done. Ship when the disk image is notarized.</p>
      <ul className="check">
        <li className="d">
          <i>✓</i>
          <span>Bump Chromium to the new stable</span>
        </li>
        <li className="d">
          <i>✓</i>
          <span>Rebase the patch series</span>
        </li>
        <li>
          <i />
          <span>Notarize the disk image</span>
        </li>
        <li>
          <i />
          <span>Write the release notes</span>
        </li>
        <li>
          <i />
          <span>Update the features page</span>
        </li>
      </ul>
    </div>
  </>
);

export const Lecture = () => (
  <>
    <div className="site">
      <b>Linear Algebra</b>
      <span>Lectures</span>
      <span>Problems</span>
      <span>Exams</span>
    </div>
    <div className="art">
      <div className="kick" style={{ color: "#2b6cb0" }}>
        Lecture 8
      </div>
      <h4>Eigenvalues, explained</h4>
      <p className="deck">Some vectors only stretch when a matrix acts on them. Those are the interesting ones.</p>
      <div className="formula">A v = λ v</div>
      <p>Here λ is the eigenvalue: how much v is stretched. To find it, solve det(A − λI) = 0.</p>
    </div>
  </>
);

export const Concert = () => (
  <>
    <div className="site">
      <b>Fado Live</b>
      <span>Schedule</span>
      <span>Artists</span>
    </div>
    <div className="art">
      <div className="frame">
        <Stage />
      </div>
      <h4 style={{ fontSize: 26, marginTop: 14 }}>Fado live, tonight from Alfama</h4>
    </div>
  </>
);

export const Recipe = () => (
  <>
    <div className="site">
      <b>Lentils &amp; Co.</b>
      <span>Recipes</span>
      <span>Basics</span>
    </div>
    <div className="art">
      <div className="kick" style={{ color: "#4d7c0f" }}>
        Recipe · 40 min
      </div>
      <h4>Lentil soup, the easy way</h4>
      <p className="deck">One pot, eight ingredients, and a squeeze of lemon at the end.</p>
      <p>
        Soften the onion, carrot and celery in olive oil. Add the garlic, cumin and lentils, then the stock, and simmer
        until the lentils give.
      </p>
    </div>
  </>
);

export const Bakery = () => (
  <div className="art">
    <div className="kick">Bakery · Belém</div>
    <h4>Pastéis de Belém</h4>
    <p className="deck">Rua de Belém 84–92 · Open today 8:00–20:00</p>
    <div className="map">
      <svg viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="150" fill="#eef1e6" />
        <path d="M0 110 H400" stroke="#a9c7e8" strokeWidth="26" />
        <path d="M0 70 H400 M120 0 V150 M260 0 V95 M40 0 L180 150" stroke="#fff" strokeWidth="7" />
        <rect x="150" y="20" width="80" height="34" rx="4" fill="#dfe8d0" />
        <circle cx="214" cy="62" r="9" fill="#e0533d" stroke="#fff" strokeWidth="3" />
      </svg>
    </div>
    <p>Baking the same custard tarts since 1837, from a recipe kept by the monastery next door.</p>
  </div>
);

export const Notes = () => (
  <div className="art">
    <div className="kick" style={{ color: "#1a73e8" }}>
      Shared from Slack
    </div>
    <h4>Q1 planning notes</h4>
    <ul>
      <li>Ship Little Ody to everyone</li>
      <li>Record new feature clips</li>
      <li>Write the migration guide</li>
    </ul>
  </div>
);
