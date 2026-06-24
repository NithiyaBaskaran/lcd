import { useState } from 'react'
import { theme } from '../lib/theme'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    // In production: send to your email via Supabase Edge Function or Resend.com
    // For now: simulate
    await new Promise(r => setTimeout(r, 800))
    toast.success("Message sent! We'll reply within 24 hours 🎨")
    setForm({ name: '', email: '', message: '' })
    setSending(false)
  }

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '64px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
      {/* Left */}
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 4, color: theme.accent, textTransform: 'uppercase', marginBottom: 10 }}>Get in touch</div>
        <h1 style={{ fontSize: 34, fontWeight: 900, margin: '0 0 16px' }}>We'd Love to<br />Hear From You</h1>
        <p style={{ color: theme.gray, lineHeight: 1.75, marginBottom: 36 }}>
          Questions, bulk orders, school/NGO partnerships, or just want to share your child's artwork — we're always here.
        </p>
        {[
          ['📧', 'Email', 'hello@paintcraft.in'],
          ['📞', 'Phone', '+91 98765 43210'],
          ['📍', 'Address', 'Chennai, Tamil Nadu, India'],
          ['⏰', 'Hours', 'Mon–Sat, 10am–6pm IST'],
        ].map(([icon, label, val]) => (
          <div key={label} style={{ display: 'flex', gap: 14, marginBottom: 20, alignItems: 'flex-start' }}>
            <div style={{ width: 42, height: 42, background: theme.lightGray, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{icon}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>{label}</div>
              <div style={{ color: theme.gray, fontSize: 14 }}>{val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Right form */}
      <div style={{ background: theme.white, borderRadius: 24, padding: 32, boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}>
        <h2 style={{ fontWeight: 800, fontSize: 20, margin: '0 0 24px' }}>Send a Message</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[['Your name', 'name', 'text'], ['Email address', 'email', 'email']].map(([label, key, type]) => (
            <div key={key}>
              <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>{label}</label>
              <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} required
                style={{ width: '100%', padding: '11px 16px', borderRadius: 14, border: '1.5px solid #ddd', fontSize: 14, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            </div>
          ))}
          <div>
            <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>Message</label>
            <textarea rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required
              style={{ width: '100%', padding: '11px 16px', borderRadius: 14, border: '1.5px solid #ddd', fontSize: 14, fontFamily: 'inherit', resize: 'vertical', boxSizing: 'border-box' }} />
          </div>
          <button type="submit" disabled={sending} style={{
            background: theme.accent, color: '#fff', border: 'none',
            borderRadius: 14, padding: '13px', fontWeight: 800, fontSize: 15,
            cursor: sending ? 'not-allowed' : 'pointer', opacity: sending ? 0.7 : 1,
          }}>
            {sending ? 'Sending…' : 'Send Message →'}
          </button>
        </form>
      </div>
    </div>
  )
}
