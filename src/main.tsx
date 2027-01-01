import { createRoot } from 'react-dom/client'
import App from './App'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/manrope'
import '@fontsource-variable/jetbrains-mono'
import './styles/variables.css'
import './styles/components.css'
import './styles/globals.css'
// A visit or refresh starts at the top, even if the address still points at a section.
history.scrollRestoration = 'manual'
if (location.hash && !location.hash.startsWith('#/')) history.replaceState(null, '', location.pathname + location.search)
scrollTo(0, 0)

createRoot(document.getElementById('root')!).render(<App />)
