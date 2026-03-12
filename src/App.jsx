import './App.css'

const apps = [
  {
    icon: '🌦️',
    name: 'Weather App',
    description: 'Check real-time weather conditions and forecasts instantly.',
    url: 'https://weather-app-a20v.onrender.com',
  },
  {
    icon: '🤖',
    name: 'AI Prompt Generator',
    description: 'Generate powerful prompts for writing, coding, and creativity.',
    url: 'https://ai-prompt-generator-up51.onrender.com',
  },
  {
    icon: '🐾',
    name: 'Virtual Pet Bot',
    description: 'Play with and care for your virtual AI-powered companion.',
    url: 'https://virtual-pet-yjtr.onrender.com',
  },
]

function App() {
  return (
    <div className="bg">
      {/* animated grid lines */}
      <div className="grid-overlay" aria-hidden="true" />

      <main className="hub">
        <header className="hub-header">
          <div className="brand">
            <span className="brand-icon">⬡</span>
            <span className="brand-name">CloudMind</span>
          </div>

          <h1 className="title">
            CloudMind&nbsp;<span className="accent">Project</span>
          </h1>
          <p className="subtitle">Your unified portal to all live applications</p>

          <div className="divider" />

          <p className="section-label">— Choose a Project —</p>
        </header>

        <section className="card-grid" aria-label="Project links">
          {apps.map((app) => (
            <article className="card" key={app.name}>
              <div className="card-icon">{app.icon}</div>
              <h2>{app.name}</h2>
              <p>{app.description}</p>
              <a href={app.url} target="_blank" rel="noreferrer">
                Launch <span className="arrow">→</span>
              </a>
            </article>
          ))}
        </section>

        <footer className="hub-footer">
          <span>CloudMind Project</span>
          <span className="dot">·</span>
          <span>Powered by Render</span>
        </footer>
      </main>
    </div>
  )
}

export default App
