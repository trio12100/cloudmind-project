import './App.css'

const apps = [
  {
    name: 'Weather App',
    description: 'Check current weather and forecasts quickly.',
    url: 'https://weather-app-a20v.onrender.com',
  },
  {
    name: 'AI Prompt Generator',
    description: 'Generate prompts for writing, coding, and creative tasks.',
    url: 'https://ai-prompt-generator-up51.onrender.com',
  },
  {
    name: 'Virtual Pet Bot',
    description: 'Play with and manage your virtual pet companion.',
    url: 'https://virtual-pet-yjtr.onrender.com',
  },
]

function App() {
  return (
    <main className="hub">
      <header className="hub-header">
        <p className="tag">Render App Hub</p>
        <h1>Choose a project</h1>
        <p className="subtitle">
          One place to access all your live applications.
        </p>
      </header>

      <section className="card-grid" aria-label="Project links">
        {apps.map((app) => (
          <article className="card" key={app.name}>
            <h2>{app.name}</h2>
            <p>{app.description}</p>
            <a href={app.url} target="_blank" rel="noreferrer">
              Open App
            </a>
          </article>
        ))}
      </section>
    </main>
  )
}

export default App
