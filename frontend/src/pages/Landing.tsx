import { Link } from 'react-router-dom';
import { Activity, Shield, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
  return (
    <div className="landing-container">
      <nav className="glass" style={{ margin: '20px', padding: '15px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Activity color="var(--primary)" size={32} />
          <span className="display-font" style={{ fontSize: '24px', fontWeight: 'bold' }}>Health<span style={{ color: 'var(--primary)' }}>Care</span></span>
        </div>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/login" className="btn-outline" style={{ textDecoration: 'none' }}>Login</Link>
          <Link to="/register" className="btn-primary">Get Started</Link>
        </div>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '80px auto', padding: '0 20px', textAlign: 'center' }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '72px', marginBottom: '24px' }}
        >
          Predictive <span style={{ color: 'var(--primary)', textShadow: '0 0 20px var(--primary-glow)' }}>Health</span> For The Modern Age
        </motion.h1>
        
        <p style={{ fontSize: '20px', color: 'var(--text-dim)', maxWidth: '800px', margin: '0 auto 40px' }}>
          Experience the future of medical management. Advanced scheduling, real-time diagnostics, and secure patient care unified in a single futuristic platform.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '100px' }}>
          <Link to="/register" className="btn-primary" style={{ padding: '16px 32px', fontSize: '18px' }}>
            Book Appointment <ArrowRight size={20} />
          </Link>
          <button className="btn-outline" style={{ padding: '16px 32px', fontSize: '18px' }}>
            View Specializations
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
          <div className="glass glass-hover" style={{ padding: '40px' }}>
            <Shield size={48} color="var(--primary)" style={{ marginBottom: '20px' }} />
            <h3>Secure Records</h3>
            <p style={{ color: 'var(--text-dim)' }}>End-to-end encrypted medical history and diagnostics.</p>
          </div>
          <div className="glass glass-hover" style={{ padding: '40px' }}>
            <Clock size={48} color="var(--secondary)" style={{ marginBottom: '20px' }} />
            <h3>Smart Scheduling</h3>
            <p style={{ color: 'var(--text-dim)' }}>AI-driven appointment booking with real-time status updates.</p>
          </div>
          <div className="glass glass-hover" style={{ padding: '40px' }}>
            <Activity size={48} color="var(--accent-neon)" style={{ marginBottom: '20px' }} />
            <h3>Live Analytics</h3>
            <p style={{ color: 'var(--text-dim)' }}>Monitor your health metrics with futuristic data visualization.</p>
          </div>
        </div>
      </main>

      <style>{`
        .landing-container {
          min-height: 100vh;
        }
      `}</style>
    </div>
  );
};

export default Landing;
