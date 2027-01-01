import { createRoot } from 'react-dom/client'
import App from './App'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/manrope'
import '@fontsource-variable/jetbrains-mono'
import './styles/variables.css'
import './styles/globals.css'
import './styles/components.css'
createRoot(document.getElementById('root')!).render(<App />)
