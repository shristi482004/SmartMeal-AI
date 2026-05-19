// src/pages/Landing/LandingPage.jsx
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Calendar, ShoppingCart, ChefHat, Shield, TrendingUp, Users, CheckCircle } from 'lucide-react';

const features = [
  { icon: Zap, title: 'AI Meal Planning', desc: 'Generate a complete 7-day meal plan tailored to your diet, budget, and fitness goals in seconds.', bg: '#FDF0EA', col: '#E8622A' },
  { icon: ShoppingCart, title: 'Smart Grocery Lists', desc: 'Automatically compiled and categorized grocery lists with estimated costs for each ingredient.', bg: '#EBF5EF', col: '#3D8B5E' },
  { icon: ChefHat, title: 'Recipe Discovery', desc: 'Detailed recipes with step-by-step instructions, nutrition data, and cook time for every meal.', bg: '#FDF0EA', col: '#E8622A' },
  { icon: Shield, title: 'Allergen Management', desc: 'Set your allergies once. Every plan and recipe automatically excludes your restricted ingredients.', bg: '#EBF5EF', col: '#3D8B5E' },
  { icon: TrendingUp, title: 'Budget Tracking', desc: 'See exactly how much you spend versus ordering out, with savings estimated week over week.', bg: '#FDF0EA', col: '#E8622A' },
  { icon: Users, title: 'Community Recipes', desc: 'Share meal plans and discover recipes from a curated community of health-conscious eaters.', bg: '#EBF5EF', col: '#3D8B5E' },
];

const testimonials = [
  { name: 'Priya S.', role: 'Software Engineer, Bangalore', txt: 'I was spending ₹8,000 a month on food delivery. SmartMealAI cut that to ₹2,200 and I eat better than ever.', rating: 5 },
  { name: 'Rahul M.', role: 'MBA Student, Pune', txt: 'As a hostel student with a tight budget, this is the only app that actually understands Indian meal planning.', rating: 5 },
  { name: 'Ananya K.', role: 'Fitness Coach, Mumbai', txt: 'My clients use this to stay on track. The macro tracking and allergen controls are genuinely impressive.', rating: 5 },
];

