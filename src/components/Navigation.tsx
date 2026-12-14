import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navigation = () => {
  const [isSolid, setIsSolid] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      // On Work index and case studies the nav stays transparent until the sequence ends
      const isWork = location.pathname === '/work' || location.pathname.startsWith('/work/')
      if (isWork) {
        setIsSolid(window.scrollY > window.innerHeight * 0.85)
      } else {
        // Light pages: nav is solid from the top, otherwise white text
        // sits invisible on a white hero until the visitor scrolls.
        setIsSolid(true)
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const links = [
    { path: '/work', label: 'Work' },
    { path: '/method', label: 'Method' },
    { path: '/about', label: 'Studio' },
    { path: '/notes', label: 'Notes' },
  ]

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/')

  const textColor = isSolid ? 'text-stet-black' : 'text-white'
  const btnBg = isSolid ? 'bg-stet-black text-white' : 'bg-white text-stet-black'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          isSolid ? 'bg-white/95 backdrop-blur-sm shadow-[0_1px_0_rgba(0,0,0,0.08)]' : 'bg-transparent'
        }`}
      >
        <nav className="grid-container">
          <div className="flex items-center justify-between py-5">
            <Link to="/" className={`font-primary font-medium text-xl tracking-wide ${textColor}`}>
              STET
            </Link>

            <div className="hidden md:flex items-center gap-10">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-nav-link ${textColor} ${isActive(link.path) ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                className={`text-button px-5 py-2 transition-colors ${btnBg}`}
              >
                Brand Audit
              </Link>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open menu"
              type="button"
            >
              <span className={`block w-6 h-px mb-1.5 ${isSolid ? 'bg-stet-black' : 'bg-white'}`} />
              <span className={`block w-6 h-px ${isSolid ? 'bg-stet-black' : 'bg-white'}`} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[100] bg-stet-black transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <button
          className="absolute top-6 right-6 text-white text-3xl"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-label="Close menu"
          type="button"
        >
          ×
        </button>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="font-primary italic text-white text-4xl"
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact" className="text-button bg-white text-stet-black px-6 py-3 mt-4">
            Brand Audit
          </Link>
        </div>
      </div>
    </>
  )
}

export default Navigation
