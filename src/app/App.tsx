import { Route, Routes } from 'react-router-dom'

export function App() {
  return (
    <Routes>
      <Route path="*" element={<main className="app-shell"><p className="eyebrow">Неофициальная демо-концепция</p><h1>АВЕГА</h1><p>Основа интерактивного прототипа готовится.</p></main>} />
    </Routes>
  )
}
