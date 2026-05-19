// src/components/layout/Navbar.jsx
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Calendar, ChefHat, Users, LogOut, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navTabs = [
    { path: '/dashboard', label: 'Dashboard', icon: User },
    { path: '/planner', label: 'Meal Planner', icon: Calendar },
    { path: '/community', label: 'Community', icon: Users },
  ];

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 200,
      background: 'rgba(247,243,238,0.92)', backdropFilter: 'blur(18px)',
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{
        maxWidth: 1140, margin: '0 auto', padding: '0 1.5rem',
        height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link to="/" style={{ fontWeight: 800, fontSize: '1.15rem', textDecoration: 'none', color: 'var(--dark)', letterSpacing: '-0.02em' }}>
          Smart<span style={{ color: 'var(--orange)' }}>Meal</span>AI
        </Link>

        {/* Nav tabs — only when logged in */}
        {user && (
          <div style={{ display: 'flex', gap: 4 }}>
            {navTabs.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '0.4rem 0.85rem', borderRadius: 8, textDecoration: 'none',
                  fontSize: '0.8rem', fontWeight: 600,
                  background: pathname === path ? 'var(--orange-light)' : 'transparent',
                  color: pathname === path ? 'var(--orange)' : 'var(--muted)',
                  transition: 'all .18s',
                }}
              >
                <Icon size={14} /> {label}
              </Link>
            ))}
          </div>
        )}

        {/* Right side */}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          {user ? (
            <>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--mid)' }}>
                {user.name?.split(' ')[0]}
              </span>
              <button
                onClick={handleLogout}
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  padding: '0.5rem 0.9rem', borderRadius: 9, border: '1.5px solid var(--border-mid)',
                  background: 'transparent', color: 'var(--muted)', fontSize: '0.8rem',
                  fontWeight: 600, cursor: 'pointer', fontFamily: 'Poppins, sans-serif',
                  transition: 'all .18s',
                }}
              >
                <LogOut size={14} /> Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  padding: '0.5rem 1rem', borderRadius: 9, border: '1.5px solid var(--border-mid)',
                  background: 'transparent', color: 'var(--mid)', fontSize: '0.82rem',
                  fontWeight: 600, textDecoration: 'none', transition: 'all .18s',
                }}
              >
                Log in
              </Link>
              <Link
                to="/signup"
                style={{
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '0.6rem 1.25rem', borderRadius: 10,
                  background: 'var(--orange)', color: '#fff', fontSize: '0.82rem',
                  fontWeight: 600, textDecoration: 'none', boxShadow: '0 3px 14px rgba(232,98,42,.28)',
                  transition: 'all .18s',
                }}
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
