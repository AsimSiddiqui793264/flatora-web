import { Link } from "react-router-dom";

const roles = [
  {
    name: "Find a home",
    detail: "Explore places that fit your life and budget.",
    icon: "⌂",
    signup: "/signup",
    login: "/login?role=tenant",
    tone: "mint",
  },
  {
    name: "List a property",
    detail: "Meet serious renters and manage enquiries.",
    icon: "↗",
    signup: "/signup/broker",
    login: "/login?role=broker",
    tone: "peach",
  },
  {
    name: "Admin access",
    detail: "Manage broker verification and the platform.",
    icon: "✦",
    login: "/login?role=admin",
    tone: "lavender",
  },
];

export default function Welcome() {
  return (
    <div className="welcome">
      <section className="welcome-hero">
        <div className="welcome-copy">
          <span className="eyebrow"><span className="eyebrow-dot" /> A better way to find your place</span>
          <h1>Come home to<br /><span>something better.</span></h1>
          <p>Find a place that feels like yours. Flatora brings trusted local homes and the people behind them together.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#choose-your-path">Find your next home <span aria-hidden="true">↗</span></a>
            <Link className="button-text" to="/login">I already have an account <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-proof">
            <div className="proof-avatars" aria-hidden="true">
              <span>H</span><span>A</span><span>S</span>
            </div>
            <p><strong>A more personal property journey</strong><br />Made for renters, brokers and real people.</p>
          </div>
        </div>
        <div className="welcome-photo-wrap">
          <img
            className="welcome-photo"
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85"
            alt="Warm, sunlit living room in a modern home"
          />
          <div className="photo-caption">
            <span className="caption-icon" aria-hidden="true">⌂</span>
            <span><strong>Your next chapter</strong><small>Could start right here.</small></span>
            <span className="caption-arrow" aria-hidden="true">↗</span>
          </div>
          <span className="photo-sticker">A place<br />to belong.</span>
        </div>
        <div className="hero-decoration" aria-hidden="true">F</div>
      </section>

      <section className="role-section" id="choose-your-path">
        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR SPACE, YOUR WAY</span>
            <h2>How can we help you today?</h2>
          </div>
          <p>Choose your path to get started with Flatora.</p>
        </div>
        <div className="role-grid">
          {roles.map((role) => (
            <article className="role-card" key={role.name}>
              <div className={`role-icon ${role.tone}`} aria-hidden="true">{role.icon}</div>
              <h3>{role.name}</h3>
              <p>{role.detail}</p>
              <div className="role-actions">
                {role.signup && <Link className="role-signup" to={role.signup}>Create account <span aria-hidden="true">→</span></Link>}
                <Link className={role.signup ? "role-login" : "role-signup"} to={role.login}>Log in <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="welcome-note">
        <span className="note-mark" aria-hidden="true">✳</span>
        <p><strong>Good places. Good people.</strong> Let’s make finding your next place feel a little more like coming home.</p>
      </section>
    </div>
  );
}
