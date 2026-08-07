export default function Nav() {
  return (
    <nav>
      <div className="nav-logo">
        <a href="/">
          VORTEX<span className="logo-badge">®</span>
        </a>
      </div>
      <div className="nav-links">
        <a href="/works" className="nav-link">
          <span>Works</span>
          <span className="arrow">↗</span>
        </a>
        <a href="/about" className="nav-link">
          <span>About</span>
          <span className="arrow">↗</span>
        </a>
        <a href="/updates" className="nav-link">
          <span>Updates</span>
          <span className="arrow">↗</span>
        </a>
        <a href="/start-a-project" className="nav-link btn-link">
          <span>Start a Project</span>
          <span className="arrow">↗</span>
        </a>
      </div>
    </nav>
  );
}
