import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMarketplace } from "./features/marketplaceSlice.js";
import { listenForChanges } from "./services/socket.js";

const TABS = {
  tenant: [["/", "Home"], ["/search", "Search"], ["/bookings", "Bookings"], ["/profile", "Profile"]],
  broker: [["/broker/dashboard", "Dashboard"], ["/broker/properties", "Properties"], ["/broker/requests", "Requests"], ["/profile", "Profile"]],
  admin: [["/admin/brokers", "Brokers"], ["/profile", "Profile"]],
};

export default function Layout() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const toast = useSelector((s) => s.ui.toast);
  const location = useLocation();
  const isWelcome = !user && ["/", "/welcome"].includes(location.pathname);

  useEffect(() => {
    if (!user) return;
    dispatch(fetchMarketplace());
    return listenForChanges(() => dispatch(fetchMarketplace()));
  }, [user?._id, dispatch]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="app-shell">
      <header className={isWelcome ? "site-header site-header-welcome" : "site-header"}>
        <Link className="brand" to="/"><span className="brand-mark">f</span><span>flatora<span className="brand-period">.</span></span></Link>
        {user ? (
          <nav className="site-nav" aria-label="Main navigation">
            {TABS[user.role].map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
          </nav>
        ) : (
          <nav className="site-nav public-nav" aria-label="Account navigation">
            <a href={location.pathname === "/" || location.pathname === "/welcome" ? "#choose-your-path" : "/#choose-your-path"}>Explore</a>
            <Link to="/login">Log in</Link>
            <Link className="nav-cta" to="/signup">Get started <span aria-hidden="true">↗</span></Link>
          </nav>
        )}
      </header>
      <main className={isWelcome ? "app-main welcome-main" : "app-main"}><Outlet /></main>
      <footer className="app-footer">
        <div className="footer-inner">
          <Link className="brand footer-brand" to="/"><span className="brand-mark">f</span><span>flatora<span className="brand-period">.</span></span></Link>
          <p>Find your feeling of home.</p>
          <span className="footer-copy">© {new Date().getFullYear()} Flatora. Made for finding a place to belong.</span>
        </div>
      </footer>
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}
