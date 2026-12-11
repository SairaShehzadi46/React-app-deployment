import { useState } from 'react'
import { Cloud, Github, Rocket, ShieldCheck, GitBranch, CheckCircle2, ArrowUpRight } from 'lucide-react'

const steps = [
  { icon: Github, title: 'Push to GitHub', text: 'Keep your React source code in a GitHub repository.' },
  { icon: GitBranch, title: 'Connect Azure', text: 'Link the repository to an Azure Static Web App.' },
  { icon: Rocket, title: 'Deploy automatically', text: 'Every push to your production branch starts a CI/CD deployment.' },
]

export default function App() {
  const [count, setCount] = useState(0)
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#"><span className="brand-icon"><Cloud size={20}/></span> CloudLaunch</a>
        <span className="nav-tag">REACT + AZURE</span>
      </nav>

      <section className="hero wrap">
        <div className="eyebrow"><span className="pulse"/> YOUR FIRST CLOUD DEPLOYMENT</div>
        <h1>Build once.<br/><span>My First React Deployment!</span></h1>
        <p className="intro">A React application ready for GitHub and Azure Static Web Apps. Connect your repository and let the CI/CD pipeline handle future deployments.</p>
        <div className="actions">
          <a className="primary" href="https://learn.microsoft.com/azure/static-web-apps/" target="_blank" rel="noreferrer">Explore Azure Static Web Apps <ArrowUpRight size={17}/></a>
          <a className="secondary" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
        </div>
        <div className="status-card">
          <div className="status-top"><span><span className="green-dot"/> APP STATUS</span><span className="status-label">RUNNING LOCALLY</span></div>
          <div className="status-main"><div><small>DEPLOYMENT TARGET</small><strong>Azure Static Web Apps</strong></div><Cloud size={34}/></div>
          <div className="status-bottom"><span><ShieldCheck size={15}/> HTTPS enabled by Azure</span><span>React + Vite</span></div>
        </div>
      </section>

      <section className="steps-section">
        <div className="wrap">
          <div className="section-kicker">THE WORKFLOW</div>
          <h2>From your laptop to the cloud.</h2>
          <div className="steps">
            {steps.map((step, i) => {
              const Icon = step.icon
              return <article className="step" key={step.title}><div className="step-number">0{i+1}</div><div className="step-icon"><Icon size={21}/></div><h3>{step.title}</h3><p>{step.text}</p></article>
            })}
          </div>
        </div>
      </section>

      <section className="counter wrap">
        <div><div className="section-kicker">TEST YOUR REACT APP</div><h2>Interactive component</h2><p>Click the button to confirm React state is working.</p></div>
        <div className="counter-box"><span className="count">{count}</span><button onClick={() => setCount(v => v + 1)}>Click me · {count === 0 ? 'Start' : 'Add one'}</button><small>Button clicks: {count}</small></div>
      </section>
      <footer className="wrap"><span>CloudLaunch · React starter project</span><span>Ready for GitHub Actions + Azure</span></footer>
    </main>
  )
}
