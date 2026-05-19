// src/components/layout/Footer.jsx
import { Link } from 'react-router-dom'
import { Leaf } from 'lucide-react'

const Footer = () => (
  <footer style={{
    borderTop: '1px solid var(--border)',
    background: '#fff',
    padding: '2rem 1.5rem',
  }}>
    <div style={{
      maxWidth: 1140, margin: '0 auto',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Leaf size={14} color="var(--orange)" />
        </div>
        <span style={{ fontWeight: 800, fontSize: '1rem', letterSpacing: '-0.02em' }}>
          Smart<span style={{ color: 'var(--orange)' }}>Meal</span>AI
        </span>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        {[
          ['/', 'Home'],
          ['/community', 'Community'],
          ['/planner', 'Meal Planner'],
          ['/login', 'Log in'],
        ].map(([to, label]) => (
          <Link key={to} to={to} style={{ fontSize: '0.8rem', color: 'var(--muted)', textDecoration: 'none', fontWeight: 500 }}>
            {label}
          </Link>
        ))}
      </div>

      <p style={{ fontSize: '0.75rem', color: 'var(--faint)' }}>
        © {new Date().getFullYear()} SmartMealAI. All rights reserved.
      </p>
    </div>
  </footer>
)

export default Footer
