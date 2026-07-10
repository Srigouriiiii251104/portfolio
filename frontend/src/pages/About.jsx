function About() {
  return (
    <>
      <div className="about-section" id="about">
        <h1>About Me</h1>
        <p className="intro-text">
          MCA Student and full-stack developer focused on modern web applications,
          AI-driven systems, and scalable backend architecture.
        </p>

        <h2 id="skills">Skills</h2>
        <ul className="skills-list">
          <li>Java</li>
          <li>React</li>
          <li>Node.js</li>
          <li>Express</li>
          <li>MongoDB</li>
          <li>MySQL</li>
          <li>AWS</li>
          <li>Docker</li>
          <li>OpenAI API</li>
        </ul>

        <h2 id="experience">Experience</h2>
        <div className="experience-block">
          <p>
            Built full-stack applications, backend APIs, and AI-assisted solutions that
            improved reliability and user experience across web and cloud platforms.
          </p>
          <p>
            Collaborated with teams on MERN stack products, automation tools, and
            performance-driven software engineering practices.
          </p>
        </div>

        <h2 id="education">Education</h2>

        <div className="education-block">
          <p><b>Master of Computer Applications (2025-2027)</b></p>
          <p>BMS Institute of Technology and Management</p>
        </div>

        <div className="education-block">
          <p><b>Bachelor of Computer Applications (2022-2025)</b></p>
          <p>BMS Institute of Technology and Management</p>
        </div>
      </div>
    </>
  );
}

export default About;