import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '.\/index.css'
import AktywnaLekcja from './Dodawanie_zdjec_w_React.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AktywnaLekcja />
  </StrictMode>,
)
