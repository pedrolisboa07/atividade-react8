import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useTheme } from '../hooks/useTheme'

function MainLayout() {
  const { theme } = useTheme()

  return (
    <div className={`min-h-screen flex flex-col ${
      theme === 'dark'
        ? 'bg-slate-950 text-white'
        : 'bg-gray-100 text-gray-900'
    }`}>
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto p-6">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default MainLayout