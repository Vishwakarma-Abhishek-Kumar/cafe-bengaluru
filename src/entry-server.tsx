import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

export { site } from './config/site'

/** Called by scripts/prerender.mjs at build time. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
