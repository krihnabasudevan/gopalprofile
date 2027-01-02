import Script from "next/script";

const linkedinUrl =
  "https://www.linkedin.com/in/gopal-krishna-basudevan-7b161215b/";
const instagramUrl =
  "https://www.instagram.com/gopalkrishnabasudevan/?hl=en";
const phoneNumber = "+91 9654465913";

export default function Home() {
  return (
    <>
      <div className="ambient" aria-hidden="true" />
      <canvas id="fight-scene" aria-hidden="true" />
      <canvas id="effects" aria-hidden="true" />
      <div className="festive" aria-hidden="true">
        <div className="light-cable" />
        <div id="lights" className="lights" />
        <div className="sleigh">
          <span className="moon-trail">✧ · ✦ ·</span>
          <span className="santa-sleigh">
            🛷<span className="santa-rider">🎅</span>
          </span>
          <span className="deer">🦌 🦌 🦌</span>
        </div>
        <div className="ornaments left">
          <i />
          <i />
          <i />
        </div>
        <div className="ornaments right">
          <i />
          <i />
          <i />
        </div>
      </div>
      <header>
        <a href="#home" className="brand" aria-label="Gopal Krishna Basudevan home">
          <span className="monogram">
            GK<span>.</span>
          </span>
          <span>
            GOPAL KRISHNA<small>BASUDEVAN</small>
          </span>
        </a>
        <nav aria-label="Navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#connect">Connect</a>
        </nav>
        <button
          id="toggle"
          className="toggle"
          type="button"
          aria-pressed="true"
        >
          <span className="toggle-icon">✧</span>
          <span id="toggle-label">Festive effects</span>
          <span className="switch" />
        </button>
      </header>
      <main id="home">
        <section className="hero" aria-label="New Year celebration">
          <div className="hero-inner">
            <div id="season-label" className="season">
              <span>✦</span> THE COUNTDOWN TO{" "}
              <span id="year-art">2027</span> <span>✦</span>
            </div>
            <section
              className="countdown"
              id="countdown"
              aria-label="New Year countdown"
            >
              <h1 id="countdown-title">2027 begins in</h1>
              <div
                className="numbers"
                role="timer"
                aria-label="Time remaining until New Year"
              >
                <div className="number">
                  <strong id="days">00</strong>
                  <span>DAYS</span>
                </div>
                <b>:</b>
                <div className="number">
                  <strong id="hours">00</strong>
                  <span>HOURS</span>
                </div>
                <b>:</b>
                <div className="number">
                  <strong id="minutes">00</strong>
                  <span>MINUTES</span>
                </div>
                <b>:</b>
                <div className="number">
                  <strong id="seconds">00</strong>
                  <span>SECONDS</span>
                </div>
              </div>
              <div className="countdown-copy">
                <span className="live">
                  <span /> LIVE COUNTDOWN · IST
                </span>
                <p id="countdown-description">
                  January 1, 2027 · Midnight in India
                </p>
              </div>
            </section>
            <div className="actions">
              <button className="primary" id="preview" type="button">
                <span aria-hidden="true">✺</span> Preview celebration
              </button>
              <a
                className="secondary"
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Let&apos;s connect
              </a>
            </div>
          </div>
          <div className="cinematic" id="cinematic">
            <canvas id="show-scene" aria-hidden="true" />
            <div className="scene-top">
              <span className="show-live">
                <span /> Animated celebration
              </span>
              <button id="replay" type="button" className="replay">
                <span aria-hidden="true">↻</span> Replay show
              </button>
            </div>
            <div id="launch-note" className="launch-note" aria-hidden="true">
              <span className="launch-dot" />{" "}
              <span id="launch-status">ISRO-inspired launch</span>
            </div>
            <span className="fiction-note">
              Fictional animated spectacle · India spaceflight tribute
            </span>
          </div>
          <div className="intro-block">
            <h2>
              Hi, I&apos;m <span>Gopal Krishna Basudevan.</span>
            </h2>
            <p className="intro">
              Software engineer building meaningful digital experiences,
              fintech solutions and technology for a better tomorrow.
            </p>
          </div>
        </section>
        <section className="details" id="about">
          <div>
            <span className="section-label">WHAT I DO</span>
            <h2>Building what&apos;s next.</h2>
            <p>
              I work at the intersection of software engineering, payments and
              digital product development.
            </p>
          </div>
          <div className="detail-links" id="connect">
            <a href="https://tranzactra.com/" target="_blank" rel="noopener noreferrer">
              <span>
                <strong>Tranzactra AI</strong>
                <small>Payment orchestration &amp; fintech</small>
              </span>
            </a>
            <a href="https://vaidhi.in/" target="_blank" rel="noopener noreferrer">
              <span>
                <strong>VAIDHI</strong>
                <small>Premium makhana &amp; snacks</small>
              </span>
            </a>
            <a
              href="https://portfolio-website-wi-0837.bolt.host/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <strong>My portfolio</strong>
                <small>Explore my work</small>
              </span>
            </a>
            <a href="https://buzzoraa.com/" target="_blank" rel="noopener noreferrer">
              <span>
                <strong>Buzzoraa</strong>
                <small>Social engagement &amp; GTM platform</small>
              </span>
            </a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer">
              <span>
                <strong>LinkedIn</strong>
                <small>Connect professionally</small>
              </span>
            </a>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
              <span>
                <strong>Instagram</strong>
                <small>@gopalkrishnabasudevan</small>
              </span>
            </a>
            <a href="tel:+919654465913">
              <span>
                <strong>Call me</strong>
                <small>{phoneNumber}</small>
              </span>
            </a>
          </div>
        </section>
      </main>
      <footer>
        <span>
          © <span id="copyright">2027</span> Gopal Krishna Basudevan
        </span>
        <span className="footer-wish">
          Made with care. <span>✦</span> Here&apos;s to new beginnings.
        </span>
      </footer>
      <div id="cursor" className="cursor" aria-hidden="true">
        <div className="orbit">
          <span className="cursor-santa">🎅</span>
          <span className="orbit-star">✦</span>
        </div>
      </div>
      <dialog id="greeting" aria-labelledby="greeting-title">
        <div className="greeting-inner">
          <button
            id="close-greeting"
            className="close"
            type="button"
            aria-label="Close celebration"
          >
            ×
          </button>
          <div className="celebration-icon" aria-hidden="true">
            ✦
          </div>
          <p className="preview-label" id="preview-label" hidden>
            CELEBRATION PREVIEW
          </p>
          <p className="greeting-eyebrow">CHEERS TO A NEW BEGINNING</p>
          <h2 id="greeting-title">
            Happy
            <br />
            New Year<span id="greeting-year">2027</span>
          </h2>
          <p>
            May this year bring you happiness, success, good health and
            countless new opportunities.
          </p>
          <p className="signature">
            Warm wishes,
            <br />
            <strong>Gopal Krishna Basudevan</strong>
          </p>
          <button id="celebrate" className="primary" type="button">
            Let&apos;s celebrate! ✨
          </button>
        </div>
      </dialog>
      <Script src="/app.js" strategy="afterInteractive" />
      <Script src="/show.js" strategy="afterInteractive" />
    </>
  );
}
