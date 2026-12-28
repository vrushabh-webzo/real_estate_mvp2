import { useRef } from 'react'
import { Outlet, Route, Routes } from 'react-router-dom'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import Home from './pages/Home'
import Properties from './pages/Properties'
import Property from './pages/Property'
import Services from './pages/Services'
import Agents from './pages/Agents'
import Agent from './pages/Agent'
import About from './pages/About'
import Journal from './pages/Journal'
import Article from './pages/Article'
import Contact from './pages/Contact'
import Join from './pages/Join'
import Saved from './pages/Saved'
import NotFound from './pages/NotFound'
import { useScrollPlace } from './lib/useScrollPlace'

function Layout() {
  const main = useRef(null)
  useScrollPlace(main)
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3">Skip to content</a>
      <Header />
      <main id="main" ref={main} tabIndex={-1} className="outline-none"><Outlet /></main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="properties" element={<Properties />} />
        <Route path="properties/:id" element={<Property />} />
        <Route path="services" element={<Services />} />
        <Route path="agents" element={<Agents />} />
        <Route path="agents/:id" element={<Agent />} />
        <Route path="about" element={<About />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:id" element={<Article />} />
        <Route path="contact" element={<Contact />} />
        <Route path="join" element={<Join />} />
        <Route path="saved" element={<Saved />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
