import { useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { authenticate } from "../../features/authSlice.js";
import { showToast } from "../../features/uiSlice.js";
import { Field, formData } from "../../components/Field.jsx";

const TITLES = { login: "Welcome back", tenant: "Find your place", broker: "Grow your business" };
const ROLE_COPY = {
  admin: "Admin portal",
  broker: "Broker account",
  tenant: "Tenant account",
};

export default function AuthPage({ mode }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const loginRole = searchParams.get("role");
  const user = useSelector((s) => s.auth.user);
  const heading = TITLES[mode] || TITLES.login;
  const loginLabel = ROLE_COPY[loginRole] || "Your Flatora account";

  useEffect(() => void (user && navigate("/", { replace: true })), [user, navigate]);

  const submit = async (e) => {
    const result = await dispatch(authenticate({ mode, ...formData(e) }));
    if (authenticate.rejected.match(result)) dispatch(showToast(result.error.message));
  };

  return (
    <div className="auth-layout">
      <aside className="auth-aside">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=85"
          alt=""
        />
        <div className="auth-aside-shade" />
        <div className="auth-aside-copy">
          <span className="auth-kicker">A place to begin again</span>
          <h2>Make room<br />for what’s next.</h2>
          <p>Find a home, meet trusted local brokers and take your next step with confidence.</p>
        </div>
        <span className="auth-aside-foot">Flatora <span>·</span> Find your feeling of home</span>
      </aside>
      <section className="auth-panel">
        <div className="auth-form-wrap">
          <span className="auth-role-chip">{mode === "login" ? loginLabel : mode === "broker" ? "Broker account" : "Tenant account"}</span>
          <h1>{heading}</h1>
          <p className="auth-intro">
            {mode === "login"
              ? "Sign in to pick up right where you left off."
              : mode === "broker"
                ? "Create your account and start connecting with renters."
                : "Create your account and find a place that feels like you."}
          </p>
          <form onSubmit={submit} className="auth-form">
            {mode !== "login" && (
              <>
                <Field name="name" label="Full name" placeholder="Your name" autoComplete="name" required />
                <Field name="phone" label="Phone number" placeholder="e.g. +92 300 1234567" type="tel" autoComplete="tel" required />
              </>
            )}
            <Field name="email" label="Email address" type="email" placeholder="you@example.com" autoComplete="email" required />
            <Field name="password" label="Password" type="password" placeholder="At least 6 characters" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={6} />
            {mode === "broker" && (
              <div className="broker-fields">
                <div className="auth-subheading"><span>YOUR BROKER PROFILE</span><span>OPTIONAL DETAILS</span></div>
                <Field name="agency" label="Agency name (optional)" placeholder="Your agency" />
                <Field name="addr" label="Business address" placeholder="City, area or office address" required />
                <Field name="areas" label="Operating areas" placeholder="e.g. DHA, Gulshan, Clifton" required />
                <Field name="years" label="Years of experience" type="number" min="0" placeholder="0" />
                <Field name="bio" label="Short introduction" placeholder="A little about your property experience" />
                <p className="auth-hint">After registering, upload your ID in Profile. An admin verifies it before you can list properties.</p>
              </div>
            )}
            {mode === "login" && (
              <div className="auth-options">
                <span>Good to see you again</span>
                <Link to="/forgot-password">Forgot password?</Link>
              </div>
            )}
            <button className="auth-submit">{mode === "login" ? "Sign in to Flatora" : "Create my account"} <span aria-hidden="true">→</span></button>
          </form>
          <p className="auth-switch">
            {mode === "login" ? (
              <>New to Flatora? <Link to="/signup">Create a tenant account</Link> or <Link to="/signup/broker">join as a broker</Link>.</>
            ) : (
              <>Already have an account? <Link to="/login">Sign in</Link></>
            )}
          </p>
          {mode === "login" && loginRole === "admin" && (
            <p className="admin-note">Admin accounts are created by the platform team. Sign in with your approved admin credentials.</p>
          )}
        </div>
      </section>
    </div>
  );
}
