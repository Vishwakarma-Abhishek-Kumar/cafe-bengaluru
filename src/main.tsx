import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles/index.css'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Production HTML is pre-rendered at build time, so hydrate it. The dev server serves an empty root.
if (container.firstElementChild) hydrateRoot(container, app)
else createRoot(container).render(app)
