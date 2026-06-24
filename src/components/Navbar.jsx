import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { theme } from '../lib/theme'
import { useState } from 'react'

export default function Navbar({ onCartOpen }) {
  const { cartCount } = useCart()
  const { pathname } = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)

  const links = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <nav style={{
      background: theme.white, height: 64, padding: '0 24px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 100,
      boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
    }}>
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div style={{ fontSize: 20, fontWeight: 900, color: theme.accent, letterSpacing: -0.5 }}>🎨 PaintCraft</div>
        <div style={{ fontSize: 10, color: theme.gray, fontWeight: 700, letterSpacing: 3, marginTop: -2 }}>PLASTER PAINTING KITS</div>
      </Link>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }} className="desktop-links">
        {links.map(({ to, label }) => (
          <Link key={to} to={to} style={{
            textDecoration: 'none', fontSize: 15, fontWeight: 600,
            color: pathname === to ? theme.accent : theme.charcoal,
            borderBottom: `2px solid ${pathname === to ? theme.accent : 'transparent'}`,
            paddingBottom: 2, transition: 'color .15s',
          }}>{label}</Link>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <button onClick={onCartOpen} style={{
          background: theme.accent, color: '#fff', border: 'none',
          borderRadius: 20, padding: '8px 18px', fontWeight: 700,
          fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
        }}>
          🛒 Cart
          {cartCount > 0 && (
            <span style={{
              background: theme.sun, color: theme.charcoal, borderRadius: '50%',
              width: 20, height: 20, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: 12, fontWeight: 800,
            }}>{cartCount}</span>
          )}
        </button>
      </div>
    </nav>
  )
}
