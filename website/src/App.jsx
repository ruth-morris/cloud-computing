
import './App.css'

function App() {
  return (
    <div className="app">
      <header>
        <h2>CloudDeploy</h2>
        <span>Cloud Deployment Project</span>
      </header>

      <main>
        <p className="tag">CLOUD COMPUTING PROJECT</p>

        <h1>One Application.<br />
          Two Deployment Environments.</h1>

        <p className="description">
          A demonstration of public and private cloud deployment
          using React, Docker and Jenkins CI/CD.
        </p>

        <section className="cards">
          <div className="card">
            <h2>Public Cloud</h2>
            <p>Google Cloud Platform</p>
            <span>Deployment: Pending</span>
          </div>

          <div className="card">
            <h2>Private Cloud</h2>
            <p>VirtualBox Linux Server</p>
            <span>Deployment: Pending</span>
          </div>
        </section>

        <h3>Technologies Used</h3>
        <p className="tech">
          React · Docker · Jenkins · Linux · Google Cloud
        </p>
      </main>

      <footer>
        CloudDeploy | Academic Project 2026
      </footer>
    </div>
  )
}

export default App
