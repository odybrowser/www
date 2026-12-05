import { REPO } from "@/lib/site";
import { Fit } from "./Fit";
import { Little, Pip, Win } from "./Window";

export function Hero({ download }: { download: string }) {
  return (
    <div className="hero-in">
      <div className="hero-copy">
        <h1>
          A space for work.
          <br />
          <i>A space for you.</i>
        </h1>
        <p>A Mac browser with a place for your tabs, your links, and whatever’s playing.</p>
        <div className="actions">
          <a className="btn" href={download}>
            Download for Mac
          </a>
          <a className="btn light" href={REPO}>
            View on GitHub
          </a>
        </div>
      </div>
      <div
        className="hero-scene"
        role="img"
        aria-label="Ody with the Personal Space sidebar, a Lisbon bakery open in Peek, a floating concert player, and planning notes in Little Ody"
      >
        <Fit w={1048} h={592} open>
          <div className="abs" style={{ left: 0, top: 4, width: 820, height: 580 }}>
            <Win si={0} peek="shown" />
          </div>
          <Little style={{ left: 715, top: 248, width: 330, height: 270 }} />
          <Pip style={{ left: 13, top: 443, width: 260, height: 147 }} />
          <span className="tag" style={{ left: 376, top: 12 }}>
            Peek
          </span>
          <span className="tag" style={{ left: 13, top: 404 }}>
            Picture-in-picture
          </span>
        </Fit>
      </div>
    </div>
  );
}
