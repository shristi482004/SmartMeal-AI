// src/pages/Dashboard/PlannerPage.jsx
import { useState } from 'react';
import { Zap, Calendar, ShoppingCart, ChefHat, BarChart3, AlertCircle, Flame, Clock, Eye, Check, TrendingUp, DollarSign, Utensils, X, Bookmark } from 'lucide-react';
import { generateMealPlan, savePlan } from '../../services/mealService';
import SavePlanModal from '../../components/modals/SavePlanModal';
import { DIET_OPTIONS, GOAL_OPTIONS, CUISINE_OPTIONS, ALLERGEN_OPTIONS, MEALS_PER_DAY } from '../../constants';

const Pill = ({ label, active, onClick }) => (
  <button onClick={onClick} style={{
    padding: '0.38rem 0.9rem', borderRadius: 50, border: `1.5px solid ${active ? 'var(--orange)' : 'var(--border-mid)'}`,
    background: active ? 'var(--orange-light)' : '#fff', color: active ? 'var(--orange)' : 'var(--muted)',
    fontSize: '0.78rem', fontWeight: 500, cursor: 'pointer', transition: 'all .18s', fontFamily: 'Poppins, sans-serif',
  }}>{label}</button>
);

const AllergenPill = ({ label, active, onClick }) => (
  <button onClick={onClick} style={{
    padding: '0.38rem 0.9rem', borderRadius: 50,
    border: `1.5px solid ${active ? '#E53E3E' : 'var(--border-mid)'}`,
    background: active ? '#FEF2F2' : '#fff', color: active ? '#991B1B' : 'var(--muted)',
    fontSize: '0.78rem', fontWeight: 500, cursor: 'pointer', transition: 'all .18s', fontFamily: 'Poppins, sans-serif',
  }}>{label}</button>
);

const TABS = [
  { id: 'meals', label: 'Meal Plan', icon: Calendar },
  { id: 'grocery', label: 'Grocery', icon: ShoppingCart },
  { id: 'recipes', label: 'Recipes', icon: ChefHat },
  { id: 'budget', label: 'Budget', icon: BarChart3 },
];

