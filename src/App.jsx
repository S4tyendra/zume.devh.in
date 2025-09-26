import { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

import Index from './pages'
import Example from './pages/example.jsx'

export default function App() {
  return (
    <Suspense fallback={<div className="text-muted-foreground">Loading…</div>}>
      <Routes>
        <Route index element={<Index />} />
        <Route path="/example" element={<Example />} />
      </Routes>
    </Suspense>
  )
}
