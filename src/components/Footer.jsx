import { Link } from 'react-router-dom'
import { theme } from '../lib/theme'

export default function Footer() {
  return (
    <footer style={{ background: theme.charcoal, color: '#aaa', padding: '48px 24px 24px', marginTop: 64 }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32 }}>
        <div>
          <div style={{ fontSize: 20, fontWeight: 900, color: '#fff', marginBottom: 8 }}>🎨 PaintCraft</div>
          <div style={{ fontSize: 13, lineHeight: 1.7, maxWidth: 220, color: '#888' }}>Making art kits kids actually finish — since 2022.</div>
          <div style={{ marginTop: 16, display: 'flex', gap: 12 }}>
            {['📘', '📸', '🐦'].map(icon => (
              <div key={icon} style={{ width: 34, height: 34, background: '#3a3a3a', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16 }}>{icon}</div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ color: '#fff', fontWeight: 800, marginBottom: 12 }}>Quick Links</div>
          {[['Home', '/'], ['Shop', '/shop'], ['About', '/about'], ['Contact', '/contact']].map(([label, to]) => (
            <div key={label} style={{ marginBottom: 8 }}>
              <Link to={to} style={{ fontSize: 13, color: '#888', textDecoration: 'none' }}>{label}</Link>
            </div>
          ))}
        </div>

        <div>
          <div style={{ color: '#fff', fontWeight: 800, marginBottom: 12 }}>Help</div>
          {['FAQ', 'Returns & Refunds', 'Bulk Orders', 'Track Your Order'].map(label => (
            <div key={label} style={{ fontSize: 13, color: '#888', marginBottom: 8, cursor: 'pointer' }}>{label}</div>
          ))}
        </div>

        <div>
          <div style={{ color: '#fff', fontWeight: 800, marginBottom: 12 }}>Contact</div>
          <div style={{ fontSize: 13, color: '#888', lineHeight: 2.2 }}>
            hello@paintcraft.in<br />
            +91 98765 43210<br />
            Chennai, Tamil Nadu<br />
            India
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: '32px auto 0', paddingTop: 24, borderTop: '1px solid #3a3a3a', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ fontSize: 12, color: '#555' }}>© 2024 PaintCraft. All rights reserved.</div>
        <div style={{ fontSize: 12, color: '#555', display: 'flex', gap: 20 }}>
          <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
          <span style={{ cursor: 'pointer' }}>Terms of Service</span>
        </div>
      </div>
    </footer>
  )
}