const PlannerPage = () => {
  const [form, setForm] = useState({
    budget: 2000, mealsPerDay: '3', diet: 'Vegetarian',
    goal: 'Weight Loss', allergens: [], cuisine: 'North Indian',
  });
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState('');
  const [tab, setTab] = useState('meals');
  const [groceries, setGroceries] = useState({});
  const [openRecipe, setOpenRecipe] = useState(null);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const pf = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleAllergen = (a) => pf('allergens', form.allergens.includes(a) ? form.allergens.filter(x => x !== a) : [...form.allergens, a]);

  const handleGenerate = async () => {
    setLoading(true); setError(''); setPlan(null);
    try {
      const { data } = await generateMealPlan(form);
      setPlan(data);
      // Initialize grocery checklist
      const g = {};
      let idx = 0;
      Object.values(data.groceryList || {}).flat().forEach(() => { g['g' + idx++] = false; });
      setGroceries(g);
      setTab('meals');
    } catch (e) {
      setError(e.response?.data?.message || 'Could not generate your plan. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSavePlan = async (title) => {
    setIsSaving(true);
    try {
      await savePlan(plan._id, title);
      alert('Plan saved successfully! You can view it in Saved Plans.');
      setIsSaveModalOpen(false);
      setPlan(prev => ({ ...prev, title, isSaved: true }));
    } catch (e) {
      alert('Failed to save plan. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const toggleG = (k) => setGroceries(g => ({ ...g, [k]: !g[k] }));

  const totalG = Object.values(plan?.groceryList || {}).flat().length;
  const doneG = Object.values(groceries).filter(Boolean).length;

  return (
    <div style={{ maxWidth: plan ? 1140 : 860, margin: '0 auto', padding: '2rem 1.5rem 3rem', display: 'grid', gridTemplateColumns: plan ? '300px 1fr' : '480px 1fr', gap: '2rem' }}>
      {/* FORM */}
      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.75rem', height: 'fit-content', position: 'sticky', top: 68 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: '1.5rem' }}>
          <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={18} color="var(--orange)" />
          </div>
          <div>
            <h2 style={{ fontSize: '1rem', fontWeight: 700 }}>Plan Generator</h2>
            <p style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>Customize your preferences</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          {/* Budget */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Weekly Budget</label>
            <input type="range" min="500" max="6000" step="100" value={form.budget}
              onChange={e => pf('budget', parseInt(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--orange)', marginBottom: 5 }} />
            <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--orange)' }}>₹{form.budget.toLocaleString('en-IN')}</div>
          </div>

          {/* Diet */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Dietary Preference</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {DIET_OPTIONS.map(d => <Pill key={d} label={d} active={form.diet === d} onClick={() => pf('diet', d)} />)}
            </div>
          </div>

          {/* Meals per day */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Meals Per Day</label>
            <div style={{ display: 'flex', gap: 5 }}>
              {MEALS_PER_DAY.map(n => <Pill key={n} label={n} active={form.mealsPerDay === n} onClick={() => pf('mealsPerDay', n)} />)}
            </div>
          </div>

          {/* Goal */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Fitness Goal</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {GOAL_OPTIONS.map(g => <Pill key={g} label={g} active={form.goal === g} onClick={() => pf('goal', g)} />)}
            </div>
          </div>

          {/* Allergens */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Allergens to Avoid</label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {ALLERGEN_OPTIONS.map(a => <AllergenPill key={a} label={a} active={form.allergens.includes(a)} onClick={() => toggleAllergen(a)} />)}
            </div>
          </div>

          {/* Cuisine */}
          <div>
            <label style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 6, display: 'block' }}>Cuisine Preference</label>
            <select value={form.cuisine} onChange={e => pf('cuisine', e.target.value)}
              style={{ background: 'var(--cream)', border: '1.5px solid var(--border)', borderRadius: 9, padding: '0.7rem 1rem', fontSize: '0.88rem', color: 'var(--dark)', width: '100%', fontFamily: 'Poppins, sans-serif' }}>
              {CUISINE_OPTIONS.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <button onClick={handleGenerate} disabled={loading} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            padding: '0.85rem', borderRadius: 10, border: 'none', background: 'var(--orange)',
            color: '#fff', fontSize: '0.88rem', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1, fontFamily: 'Poppins, sans-serif',
            boxShadow: '0 3px 14px rgba(232,98,42,.28)', transition: 'all .18s',
          }}>
            <Zap size={15} /> {loading ? 'Generating...' : 'Generate My Plan'}
          </button>

          {error && (
            <div style={{ display: 'flex', gap: 7, alignItems: 'center', color: '#991B1B', fontSize: '0.78rem', background: '#FEF2F2', padding: '0.65rem 0.9rem', borderRadius: 9 }}>
              <AlertCircle size={13} /> {error}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div>
        {!plan && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 420, textAlign: 'center', gap: '0.9rem' }}>
            <div style={{ width: 60, height: 60, borderRadius: 18, background: 'var(--cream)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Utensils size={26} color="var(--faint)" />
            </div>
            <div>
              <p style={{ fontSize: '0.95rem', fontWeight: 700 }}>Your plan will appear here</p>
              <p style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>Configure preferences and hit Generate.</p>
            </div>
          </div>
        )}

        {loading && (
          <div>
            <div style={{ textAlign: 'center', padding: '2.5rem 0 1.5rem' }}>
              <div style={{ width: 44, height: 44, border: '3px solid var(--stone)', borderTopColor: 'var(--orange)', borderRadius: '50%', animation: 'spin .85s linear infinite', margin: '0 auto 1.1rem' }} />
              <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>Generating your personalized plan</p>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 4 }}>Analyzing budget, nutrition, and preferences…</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {[160, 110, 140, 95].map((h, i) => (
                <div key={i} className="shimmer" style={{ height: h }} />
              ))}
            </div>
          </div>
        )}

        {plan && (
          <>
            {/* Save Button */}
            <div style={{ marginBottom: '1.4rem', display: 'flex', gap: '0.75rem', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {TABS.map(({ id, label, icon: Icon }) => (
                  <button key={id} onClick={() => setTab(id)} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    padding: '0.5rem 1.05rem', borderRadius: 50, border: `1.5px solid ${tab === id ? 'var(--dark)' : 'var(--border-mid)'}`,
                    background: tab === id ? 'var(--dark)' : '#fff', color: tab === id ? '#fff' : 'var(--muted)',
                    fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', transition: 'all .18s', fontFamily: 'Poppins, sans-serif',
                  }}>
                    <Icon size={13} /> {label}
                  </button>
                ))}
              </div>
              <button onClick={() => setIsSaveModalOpen(true)} style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '0.5rem 1.05rem', borderRadius: 50, border: '1.5px solid var(--orange)',
                background: 'var(--orange-light)', color: 'var(--orange)',
                fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', transition: 'all .18s', fontFamily: 'Poppins, sans-serif',
              }}>
                <Bookmark size={13} /> Save This Plan
              </button>
            </div>

            {/* Meals tab */}
            {tab === 'meals' && (plan.mealPlan || []).map(day => (
              <div key={day.day} style={{ marginBottom: '1.4rem' }}>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>{day.day}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '0.75rem' }}>
                  {(day.meals || []).map((m, i) => (
                    <div key={i} style={{ background: '#fff', borderRadius: 14, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.1rem', transition: 'all .22s', cursor: 'default' }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                        <span style={{ background: 'var(--stone)', color: 'var(--mid)', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>{m.type}</span>
                        <span style={{ background: 'var(--orange-light)', color: 'var(--orange)', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>₹{m.cost}</span>
                      </div>
                      <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.6rem', lineHeight: 1.35 }}>{m.name}</h4>
                      <div style={{ display: 'flex', gap: '0.75rem', fontSize: '0.68rem', color: 'var(--muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Flame size={10} color="var(--orange)" /> {m.calories} kcal</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><Clock size={10} /> {m.prepTime}</span>
                      </div>
                      {m.protein && (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4, marginTop: '0.6rem' }}>
                          {[['P', m.protein + 'g'], ['C', m.carbs + 'g'], ['F', m.fat + 'g']].map(([l, v]) => (
                            <div key={l} style={{ background: 'var(--cream)', borderRadius: 6, padding: '0.3rem', textAlign: 'center' }}>
                              <div style={{ fontSize: '0.75rem', fontWeight: 700 }}>{v}</div>
                              <div style={{ fontSize: '0.55rem', color: 'var(--faint)' }}>{l}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Grocery tab */}
            {tab === 'grocery' && (() => {
              let gIdx = 0;
              const pct2 = totalG ? Math.round((doneG / totalG) * 100) : 0;
              return (
                <div style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div><h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Shopping List</h3><p style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 2 }}>{doneG} of {totalG} items</p></div>
                    <span style={{ background: doneG === totalG ? 'var(--green-light)' : 'var(--orange-light)', color: doneG === totalG ? 'var(--green)' : 'var(--orange)', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>{pct2}%</span>
                  </div>
                  <div style={{ height: 4, background: 'var(--stone)', borderRadius: 50, overflow: 'hidden', marginBottom: '1.25rem' }}>
                    <div style={{ height: '100%', width: `${pct2}%`, background: 'var(--green)', borderRadius: 50, transition: 'width .4s ease' }} />
                  </div>
                  {Object.entries(plan.groceryList || {}).map(([cat, items]) => {
                    const catEl = (
                      <div key={cat} style={{ marginBottom: '1rem' }}>
                        <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>{cat}</p>
                        {items.map(item => {
                          const k = 'g' + gIdx++;
                          const done = groceries[k];
                          return (
                            <div key={k} onClick={() => toggleG(k)} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '0.45rem 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}>
                              <div style={{ width: 19, height: 19, borderRadius: 6, border: `2px solid ${done ? 'var(--green)' : 'var(--border-mid)'}`, background: done ? 'var(--green)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all .2s' }}>
                                {done && <Check size={10} color="#fff" />}
                              </div>
                              <span style={{ fontSize: '0.85rem', fontWeight: 500, color: done ? 'var(--faint)' : 'var(--dark)', textDecoration: done ? 'line-through' : 'none', transition: 'all .2s' }}>{item}</span>
                            </div>
                          );
                        })}
                      </div>
                    );
                    return catEl;
                  })}
                </div>
              );
            })()}

            {/* Recipes tab */}
            {tab === 'recipes' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '0.85rem' }}>
                {(plan.recipes || []).map((r, i) => (
                  <div key={i} onClick={() => setOpenRecipe(i)} style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.35rem', cursor: 'pointer', transition: 'all .22s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                      <span style={{ background: r.difficulty === 'Easy' ? 'var(--green-light)' : 'var(--orange-light)', color: r.difficulty === 'Easy' ? 'var(--green)' : 'var(--orange)', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>{r.difficulty || 'Easy'}</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={11} /> {r.prepTime}</span>
                    </div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', lineHeight: 1.35 }}>{r.name}</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4, marginBottom: '0.75rem' }}>
                      {[['kcal', r.calories], ['prot', r.protein + 'g'], ['serv', r.servings || 2]].map(([l, v]) => (
                        <div key={l} style={{ background: 'var(--cream)', borderRadius: 7, padding: '0.35rem', textAlign: 'center' }}>
                          <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>{v}</div>
                          <div style={{ fontSize: '0.58rem', color: 'var(--faint)' }}>{l}</div>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--orange)', fontSize: '0.75rem', fontWeight: 700 }}>
                      <Eye size={12} color="var(--orange)" /> View Recipe
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Budget tab */}
            {tab === 'budget' && (() => {
              const b = plan.budgetSummary || {};
              return (
                <div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginBottom: '1rem' }}>
                    {[
                      { icon: DollarSign, label: 'Estimated Weekly Spend', value: '₹' + (b.totalEstimated || 0).toLocaleString('en-IN'), bg: 'var(--orange-light)', col: 'var(--orange)' },
                      { icon: TrendingUp, label: 'Estimated Savings', value: '₹' + (b.savings || 0).toLocaleString('en-IN'), bg: 'var(--green-light)', col: 'var(--green)' },
                      { icon: Utensils, label: 'Cost Per Meal', value: '₹' + (b.costPerMeal || 0), bg: 'var(--orange-light)', col: 'var(--orange)' },
                      { icon: Calendar, label: 'Your Weekly Budget', value: '₹' + form.budget.toLocaleString('en-IN'), bg: 'var(--stone)', col: 'var(--mid)' },
                    ].map(({ icon: Icon, label, value, bg, col }) => (
                      <div key={label} style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', display: 'flex', alignItems: 'center', gap: 12, padding: '1.1rem 1.25rem' }}>
                        <div style={{ width: 42, height: 42, borderRadius: 11, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Icon size={18} color={col} />
                        </div>
                        <div>
                          <div style={{ fontSize: '1.3rem', fontWeight: 800 }}>{value}</div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--muted)', marginTop: 2 }}>{label}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: '#fff', borderRadius: 16, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: '0.75rem' }}>
                      <div style={{ width: 42, height: 42, borderRadius: 11, background: 'var(--orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <BarChart3 size={18} color="var(--orange)" />
                      </div>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Budget Analysis</h3>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--muted)', lineHeight: 1.7 }}>{b.weeklyBreakdown || 'Your plan is optimized for ingredient reuse and cost efficiency.'}</p>
                  </div>
                </div>
              );
            })()}
          </>
        )}
      </div>

      {/* Save Plan Modal */}
      <SavePlanModal 
        isOpen={isSaveModalOpen} 
        onClose={() => setIsSaveModalOpen(false)}
        onSave={handleSavePlan}
        plan={plan}
      />

      {/* Recipe modal */}
      {openRecipe !== null && plan?.recipes?.[openRecipe] && (() => {
        const r = plan.recipes[openRecipe];
        return (
          <div onClick={() => setOpenRecipe(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(28,25,23,.5)', backdropFilter: 'blur(6px)', zIndex: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
            <div onClick={e => e.stopPropagation()} style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--border)', width: '100%', maxWidth: 600, maxHeight: '87vh', overflowY: 'auto', animation: 'scaleIn .22s ease' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '1.5rem 1.5rem 1rem', borderBottom: '1px solid var(--border)', position: 'sticky', top: 0, background: '#fff', zIndex: 2, borderRadius: '18px 18px 0 0' }}>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 800, letterSpacing: '-0.02em' }}>{r.name}</h3>
                  <div style={{ display: 'flex', gap: 7, marginTop: 6, flexWrap: 'wrap' }}>
                    {[r.prepTime, r.difficulty || 'Easy', (r.servings || 2) + ' servings'].map(t => (
                      <span key={t} style={{ background: 'var(--stone)', color: 'var(--mid)', padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>{t}</span>
                    ))}
                  </div>
                </div>
                <button onClick={() => setOpenRecipe(null)} style={{ background: 'var(--cream)', border: '1px solid var(--border)', borderRadius: 9, padding: '0.4rem', cursor: 'pointer' }}>
                  <X size={17} color="var(--muted)" />
                </button>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.65rem', marginBottom: '1.4rem' }}>
                  {[['Calories', r.calories, 'kcal'], ['Protein', r.protein, 'g'], ['Carbs', r.carbs, 'g'], ['Fat', r.fat, 'g']].map(([l, v, u]) => (
                    <div key={l} style={{ background: 'var(--cream)', borderRadius: 11, padding: '0.7rem', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.95rem', fontWeight: 800 }}>{v}{u}</div>
                      <div style={{ fontSize: '0.63rem', color: 'var(--muted)', fontWeight: 500 }}>{l}</div>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 8 }}>Ingredients</p>
                <ul style={{ paddingLeft: '1.2rem', marginBottom: '1.25rem' }}>
                  {(r.ingredients || []).map(ing => <li key={ing} style={{ fontSize: '0.84rem', color: 'var(--mid)', lineHeight: 2 }}>{ing}</li>)}
                </ul>
                <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 8 }}>Preparation</p>
                <ol style={{ paddingLeft: '1.2rem' }}>
                  {(r.steps || []).map(s => <li key={s} style={{ fontSize: '0.84rem', color: 'var(--mid)', lineHeight: 1.8, marginBottom: '0.4rem' }}>{s}</li>)}
                </ol>
                {r.allergens?.length > 0 && (
                  <div style={{ marginTop: '1.25rem', background: '#FEF2F2', borderRadius: 10, padding: '0.7rem 1rem', display: 'flex', gap: 7, alignItems: 'center' }}>
                    <Shield size={13} color="#991B1B" />
                    <span style={{ fontSize: '0.78rem', color: '#991B1B', fontWeight: 500 }}>Contains: {r.allergens.join(', ')}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      <style>{`@keyframes scaleIn { from { opacity: 0; transform: scale(0.96) } to { opacity: 1; transform: scale(1) } } @keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  );
};

export default PlannerPage;
