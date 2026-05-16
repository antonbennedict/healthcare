import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Activity, Users, Calendar, Clipboard, LogOut, Check, X } from 'lucide-react';

const DoctorDashboard = () => {
  const { user, logout } = useAuth();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    fetchAppointments();
  }, [user.id]);

  const fetchAppointments = () => {
    fetch(`/api/appointments/doctor/${user.id}`, {
      headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
    })
    .then(res => res.json())
    .then(data => setAppointments(data));
  };

  const handleStatus = async (id: number, status: string) => {
    await fetch('/api/appointments/status', {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: JSON.stringify({ id, status })
    });
    fetchAppointments();
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Mini Sidebar */}
      <aside className="glass" style={{ width: '80px', margin: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '30px 0' }}>
        <Activity color="var(--primary)" size={32} style={{ marginBottom: '40px' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', flex: 1 }}>
          <Calendar className="glass-hover" style={{ cursor: 'pointer', padding: '8px', borderRadius: '8px' }} />
          <Users className="glass-hover" style={{ cursor: 'pointer', padding: '8px', borderRadius: '8px' }} />
          <Clipboard className="glass-hover" style={{ cursor: 'pointer', padding: '8px', borderRadius: '8px' }} />
        </div>
        <LogOut onClick={logout} style={{ cursor: 'pointer', color: 'var(--accent-neon)' }} />
      </aside>

      <main style={{ flex: 1, padding: '40px 40px 40px 0' }}>
        <div className="glass" style={{ padding: '30px', marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 className="display-font">Medical Command Center</h2>
            <p style={{ color: 'var(--text-dim)' }}>Welcome, Dr. {user.email.split('@')[0]}</p>
          </div>
          <div style={{ display: 'flex', gap: '20px' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Patients Today</p>
              <h3>12</h3>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Pending Review</p>
              <h3 style={{ color: 'var(--accent-neon)' }}>{appointments.filter((a: any) => a.status === 'pending').length}</h3>
            </div>
          </div>
        </div>

        <div className="glass" style={{ padding: '30px' }}>
          <h3 style={{ marginBottom: '20px' }}>Appointment Queue</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ textAlign: 'left', color: 'var(--text-dim)', borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '15px' }}>Patient Name</th>
                <th style={{ padding: '15px' }}>Date</th>
                <th style={{ padding: '15px' }}>Time</th>
                <th style={{ padding: '15px' }}>Status</th>
                <th style={{ padding: '15px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((app: any) => (
                <tr key={app.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                  <td style={{ padding: '15px' }}>{app.patient_name}</td>
                  <td style={{ padding: '15px' }}>{app.appointment_date}</td>
                  <td style={{ padding: '15px' }}>{app.appointment_time}</td>
                  <td style={{ padding: '15px' }}>
                    <span style={{ 
                      padding: '4px 12px', 
                      borderRadius: '20px', 
                      fontSize: '12px',
                      background: app.status === 'approved' ? 'var(--primary-glow)' : 'rgba(255,255,255,0.05)'
                    }}>
                      {app.status}
                    </span>
                  </td>
                  <td style={{ padding: '15px' }}>
                    {app.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={() => handleStatus(app.id, 'approved')} className="glass-hover" style={{ background: 'none', border: '1px solid var(--primary)', borderRadius: '4px', padding: '4px', cursor: 'pointer' }}>
                          <Check size={16} color="var(--primary)" />
                        </button>
                        <button onClick={() => handleStatus(app.id, 'rejected')} className="glass-hover" style={{ background: 'none', border: '1px solid var(--accent-neon)', borderRadius: '4px', padding: '4px', cursor: 'pointer' }}>
                          <X size={16} color="var(--accent-neon)" />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default DoctorDashboard;
