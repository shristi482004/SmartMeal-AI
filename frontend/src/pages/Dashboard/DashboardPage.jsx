// src/pages/Dashboard/DashboardPage.jsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Calendar, DollarSign, Flame, ShoppingCart, Shield, Bookmark, ChevronRight, Plus, Check, X } from 'lucide-react';
import { getMyPlans } from '../../services/mealService';

const INITIAL_GROCERIES = [
  { id: 1, name: 'Toor Dal (500g)', cat: 'Pulses', done: false },
  { id: 2, name: 'Basmati Rice (1kg)', cat: 'Grains', done: true },
  { id: 3, name: 'Paneer (200g)', cat: 'Dairy', done: false },
  { id: 4, name: 'Fresh Spinach', cat: 'Vegetables', done: false },
  { id: 5, name: 'Tomatoes (6 pcs)', cat: 'Vegetables', done: true },
  { id: 6, name: 'Onions (500g)', cat: 'Vegetables', done: false },
  { id: 7, name: 'Cumin Seeds', cat: 'Spices', done: true },
  { id: 8, name: 'Turmeric Powder', cat: 'Spices', done: false },
];

const StatCard = ({ icon: Icon, label, value, sub, iconBg = 'var(--orange-light)', iconCol = 'var(--orange)' }) => (
  <div style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', display: 'flex', alignItems: 'center', gap: 12, padding: '1.1rem 1.25rem' }}>
    <div style={{ width: 42, height: 42, borderRadius: 11, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Icon size={18} color={iconCol} />
    </div>
    <div>
      <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--dark)', lineHeight: 1.1 }}>{value}</div>
      <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 500, marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontSize: '0.68rem', color: 'var(--green)', fontWeight: 600, marginTop: 2 }}>{sub}</div>}
    </div>
  </div>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const [groceries, setGroceries] = useState(INITIAL_GROCERIES);
  const [savedPlans, setSavedPlans] = useState([]);

  useEffect(() => {
    getMyPlans().then(res => setSavedPlans(res.data.filter(p => p.isSaved))).catch(() => {});
  }, []);

  const toggleGrocery = (id) => {
    setGroceries(g => g.map(item => item.id === id ? { ...item, done: !item.done } : item));
  };

  const done = groceries.filter(g => g.done).length;
  const pct = Math.round((done / groceries.length) * 100);
  const cats = groceries.reduce((a, g) => { (a[g.cat] = a[g.cat] || []).push(g); return a; }, {});

  return (
    <div style={{ maxWidth: 1140, margin: '0 auto', padding: '2rem 1.5rem 3rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.7rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
            Good morning, {user?.name?.split(' ')[0] || 'there'}
          </h1>
          <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: 3 }}>Your meal intelligence overview for this week.</p>
        </div>
        <Link
          to="/planner"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            padding: '0.6rem 1.25rem', borderRadius: 10, background: 'var(--orange)',
            color: '#fff', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none',
            boxShadow: '0 3px 14px rgba(232,98,42,.28)',
          }}
        >
          <Calendar size={15} /> New Meal Plan
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.85rem', marginBottom: '1.75rem' }}>
        <StatCard icon={Calendar} label="Plans Generated" value={savedPlans.length || 4} sub="+1 this week" />
        <StatCard icon={DollarSign} label="Budget Used" value="₹1,820" sub="₹680 remaining" iconBg="var(--green-light)" iconCol="var(--green)" />
        <StatCard icon={Flame} label="Avg. Daily Calories" value="1,840" sub="On track" />
        <StatCard icon={ShoppingCart} label="Grocery Progress" value={`${pct}%`} sub={`${done} of ${groceries.length} items`} iconBg="var(--green-light)" iconCol="var(--green)" />
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
        {/* Grocery checklist */}
        <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.1rem' }}>
            <div>
              <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>Grocery Checklist</h2>
              <p style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 2 }}>{done} of {groceries.length} items purchased</p>
            </div>
            <span style={{ background: pct === 100 ? 'var(--green-light)' : 'var(--orange-light)', color: pct === 100 ? 'var(--green)' : 'var(--orange)', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>{pct}%</span>
          </div>
          <div style={{ height: 4, background: 'var(--stone)', borderRadius: 50, overflow: 'hidden', marginBottom: '1.1rem' }}>
            <div style={{ height: '100%', width: `${pct}%`, background: 'var(--green)', borderRadius: 50, transition: 'width .4s ease' }} />
          </div>
          {Object.entries(cats).map(([cat, items]) => (
            <div key={cat} style={{ marginBottom: '0.9rem' }}>
              <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6 }}>{cat}</p>
              {items.map(item => (
                <div
                  key={item.id}
                  onClick={() => toggleGrocery(item.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '0.45rem 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}
                >
                  <div style={{
                    width: 19, height: 19, borderRadius: 6, border: `2px solid ${item.done ? 'var(--green)' : 'var(--border-mid)'}`,
                    background: item.done ? 'var(--green)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all .2s',
                  }}>
                    {item.done && <Check size={10} color="#fff" />}
                  </div>
                  <span style={{ fontSize: '0.85rem', fontWeight: 500, color: item.done ? 'var(--faint)' : 'var(--dark)', textDecoration: item.done ? 'line-through' : 'none', transition: 'all .2s' }}>
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {/* Weekly bar chart */}
          <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1.1rem' }}>This Week at a Glance</h2>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
              const ps = [82, 95, 70, 100, 65, 88, 78];
              return (
                <div key={day} style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: i < 6 ? 7 : 0 }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'var(--muted)', width: 26 }}>{day}</span>
                  <div style={{ height: 4, background: 'var(--stone)', borderRadius: 50, flex: 1, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${ps[i]}%`, background: ps[i] >= 90 ? 'var(--green)' : 'var(--orange)', borderRadius: 50 }} />
                  </div>
                  <span style={{ fontSize: '0.68rem', color: 'var(--faint)', width: 28, textAlign: 'right' }}>{ps[i]}%</span>
                </div>
              );
            })}
          </div>

          {/* Allergens */}
          <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: '0.9rem' }}>
              <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={15} color="var(--green)" />
              </div>
              <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>Allergen Profile</h2>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['Gluten', 'Shellfish', 'Tree Nuts'].map(a => (
                <span key={a} style={{ background: '#FEF2F2', color: '#991B1B', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <X size={10} /> {a}
                </span>
              ))}
              <button style={{ background: 'var(--stone)', color: 'var(--mid)', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 4, fontFamily: 'Poppins, sans-serif' }}>
                <Plus size={10} /> Add
              </button>
            </div>
          </div>

          {/* Saved plans */}
          <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.9rem' }}>
              <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>Saved Plans</h2>
              <Link to="/saved-plans" style={{ background: 'none', border: 'none', color: 'var(--orange)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', textDecoration: 'none' }}>View all</Link>
            </div>
            {[['High Protein Veg Week', 'May 12', '21 meals', '₹1,760'], ['Budget Keto Plan', 'May 5', '21 meals', '₹1,420']].map(([n, d, m, c]) => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bookmark size={15} color="var(--orange)" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.83rem', fontWeight: 600 }}>{n}</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--faint)' }}>{d} · {m} · {c}</div>
                </div>
                <ChevronRight size={15} color="var(--faint)" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
