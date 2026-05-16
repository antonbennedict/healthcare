import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Calendar, FileText, Bell, Search, User } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', heart: 72, temp: 36.6 },
  { name: 'Feb', heart: 75, temp: 36.8 },
  { name: 'Mar', heart: 68, temp: 36.5 },
  { name: 'Apr', heart: 80, temp: 37.0 },
  { name: 'May', heart: 74, temp: 36.7 },
];

const PatientDashboard = () => {
  const { user, logout } = useAuth();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetch(`/api/appointments/patient/${user.id}`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => setAppointments(data));
  }, [user.id]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <aside className="glass" style={{ width: '280px', margin: '20px', display: 'flex', flexDirection: 'column', padding: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '50px' }}>
          <LayoutDashboard color="var(--primary)" />
          <span className="display-font" style={{ fontWeight: 'bold' }}>Dashboard</span>
        </div>
        
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
          <div className="glass glass-hover" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', borderColor: 'var(--primary)' }}>
            <Calendar size={20} color="var(--primary)" /> Overview
          </div>
          <div className="glass glass-hover" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
            <FileText size={20} /> My Records
          </div>
          <div className="glass glass-hover" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
            <Bell size={20} /> Notifications
          </div>
          <div className="glass glass-hover" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
            <User size={20} /> Profile
          </div>
        </nav>

        <button onClick={logout} className="btn-outline" style={{ marginTop: 'auto' }}>Logout</button>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: '40px 40px 40px 0', overflowY: 'auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <h1 style={{ fontSize: '32px' }}>Welcome back, <span style={{ color: 'var(--primary)' }}>{user.email.split('@')[0]}</span></h1>
            <p style={{ color: 'var(--text-dim)' }}>Your health vitals are looking stable today.</p>
          </div>
          <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '10px 20px', gap: '15px' }}>
            <Search size={20} color="var(--text-dim)" />
            <input type="text" placeholder="Search medical info..." style={{ background: 'none', border: 'none', color: '#fff', outline: 'none' }} />
          </div>
        </header>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
          <div className="glass" style={{ padding: '20px' }}>
            <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Heart Rate</p>
            <h3>72 BPM</h3>
            <div style={{ height: '40px', width: '100%', background: 'var(--primary-glow)', marginTop: '10px', borderRadius: '4px' }}></div>
          </div>
          <div className="glass" style={{ padding: '20px' }}>
            <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Body Temp</p>
            <h3>36.6 °C</h3>
            <div style={{ height: '40px', width: '100%', background: 'rgba(59, 130, 246, 0.2)', marginTop: '10px', borderRadius: '4px' }}></div>
          </div>
          <div className="glass" style={{ padding: '20px' }}>
            <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Blood Oxygen</p>
            <h3>98%</h3>
            <div style={{ height: '40px', width: '100%', background: 'rgba(244, 114, 182, 0.2)', marginTop: '10px', borderRadius: '4px' }}></div>
          </div>
          <div className="glass" style={{ padding: '20px' }}>
            <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>Next Session</p>
            <h3>In 2 days</h3>
            <div style={{ height: '40px', width: '100%', background: 'rgba(100, 255, 218, 0.1)', marginTop: '10px', borderRadius: '4px' }}></div>
          </div>
        </div>

        {/* Charts & Appointments */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
          <div className="glass" style={{ padding: '30px' }}>
            <h3 style={{ marginBottom: '20px' }}>Health Trends</h3>
            <div style={{ height: '300px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--glass-border)" />
                  <XAxis dataKey="name" stroke="var(--text-dim)" />
                  <YAxis stroke="var(--text-dim)" />
                  <Tooltip 
                    contentStyle={{ background: 'var(--bg-dark)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                  />
                  <Line type="monotone" dataKey="heart" stroke="var(--primary)" strokeWidth={3} dot={{ fill: 'var(--primary)' }} />
                  <Line type="monotone" dataKey="temp" stroke="var(--secondary)" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass" style={{ padding: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3>Appointments</h3>
              <button className="btn-primary" style={{ padding: '8px 16px', fontSize: '12px' }}>Book New</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {appointments.length > 0 ? appointments.map((app: any) => (
                <div key={app.id} className="glass" style={{ padding: '15px', background: 'rgba(255,255,255,0.02)' }}>
                  <p style={{ fontWeight: 'bold' }}>Dr. {app.doctor_name}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>{app.appointment_date} | {app.appointment_time}</p>
                  <span style={{ 
                    fontSize: '10px', 
                    padding: '2px 8px', 
                    borderRadius: '10px', 
                    background: app.status === 'approved' ? 'var(--primary-glow)' : 'rgba(244, 114, 182, 0.2)',
                    color: app.status === 'approved' ? 'var(--primary)' : 'var(--accent-neon)',
                    marginTop: '8px',
                    display: 'inline-block'
                  }}>
                    {app.status.toUpperCase()}
                  </span>
                </div>
              )) : (
                <p style={{ color: 'var(--text-dim)', textAlign: 'center' }}>No upcoming appointments</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PatientDashboard;
