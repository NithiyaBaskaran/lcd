import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { theme, formatPrice } from '../lib/theme'

export default function CartDrawer({ open, onClose }) {
  const { cart, removeFromCart, updateQty, cartCount, cartSubtotal, delivery, cartTotal } = useCart()
  const navigate = useNavigate()

  if (!open) return null

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 200 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)' }} />
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0,
        width: 380, background: theme.white,
        boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
        display: 'flex', flexDirection: 'column',
      }}>
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontWeight: 900, fontSize: 20 }}>Your Cart ({cartCount})</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 22, cursor: 'pointer', color: theme.gray }}>✕</button>
        </div>

        {cart.length === 0 ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: theme.gray, gap: 12 }}>
            <div style={{ fontSize: 48 }}>🛒</div>
            <div style={{ fontWeight: 600 }}>Your cart is empty</div>
            <button onClick={() => { onClose(); navigate('/shop') }} style={{
              background: theme.accent, color: '#fff', border: 'none',
              borderRadius: 16, padding: '10px 20px', fontWeight: 700, cursor: 'pointer',
            }}>Browse Kits</button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 16, marginBottom: 20, paddingBottom: 20, borderBottom: '1px solid #f0f0f0' }}>
                  <div style={{ background: theme.lightGray, borderRadius: 12, width: 60, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0 }}>
                    {item.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 2 }}>{item.name}</div>
                    <div style={{ color: theme.gray, fontSize: 12, marginBottom: 8 }}>{item.category}</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <button onClick={() => updateQty(item.id, -1)} style={{ width: 26, height: 26, borderRadius: '50%', border: '1.5px solid #ddd', background: 'none', cursor: 'pointer', fontWeight: 700 }}>−</button>
                        <span style={{ fontWeight: 700, minWidth: 16, textAlign: 'center' }}>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} style={{ width: 26, height: 26, borderRadius: '50%', border: '1.5px solid #ddd', background: 'none', cursor: 'pointer', fontWeight: 700 }}>+</button>
                      </div>
                      <span style={{ fontWeight: 800 }}>{formatPrice(item.price * item.qty)}</span>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: theme.gray, cursor: 'pointer', fontSize: 16, alignSelf: 'flex-start', padding: 0 }}>✕</button>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{ padding: '20px 24px', borderTop: '1px solid #eee' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ color: theme.gray }}>Subtotal</span>
                <span style={{ fontWeight: 700 }}>{formatPrice(cartSubtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                <span style={{ color: theme.gray }}>Delivery</span>
                <span style={{ fontWeight: 700, color: delivery === 0 ? theme.green : theme.charcoal }}>
                  {delivery === 0 ? 'FREE 🎉' : formatPrice(delivery)}
                </span>
              </div>
              {delivery > 0 && (
                <div style={{ background: '#FFF8E7', borderRadius: 10, padding: '8px 12px', fontSize: 12, color: '#7A6000', marginBottom: 14 }}>
                  Add {formatPrice(49900 - cartSubtotal)} more for free delivery!
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 18, marginBottom: 20 }}>
                <span>Total</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <button onClick={() => { onClose(); navigate('/checkout') }} style={{
                width: '100%', background: theme.accent, color: '#fff',
                border: 'none', borderRadius: 16, padding: 14,
                fontWeight: 800, fontSize: 16, cursor: 'pointer',
              }}>
                Checkout →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
