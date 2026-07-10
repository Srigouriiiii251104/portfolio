function Home() {
  return (
    <div className="container" id="home">
      <section className="hero">
        <div className="hero-headline">
          <span className="eyebrow">Hello, I'm Srigouri</span>

          <div>
            <h1>Srigouri R Nadig</h1>
            <h2>Software Engineer & Bharatanatyam Dancer</h2>
          </div>

          <a className="cta-button" href="/Srigouri_R_Nadig_Resume.html" target="_blank" rel="noreferrer">
            View Resume
          </a>
        </div>

        <p className="intro-text">
          MCA Student | MERN Stack Developer | AI Full-Stack Developer | React Developer
        </p>

        <p>
          I build clean and reliable software with a focus on backend development,
          APIs, and scalable solutions. I enjoy solving real-world problems through
          technology while expressing creativity and discipline through
          Bharatanatyam.
        </p>
      </section>

      <section className="home-highlights">
        <div className="card">
          <h3>Backend Excellence</h3>
          <p>
            Creating maintainable applications, APIs, and services with best
            practices in mind.
          </p>
        </div>

        <div className="card">
          <h3>Cultural Storytelling</h3>
          <p>
            Performing Bharatanatyam with grace, rhythm, and expressive narrative
            to connect with audiences.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;