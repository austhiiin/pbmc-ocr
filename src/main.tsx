import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { UploadQueueProvider } from './context/UploadQueueContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UploadQueueProvider>
      <App />
    </UploadQueueProvider>
  </StrictMode>,
)
