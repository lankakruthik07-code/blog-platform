import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <nav className="blog-navbar">
        <h2>NovaBlog</h2>
        <div>
          <Link to="/login">Login</Link>
          <Link className="nav-btn" to="/register">Get Started</Link>
        </div>
      </nav>

      <section className="hero-section">
        <span className="badge">Full Stack Blog Platform</span>
        <h1>Share Ideas. Write Stories. Build Community.</h1>
        <p>
          NovaBlog is a full-stack blogging application with user authentication,
          blog creation, comments, and secure API integration.
        </p>

        <div className="hero-buttons">
          <Link to="/register">
            <button>Start Writing</button>
          </Link>
          <Link to="/login">
            <button className="secondary-btn">Login</button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;