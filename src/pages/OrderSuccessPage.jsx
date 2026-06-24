import { Link } from 'react-router-dom'
import { theme } from '../lib/theme'

export default function OrderSuccessPage() {
  return (
    <div style={{ textAlign: 'center', padding: '80px 24px', maxWidth: 520, margin: '0 auto' }}>
      <div style={{ fontSize: 80, marginBottom: 24, animation: 'pop .4s ease' }}>🎉</div>
      <h1 style={{ fontSize: 32, fontWeight: 900, margin: '0 0 12px' }}>Order Placed!</h1>
      <p style={{ color: theme.gray, fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
        Thank you! We've received your order and will send a confirmation to your email shortly. Your kit will be dispatched within 1–2 business days.
      </p>
      <div style={{ background: theme.lightGray, borderRadius: 16, padding: 20, marginBottom: 32, textAlign: 'left' }}>
        <div style={{ fontWeight: 800, marginBottom: 8 }}>What happens next?</div>
        {['📧 Confirmation email sent to you', '📦 Packed & dispatched within 2 days', '🚚 Delivered in 4–7 business days', '🎨 Paint, display, and repeat the joy!'].map(s => (
          <div key={s} style={{ fontSize: 14, color: theme.gray, marginBottom: 6 }}>{s}</div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="/shop" style={{ background: theme.accent, color: '#fff', borderRadius: 20, padding: '12px 28px', fontWeight: 700, textDecoration: 'none', fontSize: 15 }}>
          Shop More Kits
        </Link>
        <Link to="/" style={{ background: theme.lightGray, color: theme.charcoal, borderRadius: 20, padding: '12px 28px', fontWeight: 700, textDecoration: 'none', fontSize: 15 }}>
          Back to Home
        </Link>
      </div>
      <style>{`@keyframes pop{0%{transform:scale(.5);opacity:0}80%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}`}</style>
    </div>
  )
}
