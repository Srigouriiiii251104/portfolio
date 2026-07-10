function Projects() {
  return (
    <div className="container" id="projects">
      <h1>Projects</h1>
      <p className="portfolio-intro">
        Featured projects include AI-powered phishing & deepfake detection, a real-time multiplayer chess application,
        and scalable web tools built with modern JavaScript, React, Node.js, and cloud services.
      </p>

      <div className="card">
        <h3>Online Chess Game (MERN Stack)</h3>
        <p>
          Developed a real-time multiplayer chess application using the MERN
          stack. Implemented game logic, player authentication, and live moves
          using WebSockets. Designed a responsive interface for an engaging user
          experience while ensuring smooth communication between players.
        </p>
      </div>

      <div className="card">
        <h3>Phishing Website Detection</h3>
        <p>
          Built a machine learning model to identify phishing websites based on
          URL and webpage features. Performed data preprocessing, feature
          extraction, and model training to improve prediction accuracy.
        </p>
      </div>

      <div className="card">
        <h3>Deepfake Detection System</h3>
        <p>
          Developed a deep learning-based application to detect manipulated
          images and videos using computer vision techniques.
        </p>
      </div>
    </div>
  );
}

export default Projects;