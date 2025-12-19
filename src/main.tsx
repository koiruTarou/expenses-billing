import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import InVoiceForm from './InvoiceForm.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <InVoiceForm />
  </StrictMode>,
)
