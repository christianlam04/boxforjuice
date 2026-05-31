function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="overlay"></div>

        <nav className="hero-nav">
          <div className="logo">BOXING FOR JUSTICE</div>

          <ul className="nav-links">
  <li><a href="/about">About Us</a></li>
  <li><a href="/tickets">Programs</a></li>
  <li><a href="/tickets">Pricing</a></li>
  <li><a href="/tickets">Testimonials</a></li>
  <li><a href="/tickets">Contact</a></li>
          </ul>

          <div className="socials">
            <span>IG</span>
            <span>YT</span>
            <span>FB</span>
          </div>
        </nav>

        <div className="hero-content">
          <p className="hero-subtitle">Empower youth through strength</p>
          <h1>
            BOXING
            <br />
            FOR
            <br />
            JUSTICE
          </h1>
          <button className="hero-button">GET INVOLVED</button>
        </div>
      </section>
    </div>
  );
}

export default Home;