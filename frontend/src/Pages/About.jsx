function About() {
  return (
    <div className="about-dark-page">
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <p className="about-small-text">Who we are</p>
          <h1>ABOUT US</h1>
          <p className="about-intro">
            Boxing for Justice is a 501(c)(3) nonprofit organization using
            trauma-informed boxing, mentorship, and education to empower youth
            and young adults through healing, discipline, and leadership.
          </p>
        </div>
      </section>

      <section className="about-content-section">
        <div className="about-content-text">
          <p className="section-label">Our Mission</p>
          <h2>Igniting resilience through movement and mentorship</h2>
          <p>
            Our mission is to ignite resilience in youth and young adults by
            creating a safe and supportive space where they can grow stronger
            mentally, emotionally, and physically.
          </p>
        </div>

        <div className="about-content-image">
          <img
            src="https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&q=80"
            alt="Boxing training"
          />
        </div>
      </section>

      <section className="about-content-section reverse-section">
        <div className="about-content-image">
          <img
            src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80"
            alt="Mentorship and training"
          />
        </div>

        <div className="about-content-text">
          <p className="section-label">Our Vision</p>
          <h2>Building tomorrow’s leaders</h2>
          <p>
            We aim to shape the leaders of tomorrow through the transformative
            power of trauma-informed boxing, mentorship, and education. We
            believe young people can turn hardship into purpose when they are
            supported by strong role models and a powerful community.
          </p>
        </div>
      </section>

      <section className="values-section">
        <p className="section-label">Our Values</p>
        <h2>What drives everything we do</h2>

        <div className="values-grid">
          <div className="value-card">
            <h3>Discipline</h3>
            <p>We teach consistency, focus, and self-control through training.</p>
          </div>

          <div className="value-card">
            <h3>Accountability</h3>
            <p>We encourage responsibility in and out of the gym.</p>
          </div>

          <div className="value-card">
            <h3>Resilience</h3>
            <p>We help youth push through adversity and keep moving forward.</p>
          </div>

          <div className="value-card">
            <h3>Leadership</h3>
            <p>We prepare young people to lead with confidence and purpose.</p>
          </div>

          <div className="value-card">
            <h3>Community</h3>
            <p>We build belonging, trust, and support through shared growth.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;