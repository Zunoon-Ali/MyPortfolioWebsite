'use client';

import { useState } from 'react';

type AuthMode = 'login' | 'otp' | 'forgot' | 'reset';

export default function AdminEditor() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [json, setJson] = useState('{\n  "profile": {},\n  "projects": [],\n  "experience": [],\n  "education": [],\n  "testimonials": [],\n  "faqs": [],\n  "blogPosts": [],\n  "navigation": [],\n  "theme": {},\n  "footer": {}\n}');
  const [message, setMessage] = useState('');

  const load = async () => {
    const response = await fetch('/api/admin/content');
    if (!response.ok) { setMessage('Sign in first, then load saved content.'); return; }
    const result = await response.json();
    setJson(JSON.stringify(result, null, 2));
    setMessage('Content loaded.');
  };

  const login = async () => {
    setMessage('Verifying credentials...');
    const response = await fetch('/api/admin/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) { setMessage(data.error || 'Sign in failed.'); return; }
    if (data.requiresOtp) {
      setMode('otp');
      setMessage(`2FA code sent to ${email}. Enter it below.`);
      return;
    }
    setMessage('Signed in.');
    await load();
  };

  const verifyOtp = async () => {
    setMessage('Verifying 2FA code...');
    const response = await fetch('/api/admin/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) { setMessage(data.error || 'Invalid 2FA code.'); return; }
    setMode('login');
    setOtp('');
    setMessage('Signed in with 2FA.');
    await load();
  };

  const requestReset = async () => {
    setMessage('Sending reset OTP...');
    const response = await fetch('/api/admin/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) { setMessage(data.error || 'Failed to send reset OTP.'); return; }
    setMode('reset');
    setMessage(`Reset OTP sent to ${email}.`);
  };

  const confirmReset = async () => {
    setMessage('Updating password...');
    const response = await fetch('/api/admin/forgot-password', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, otp, newPassword }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) { setMessage(data.error || 'Password reset failed.'); return; }
    setMode('login');
    setOtp('');
    setNewPassword('');
    setMessage('Password updated. You can now sign in.');
  };

  const save = async () => {
    try {
      const content = JSON.parse(json);
      const response = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      setMessage(response.ok ? 'Changes saved.' : 'Save failed. Sign in again.');
    } catch {
      setMessage('Please fix the JSON syntax before saving.');
    }
  };

  return (
    <main className="editorial-page admin-page">
      <a href="/" className="back-link">← Portfolio</a>
      <p className="label">Private content studio</p>
      <h1>Portfolio <span>CMS.</span></h1>

      <div className="admin-login" style={{ flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
        {mode === 'login' && (
          <>
            <input type="email" placeholder="Allowed email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            <button className="btn btn-primary" onClick={login}>Sign in</button>
            <a className="btn btn-secondary" href="/api/admin/google">Sign in with Google</a>
            <button className="btn btn-secondary" onClick={() => setMode('forgot')}>Forgot password</button>
            <button className="btn btn-secondary" onClick={load}>Load content</button>
          </>
        )}
        {mode === 'otp' && (
          <>
            <input type="text" placeholder="6-digit 2FA OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
            <button className="btn btn-primary" onClick={verifyOtp}>Verify 2FA</button>
            <button className="btn btn-secondary" onClick={() => setMode('login')}>Back</button>
          </>
        )}
        {mode === 'forgot' && (
          <>
            <input type="email" placeholder="Allowed email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button className="btn btn-primary" onClick={requestReset}>Send Reset OTP</button>
            <button className="btn btn-secondary" onClick={() => setMode('login')}>Back</button>
          </>
        )}
        {mode === 'reset' && (
          <>
            <input type="text" placeholder="6-digit Reset OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
            <input type="password" placeholder="New password (min 8 chars)" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            <button className="btn btn-primary" onClick={confirmReset}>Reset Password</button>
            <button className="btn btn-secondary" onClick={() => setMode('login')}>Back</button>
          </>
        )}
      </div>

      <p className="admin-hint">Manage site copy and collections as JSON: profile, projects, experience, education, testimonials, FAQs, navigation, theme, and footer. Keep image files in public or use a storage URL.</p>
      <label htmlFor="content-json">Site content</label>
      <textarea id="content-json" className="admin-editor" spellCheck={false} value={json} onChange={(event) => setJson(event.target.value)} />
      <button className="btn btn-primary" onClick={save}>Save changes</button>
      <p role="status">{message}</p>
    </main>
  );
}