const LandingPage = () => {
  return (
    <div>
      {/* HERO */}
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '4rem 1.5rem 5rem' }}>
        <div className="hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>
              AI-Powered Nutrition
            </p>
            <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '1.25rem' }}>
              AI-Powered Meal Planning For{' '}
              <span style={{ color: 'var(--orange)' }}>Smarter Eating</span>
            </h1>
            <p style={{ fontSize: '1rem', color: 'var(--muted)', lineHeight: 1.75, marginBottom: '2rem', maxWidth: 480 }}>
              Generate personalized meal plans, grocery lists, recipes, and budget-friendly nutrition recommendations in seconds.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link
                to="/signup"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '0.85rem 1.75rem', borderRadius: 12, background: 'var(--orange)',
                  color: '#fff', fontWeight: 700, fontSize: '0.9rem', textDecoration: 'none',
                  boxShadow: '0 4px 20px rgba(232,98,42,.35)', transition: 'all .18s',
                }}
              >
                <Zap size={16} /> Generate My Meal Plan
              </Link>
              <Link
                to="/community"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '0.85rem 1.75rem', borderRadius: 12, border: '1.5px solid var(--border-mid)',
                  background: '#fff', color: 'var(--mid)', fontWeight: 600, fontSize: '0.9rem',
                  textDecoration: 'none', transition: 'all .18s',
                }}
              >
                Explore Features <ArrowRight size={15} />
              </Link>
            </div>

            {/* Social proof */}
            <div style={{ display: 'flex', gap: '2rem', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
              {[['10,000+', 'Meal plans created'], ['₹4.2Cr', 'Total savings tracked'], ['98%', 'Allergen accuracy']].map(([val, lbl]) => (
                <div key={lbl}>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--dark)' }}>{val}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)', fontWeight: 500 }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div className="hero-vis" style={{ position: 'relative', height: 460 }}>
            <div className="float-1" style={{
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              background: '#fff', borderRadius: 18, border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-lg)', padding: '1.25rem', width: 240,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: '0.8rem' }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--orange-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <ChefHat size={18} color="var(--orange)" />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Dal Makhani Bowl</div>
                  <div style={{ fontSize: '0.68rem', color: 'var(--muted)' }}>Lunch — Tuesday</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: '0.8rem' }}>
                {[['480 kcal', '#FDF0EA', '#E8622A'], ['₹90', '#EBF5EF', '#3D8B5E'], ['25 min', '#EDE8E0', '#44403C']].map(([t, bg, col]) => (
                  <span key={t} style={{ background: bg, color: col, padding: '0.2rem 0.65rem', borderRadius: 6, fontSize: '0.7rem', fontWeight: 700 }}>{t}</span>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 5 }}>
                {[['28g', 'Protein'], ['52g', 'Carbs'], ['12g', 'Fat']].map(([v, l]) => (
                  <div key={l} style={{ background: 'var(--cream)', borderRadius: 7, padding: '0.4rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700 }}>{v}</div>
                    <div style={{ fontSize: '0.58rem', color: 'var(--faint)' }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="float-2" style={{
              position: 'absolute', top: 10, right: -15, background: '#fff',
              borderRadius: 12, border: '1px solid var(--border)', boxShadow: 'var(--shadow)',
              padding: '0.6rem 0.95rem', fontSize: '0.72rem', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 6, color: 'var(--green)',
            }}>
              <TrendingUp size={13} color="var(--green)" /> ₹340 saved this week
            </div>
            <div className="float-3" style={{
              position: 'absolute', bottom: 30, left: -15, background: '#fff',
              borderRadius: 12, border: '1px solid var(--border)', boxShadow: 'var(--shadow)',
              padding: '0.6rem 0.95rem', fontSize: '0.72rem', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <CheckCircle size={13} color="var(--green)" /> Grocery list ready
            </div>
            <div className="float-1" style={{
              position: 'absolute', top: 110, left: -25, background: '#fff',
              borderRadius: 12, border: '1px solid var(--border)', boxShadow: 'var(--shadow)',
              padding: '0.6rem 0.95rem', fontSize: '0.72rem', fontWeight: 600,
              display: 'flex', alignItems: 'center', gap: 6, animationDelay: '1.2s',
            }}>
              <Shield size={13} color="var(--orange)" /> Allergen-safe plan
            </div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ background: '#fff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', padding: '4rem 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Why SmartMealAI</p>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>Everything you need to eat well</h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--muted)', maxWidth: 480, margin: '0.75rem auto 0', lineHeight: 1.7 }}>One platform combining AI meal planning, grocery management, nutrition tracking, and community recipes.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.1rem' }}>
            {features.map(({ icon: Icon, title, desc, bg, col }) => (
              <div key={title} style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.6rem', transition: 'all .22s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
              >
                <div style={{ width: 42, height: 42, borderRadius: 11, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} color={col} />
                </div>
                <h3 style={{ fontSize: '0.92rem', fontWeight: 700, margin: '1rem 0 0.4rem' }}>{title}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '4rem 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Process</p>
          <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>Three steps to a smarter week</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
          {[
            ['01', 'Enter Your Preferences', 'Set your budget, dietary style, fitness goal, allergens, and cuisine preferences in under a minute.', 'var(--orange)'],
            ['02', 'AI Builds Your Plan', 'A complete weekly meal plan, grocery list, and full recipe set is generated in seconds.', 'var(--green)'],
            ['03', 'Shop and Cook Smarter', 'Follow the interactive checklist, explore recipes, and track your savings week by week.', 'var(--orange)'],
          ].map(([n, t, d, c]) => (
            <div key={n} style={{ textAlign: 'center' }}>
              <div style={{ width: 52, height: 52, borderRadius: '50%', background: c, color: '#fff', fontSize: '0.95rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>{n}</div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.5rem' }}>{t}</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--muted)', lineHeight: 1.65 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div style={{ background: 'var(--cream2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1140, margin: '0 auto', padding: '4rem 1.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--orange)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>Community</p>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)', fontWeight: 800, letterSpacing: '-0.02em' }}>Trusted by real users</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.1rem' }}>
            {testimonials.map(t => (
              <div key={t.name} style={{ background: '#fff', borderRadius: 18, border: '1px solid var(--border)', boxShadow: 'var(--shadow)', padding: '1.6rem' }}>
                <div style={{ display: 'flex', gap: 3, marginBottom: '0.9rem' }}>
                  {Array(t.rating).fill(0).map((_, i) => (
                    <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="var(--orange)" stroke="var(--orange)" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                  ))}
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--mid)', lineHeight: 1.7, marginBottom: '1.1rem', fontStyle: 'italic' }}>"{t.txt}"</p>
                <div style={{ fontSize: '0.83rem', fontWeight: 700 }}>{t.name}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--faint)' }}>{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '3rem 1.5rem 4rem' }}>
        <div style={{ background: 'var(--dark)', borderRadius: 24, padding: '3.5rem 2rem', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -30, right: -30, width: 160, height: 160, borderRadius: '50%', background: 'rgba(232,98,42,.15)' }} />
          <div style={{ position: 'absolute', bottom: -20, left: -20, width: 120, height: 120, borderRadius: '50%', background: 'rgba(61,139,94,.12)' }} />
          <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.5rem)', fontWeight: 800, color: '#fff', marginBottom: '0.9rem', position: 'relative' }}>Ready to eat smarter?</h2>
          <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,.6)', maxWidth: 400, margin: '0 auto 1.75rem', position: 'relative', lineHeight: 1.7 }}>Join thousands building healthier habits with AI-powered meal planning.</p>
          <Link
            to="/signup"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '0.85rem 1.8rem', borderRadius: 11, background: 'var(--orange)',
              color: '#fff', fontWeight: 700, fontSize: '0.88rem', textDecoration: 'none',
              position: 'relative', boxShadow: '0 4px 20px rgba(232,98,42,.45)',
            }}
          >
            <ArrowRight size={15} /> Get Started Free
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
