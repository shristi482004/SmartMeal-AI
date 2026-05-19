// src/pages/Auth/AuthPage.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ArrowRight, Zap, AlertCircle } from 'lucide-react';

const AuthPage = ({ mode }) => {
  const isLogin = mode === 'login';
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password } = form;
    if (!email || !password || (!isLogin && !name)) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(name, email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 60px)', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem',
    }}>
      <div style={{
        background: '#fff', borderRadius: 20, border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-lg)', padding: '2.25rem', width: '100%', maxWidth: 400,
      }}>
        <div style={{ marginBottom: '1.75rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 5 }}>
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
            {isLogin ? 'Log in to access your meal plans.' : 'Start building smarter eating habits today.'}
          </p>
        </div>

        {error && (
          <div style={{
            background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 9,
            padding: '0.65rem 1rem', marginBottom: '1rem',
            display: 'flex', gap: 7, alignItems: 'center', color: '#991B1B', fontSize: '0.8rem',
          }}>
            <AlertCircle size={14} /> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          {!isLogin && (
            <div>
              <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Full Name</label>
              <input
                className="inp"
                placeholder="Priya Sharma"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                style={{ background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 9, padding: '0.7rem 1rem', fontSize: '0.88rem', color: 'var(--dark)', width: '100%', fontFamily: 'Poppins, sans-serif' }}
              />
            </div>
          )}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              style={{ background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 9, padding: '0.7rem 1rem', fontSize: '0.88rem', color: 'var(--dark)', width: '100%', fontFamily: 'Poppins, sans-serif' }}
            />
          </div>
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              style={{ background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 9, padding: '0.7rem 1rem', fontSize: '0.88rem', color: 'var(--dark)', width: '100%', fontFamily: 'Poppins, sans-serif' }}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
              padding: '0.85rem', borderRadius: 10, border: 'none',
              background: 'var(--orange)', color: '#fff', fontSize: '0.88rem', fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1,
              fontFamily: 'Poppins, sans-serif', boxShadow: '0 3px 14px rgba(232,98,42,.28)',
              marginTop: '0.25rem', transition: 'all .18s',
            }}
          >
            {loading ? 'Processing...' : isLogin ? (
              <><ArrowRight size={15} /> Log in</>
            ) : (
              <><Zap size={15} /> Create Account</>
            )}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--muted)', marginTop: '1.25rem' }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <Link
            to={isLogin ? '/signup' : '/login'}
            style={{ color: 'var(--orange)', fontWeight: 700, textDecoration: 'none' }}
          >
            {isLogin ? 'Sign up' : 'Log in'}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;
