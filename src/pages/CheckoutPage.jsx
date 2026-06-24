import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { theme, formatPrice } from '../lib/theme'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

const STEPS = ['Delivery', 'Payment', 'Confirm']

const initForm = { name: '', email: '', phone: '', address: '', city: '', pincode: '', payment: 'upi', coupon: '' }

export default function CheckoutPage() {
  const { cart, cartSubtotal, delivery, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [form, setForm] = useState(initForm)
  const [placing, setPlacing] = useState(false)

  const upd = (key, val) => setForm(f => ({ ...f, [key]: val }))

  if (cart.length === 0 && step < 2) return (
    <div style={{ textAlign: 'center', padding: 80 }}>
      <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
      <h2 style={{ fontWeight: 900 }}>Your cart is empty</h2>
      <Link to="/shop" style={{ color: theme.accent, fontWeight: 700 }}>Browse kits →</Link>
    </div>
  )

  const placeOrder = async () => {
    setPlacing(true)
    const { error } = await supabase.from('orders').insert({
      name: form.name, email: form.email, phone: form.phone,
      address: form.address, city: form.city, pincode: form.pincode,
      payment_method: form.payment,
      items: cart.map(i => ({ id: i.id, name: i.name, qty: i.qty, price: i.price })),
      subtotal: cartSubtotal, delivery, total: cartTotal,
    })
    setPlacing(false)
    if (error) { toast.error('Order failed — please try again'); return }
    clearCart()
    navigate('/order-success')
  }

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '48px 24px' }}>
      <Link to="/shop" style={{ color: theme.gray, fontSize: 14, textDecoration: 'none', display: 'inline-block', marginBottom: 24 }}>← Back to shop</Link>
      <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 32 }}>Checkout</h1>

      {/* Stepper */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 40 }}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 30, height: 30, borderRadius: '50%',
              background: step > i ? theme.green : step === i ? theme.accent : '#ddd',
              color: step >= i ? '#fff' : theme.charcoal,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 13, flexShrink: 0,
            }}>{step > i ? '✓' : i + 1}</div>
            <span style={{ fontSize: 14, fontWeight: 600, color: step === i ? theme.charcoal : theme.gray }}>{s}</span>
            {i < STEPS.length - 1 && <div style={{ width: 32, height: 2, background: step > i ? theme.green : '#ddd', borderRadius: 2 }} />}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 32, alignItems: 'start' }}>
        {/* Left form */}
        <div>
          {step === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ margin: '0 0 16px', fontWeight: 800, fontSize: 20 }}>Delivery Details</h2>
              {[['Full name', 'name', 'text'], ['Email address', 'email', 'email'], ['Phone number', 'phone', 'tel'], ['Street address', 'address', 'text'], ['City', 'city', 'text'], ['Pincode', 'pincode', 'text']].map(([label, key, type]) => (
                <div key={key}>
                  <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}>{label}</label>
                  <input type={type} value={form[key]} onChange={e => upd(key, e.target.value)} required
                    style={{ width: '100%', padding: '11px 16px', borderRadius: 14, border: '1.5px solid #ddd', fontSize: 15, fontFamily: 'inherit', boxSizing: 'border-box' }} />
                </div>
              ))}
              <button onClick={() => { if (!form.name || !form.email || !form.phone) { toast.error('Please fill all fields'); return }; setStep(1) }}
                style={{ background: theme.accent, color: '#fff', border: 'none', borderRadius: 16, padding: 14, fontWeight: 800, fontSize: 16, cursor: 'pointer', marginTop: 8 }}>
                Continue to Payment →
              </button>
            </div>
          )}

          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 style={{ margin: '0 0 16px', fontWeight: 800, fontSize: 20 }}>Payment Method</h2>
              {[['upi', 'UPI / PhonePe / GPay', '💳'], ['cod', 'Cash on Delivery', '💵'], ['card', 'Debit / Credit Card', '🏦']].map(([val, label, icon]) => (
                <label key={val} style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  background: form.payment === val ? '#FFF1EC' : theme.lightGray,
                  border: `2px solid ${form.payment === val ? theme.accent : 'transparent'}`,
                  borderRadius: 14, padding: '16px 20px', cursor: 'pointer',
                }}>
                  <input type="radio" value={val} checked={form.payment === val} onChange={e => upd('payment', e.target.value)} style={{ accentColor: theme.accent }} />
                  <span style={{ fontSize: 24 }}>{icon}</span>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{label}</span>
                </label>
              ))}

              <div>
                <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 5 }}>Coupon code (optional)</label>
                <div style={{ display: 'flex', gap: 10 }}>
                  <input value={form.coupon} onChange={e => upd('coupon', e.target.value)} placeholder="e.g. FIRSTPAINT"
                    style={{ flex: 1, padding: '11px 16px', borderRadius: 14, border: '1.5px solid #ddd', fontSize: 14, fontFamily: 'inherit' }} />
                  <button onClick={() => toast('Coupon feature coming soon 🎨')} style={{ background: theme.lightGray, border: 'none', borderRadius: 14, padding: '0 18px', fontWeight: 700, cursor: 'pointer' }}>Apply</button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button onClick={() => setStep(0)} style={{ flex: 1, background: theme.lightGray, border: 'none', borderRadius: 16, padding: 13, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
                <button onClick={() => setStep(2)} style={{ flex: 2, background: theme.accent, color: '#fff', border: 'none', borderRadius: 16, padding: 13, fontWeight: 800, fontSize: 15, cursor: 'pointer' }}>Review Order →</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{ margin: '0 0 16px', fontWeight: 800, fontSize: 20 }}>Confirm Your Order</h2>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 24 }}>{item.emoji}</span>
                    <span style={{ fontWeight: 600 }}>{item.name} × {item.qty}</span>
                  </span>
                  <span style={{ fontWeight: 700 }}>{formatPrice(item.price * item.qty)}</span>
                </div>
              ))}

              <div style={{ background: theme.lightGray, borderRadius: 14, padding: 16, fontSize: 14, margin: '20px 0', lineHeight: 1.8 }}>
                <div><b>Deliver to:</b> {form.name}</div>
                <div>{form.address}, {form.city} — {form.pincode}</div>
                <div><b>Phone:</b> {form.phone}</div>
                <div><b>Payment:</b> {form.payment.toUpperCase()}</div>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button onClick={() => setStep(1)} style={{ flex: 1, background: theme.lightGray, border: 'none', borderRadius: 16, padding: 13, fontWeight: 700, cursor: 'pointer' }}>← Back</button>
                <button onClick={placeOrder} disabled={placing} style={{
                  flex: 2, background: theme.green, color: '#fff',
                  border: 'none', borderRadius: 16, padding: 14,
                  fontWeight: 800, fontSize: 16, cursor: placing ? 'not-allowed' : 'pointer',
                  opacity: placing ? 0.7 : 1,
                }}>
                  {placing ? 'Placing Order…' : 'Place Order 🎉'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div style={{ background: theme.white, borderRadius: 20, padding: 24, boxShadow: '0 2px 16px rgba(0,0,0,0.07)', position: 'sticky', top: 80 }}>
          <h3 style={{ margin: '0 0 16px', fontWeight: 800 }}>Order Summary</h3>
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
              <span style={{ color: theme.gray }}>{item.emoji} {item.name} ×{item.qty}</span>
              <span style={{ fontWeight: 600 }}>{formatPrice(item.price * item.qty)}</span>
            </div>
          ))}
          <div style={{ borderTop: '1px solid #eee', marginTop: 14, paddingTop: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 14 }}>
              <span style={{ color: theme.gray }}>Subtotal</span>
              <span>{formatPrice(cartSubtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, fontSize: 14 }}>
              <span style={{ color: theme.gray }}>Delivery</span>
              <span style={{ color: delivery === 0 ? theme.green : theme.charcoal, fontWeight: 700 }}>
                {delivery === 0 ? 'FREE' : formatPrice(delivery)}
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: 18 }}>
              <span>Total</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
