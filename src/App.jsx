import { useState } from 'react'
import { NavContext } from './NavContext'
import { TopBar, Header, Footer } from './components/Layout'
import HomePage from './pages/HomePage'
import PlatformsPage from './pages/PlatformsPage'
import PlatformDetailPage from './pages/PlatformDetailPage'
import TeamPage from './pages/TeamPage'
import NewsPage from './pages/NewsPage'
import ContactPage from './pages/ContactPage'

export default function App() {
  const [page, setPage] = useState('home')

  const navigateTo = (p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const renderPage = () => {
    if (page === 'home') return <HomePage />
    if (page === 'platforms') return <PlatformsPage />
    if (page === 'team') return <TeamPage />
    if (page === 'news') return <NewsPage />
    if (page === 'contact') return <ContactPage />
    if (page.startsWith('platform-')) {
      const id = page.replace('platform-', '')
      return <PlatformDetailPage platformId={id} />
    }
    return <HomePage />
  }

  return (
    <NavContext.Provider value={navigateTo}>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <style>{`
          @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
          *{box-sizing:border-box;margin:0;padding:0}
          body{margin:0;font-family:'Source Sans 3',sans-serif;-webkit-font-smoothing:antialiased}
          html{scroll-behavior:smooth}
          a{text-decoration:none;color:inherit}
          button:focus-visible,a:focus-visible{outline:2px solid #FFB81C;outline-offset:2px}
          @media(max-width:900px){
            .heroVis{display:none!important}
            .dNav{display:none!important}
            .mobBtn{display:block!important}
          }
        `}</style>
        <TopBar />
        <Header current={page} />
        <main style={{ flex: 1 }}>
          {renderPage()}
        </main>
        <Footer />
      </div>
    </NavContext.Provider>
  )
}
