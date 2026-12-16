import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { CharactersPage } from './pages/CharactersPage'
import { EpisodesPage } from './pages/EpisodesPage'
import { GamePage } from './pages/GamePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ResultPage } from './pages/ResultPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="game" element={<GamePage />} />
        <Route path="result" element={<ResultPage />} />
        <Route path="characters" element={<CharactersPage />} />
        <Route path="episodes" element={<EpisodesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
