'use client';

import { useMemo, useState } from 'react';
import { PORTFOLIO_DATA } from '../../src/data/portfolioData';

type AuthMode = 'login' | 'otp' | 'forgot' | 'reset';
type Content = Record<string, any>;
const SECTIONS = [
  { id: 'profile', label: 'Profile', key: 'profile', kind: 'object' },
  { id: 'projects', label: 'Featured work', key: 'projects', kind: 'list' },
  { id: 'otherProjects', label: 'Other projects', key: 'otherProjects', kind: 'list' },
  { id: 'experience', label: 'Experience', key: 'experience', kind: 'list' },
  { id: 'education', label: 'Education', key: 'education', kind: 'list' },
  { id: 'capabilities', label: 'Capabilities', key: 'capabilities', kind: 'list' },
  { id: 'techStack', label: 'Technology', key: 'techStack', kind: 'list' },
  { id: 'services', label: 'Services', key: 'services', kind: 'list' },
  { id: 'developmentApproach', label: 'Process', key: 'developmentApproach', kind: 'list' },
  { id: 'testimonials', label: 'Testimonials', key: 'testimonials', kind: 'list' },
  { id: 'faqs', label: 'FAQs', key: 'faqs', kind: 'list' },
  { id: 'blogPosts', label: 'Journal', key: 'blogPosts', kind: 'list' },
  { id: 'navigation', label: 'Navigation', key: 'navigation', kind: 'list' },
  { id: 'theme', label: 'Theme', key: 'theme', kind: 'object' },
  { id: 'footer', label: 'Footer', key: 'footer', kind: 'object' },
] as const;

const defaults: Content = {
  profile: PORTFOLIO_DATA.personalInfo,
  projects: PORTFOLIO_DATA.featuredProjects,
  otherProjects: PORTFOLIO_DATA.otherProjects,
  experience: PORTFOLIO_DATA.experience ?? [],
  education: PORTFOLIO_DATA.education ?? [],
  capabilities: PORTFOLIO_DATA.capabilities,
  techStack: PORTFOLIO_DATA.techStack,
  services: PORTFOLIO_DATA.whatICanBuild,
  developmentApproach: PORTFOLIO_DATA.developmentApproach,
  testimonials: PORTFOLIO_DATA.testimonials ?? [],
  faqs: PORTFOLIO_DATA.faqs ?? [],
  blogPosts: [], navigation: PORTFOLIO_DATA.navigation ?? [], theme: {}, footer: {},
};

const fieldsBySection: Record<string, string[]> = {
  profile: ['name', 'tagline', 'shortRole', 'location', 'email', 'phone', 'statement', 'availability', 'statusNote', 'whatsappUrl', 'githubUrl', 'linkedinUrl', 'fiverrUrl'],
  projects: ['title', 'subtitle', 'category', 'badge', 'role', 'clientProblem', 'solutionDelivered', 'architectureHighlight', 'coverImage', 'liveUrl', 'githubUrl', 'techStack', 'keyFeatures', 'gallery', 'status'],
  otherProjects: ['title', 'description', 'tech', 'link'], experience: ['role', 'place', 'dates', 'summary', 'technologies'],
  education: ['degree', 'institution', 'dates', 'expectedGraduation', 'summary'], capabilities: ['title', 'tagline', 'description', 'points', 'tech'],
  techStack: ['name', 'category', 'level', 'description', 'badge'], services: ['title', 'tagline', 'icon', 'supportingTech', 'services'],
  developmentApproach: ['step', 'phase', 'title', 'description', 'deliverable'], testimonials: ['name', 'role', 'company', 'quote', 'image'],
  faqs: ['question', 'answer'], blogPosts: ['title', 'slug', 'excerpt', 'coverImage', 'body', 'status'], navigation: ['label', 'href'],
  theme: ['accent', 'background', 'surface', 'text'], footer: ['headline', 'description', 'copyright', 'email'],
};

const humanize = (key: string) => key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase());
const blankFor = (section: string) => Object.fromEntries((fieldsBySection[section] ?? []).map((key) => [key, key === 'status' ? 'draft' : '']));
const splitText = (value: unknown) => Array.isArray(value) ? value.join(', ') : String(value ?? '');
const displayValue = (section: string, item: Content, key: string) => section === 'services' && key === 'services'
  ? (Array.isArray(item[key]) ? item[key].map((service: Content) => `${service.label ?? ''} | ${service.description ?? ''}`).join('\n') : '')
  : splitText(item[key]);

export default function AdminEditor() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [otp, setOtp] = useState(''); const [newPassword, setNewPassword] = useState('');
  const [content, setContent] = useState<Content>(defaults); const [section, setSection] = useState('profile');
  const [authenticated, setAuthenticated] = useState(false); const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(''); const [advanced, setAdvanced] = useState(false); const [raw, setRaw] = useState('');
  const selected = SECTIONS.find((item) => item.id === section)!;
  const items = useMemo(() => Array.isArray(content[selected.key]) ? content[selected.key] : [], [content, selected.key]);

  const load = async () => {
    setBusy(true);
    try {
      const response = await fetch('/api/admin/content');
      if (!response.ok) { setMessage('Sign in first to load the saved content.'); setAuthenticated(false); return false; }
      const saved = await response.json();
      setContent({ ...defaults, ...saved, profile: { ...defaults.profile, ...(saved.profile ?? {}) } });
      setAuthenticated(true); setMessage('Content loaded. You can now edit and publish changes.'); return true;
    } catch { setMessage('Could not reach the CMS. Check the server and try again.'); return false; }
    finally { setBusy(false); }
  };
  const post = async (url: string, body: Content, method = 'POST') => {
    const response = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || 'Request failed.');
    return data;
  };
  const login = async () => {
    setBusy(true); setMessage('Checking your credentials…');
    try {
      const data = await post('/api/admin/session', { email, password });
      if (data.requiresOtp) { setMode('otp'); setMessage(`Verification code sent to ${email}.`); return; }
      await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Sign in failed.'); }
    finally { setBusy(false); }
  };
  const verifyOtp = async () => {
    setBusy(true); try { await post('/api/admin/session', { email, otp }); setMode('login'); setOtp(''); await load(); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Could not verify code.'); } finally { setBusy(false); }
  };
  const requestReset = async () => {
    setBusy(true); try { await post('/api/admin/forgot-password', { email }); setMode('reset'); setMessage(`Reset code sent to ${email}.`); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Could not send reset code.'); } finally { setBusy(false); }
  };
  const confirmReset = async () => {
    setBusy(true); try { await post('/api/admin/forgot-password', { email, otp, newPassword }, 'PUT'); setMode('login'); setOtp(''); setNewPassword(''); setMessage('Password updated. Sign in with the new password.'); }
    catch (error) { setMessage(error instanceof Error ? error.message : 'Password reset failed.'); } finally { setBusy(false); }
  };
  const save = async () => {
    setBusy(true);
    try {
      const payload = { ...content, projects: content.projects ?? [], profile: content.profile ?? {} };
      await post('/api/admin/content', payload, 'PUT'); setMessage('Saved successfully. The public portfolio will use the updated content.');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Save failed. Please sign in again.'); }
    finally { setBusy(false); }
  };
  const changeField = (key: string, value: string, itemIndex?: number) => {
    const arrayField = ['techStack', 'keyFeatures', 'gallery', 'tech', 'technologies', 'points', 'supportingTech'].includes(key);
    const parsed: unknown = selected.id === 'services' && key === 'services'
      ? value.split('\n').map((line) => { const [label = '', ...description] = line.split('|'); return { label: label.trim(), description: description.join('|').trim() }; }).filter((entry: Content) => entry.label || entry.description)
      : arrayField ? value.split(/[,\n]/).map((entry) => entry.trim()).filter(Boolean) : value;
    setContent((current) => {
      if (selected.kind === 'object') return { ...current, [selected.key]: { ...(current[selected.key] ?? {}), [key]: parsed } };
      const next = [...(current[selected.key] ?? [])]; next[itemIndex!] = { ...next[itemIndex!], [key]: parsed };
      return { ...current, [selected.key]: next };
    });
  };
  const deleteItem = (index: number) => setContent((current) => ({ ...current, [selected.key]: current[selected.key].filter((_: unknown, i: number) => i !== index) }));
  const addItem = () => setContent((current) => ({ ...current, [selected.key]: [...(current[selected.key] ?? []), blankFor(selected.id)] }));

  return <main className="editorial-page admin-page">
    <div className="admin-topline"><a href="/" className="back-link">← Portfolio</a><span className="label">Private content studio</span></div>
    <div className="admin-heading"><div><p className="label">ZUNOON ALI / CONTENT MANAGEMENT</p><h1>Portfolio <span>CMS.</span></h1></div><p>Manage the content visitors see on your portfolio. Changes are saved to the site database.</p></div>
    {!authenticated ? <section className="admin-auth-panel"><div><p className="label">SECURE ACCESS</p><h2>{mode === 'login' ? 'Welcome back.' : mode === 'otp' ? 'Verify it’s you.' : mode === 'forgot' ? 'Reset your password.' : 'Choose a new password.'}</h2><p>Sign in to edit projects, profile details, experience and journal posts.</p></div>
      <div className="admin-auth-controls">
        {mode === 'login' && <><label>Email<input type="email" placeholder="Your admin email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label><label>Password<input type="password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" onKeyDown={(e) => e.key === 'Enter' && void login()} /></label><button className="btn btn-primary" disabled={busy} onClick={() => void login()}>{busy ? 'Signing in…' : 'Sign in'}</button><a className="btn btn-secondary" href="/api/admin/google">Continue with Google ↗</a><button className="admin-text-button" onClick={() => setMode('forgot')}>Forgot password?</button><button className="admin-text-button" disabled={busy} onClick={() => void load()}>Already signed in? Load CMS</button></>}
        {mode === 'otp' && <><label>Verification code<input inputMode="numeric" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="6-digit code" /></label><button className="btn btn-primary" disabled={busy} onClick={() => void verifyOtp()}>Verify code</button><button className="admin-text-button" onClick={() => setMode('login')}>Back to sign in</button></>}
        {mode === 'forgot' && <><label>Admin email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your admin email" /></label><button className="btn btn-primary" disabled={busy} onClick={() => void requestReset()}>Send reset code</button><button className="admin-text-button" onClick={() => setMode('login')}>Back to sign in</button></>}
        {mode === 'reset' && <><label>Reset code<input inputMode="numeric" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="6-digit code" /></label><label>New password<input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="At least 8 characters" /></label><button className="btn btn-primary" disabled={busy} onClick={() => void confirmReset()}>Update password</button><button className="admin-text-button" onClick={() => setMode('login')}>Back to sign in</button></>}
      </div></section> : <>
      <section className="admin-workspace"><aside className="admin-sidebar"><div className="admin-sidebar-title"><span>CONTENT</span><span>15</span></div>{SECTIONS.map((item) => <button key={item.id} className={section === item.id ? 'active' : ''} onClick={() => { setSection(item.id); setAdvanced(false); }}><span>{item.label}</span><small>{item.kind === 'list' ? (content[item.key]?.length ?? 0) : 'Edit'}</small></button>)}<div className="admin-sidebar-foot"><span className="admin-status-dot"/> Connected to portfolio CMS</div></aside>
        <section className="admin-content-panel"><div className="admin-panel-heading"><div><p className="label">CONTENT / {selected.id.toUpperCase()}</p><h2>{selected.label}</h2></div><div className="admin-panel-actions"><button className="btn btn-secondary" onClick={() => { setRaw(JSON.stringify(content, null, 2)); setAdvanced((value) => !value); }}>{advanced ? 'Visual editor' : 'Advanced JSON'}</button><button className="btn btn-primary" onClick={() => void save()} disabled={busy}>{busy ? 'Saving…' : 'Save changes ↗'}</button></div></div>
          {advanced ? <div className="admin-advanced"><p>Advanced mode edits the same saved content as the visual editor.</p><textarea className="admin-editor" spellCheck={false} value={raw} onChange={(e) => setRaw(e.target.value)} /><button className="btn btn-secondary" onClick={() => { try { const parsed = JSON.parse(raw); if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') throw new Error(); setContent(parsed); setAdvanced(false); setMessage('JSON applied to the editor. Save to publish it.'); } catch { setMessage('JSON must be a valid object before applying.'); } }}>Apply JSON</button></div> : selected.kind === 'object' ? <div className="admin-fields-grid">{(fieldsBySection[section] ?? Object.keys(content[selected.key] ?? {})).map((key) => <label className="admin-field" key={key}><span>{humanize(key)}</span>{key === 'statement' || key === 'description' ? <textarea value={splitText(content[selected.key]?.[key])} onChange={(e) => changeField(key, e.target.value)} /> : <input value={splitText(content[selected.key]?.[key])} onChange={(e) => changeField(key, e.target.value)} placeholder={`Enter ${humanize(key).toLowerCase()}`} />}</label>)}</div> : <>
            {items.length === 0 && <div className="admin-empty"><span>↗</span><h3>No {selected.label.toLowerCase()} yet</h3><p>Add an item below; it will appear here as a draft until published.</p></div>}
            <div className="admin-entry-list">{items.map((item: Content, index: number) => <article className="admin-entry-card" key={`${section}-${index}`}><div className="admin-entry-top"><span>ENTRY / {String(index + 1).padStart(2, '0')}</span><button onClick={() => deleteItem(index)} aria-label={`Delete ${selected.label} entry ${index + 1}`}>Remove ×</button></div><div className="admin-fields-grid">{(fieldsBySection[section] ?? Object.keys(item)).map((key) => { const longText = ['description', 'summary', 'clientProblem', 'solutionDelivered', 'architectureHighlight', 'quote', 'answer', 'body', 'excerpt', 'tagline', 'services'].includes(key); const listField = ['techStack', 'keyFeatures', 'gallery', 'tech', 'technologies', 'points', 'supportingTech'].includes(key); return <label className={`admin-field ${longText ? 'wide' : ''}`} key={key}><span>{humanize(key)}{listField && <small>Separate items with commas</small>}{key === 'services' && <small>One per line: label | description</small>}</span>{longText ? <textarea value={displayValue(section, item, key)} onChange={(e) => changeField(key, e.target.value, index)} /> : key === 'status' ? <select value={item[key] || 'draft'} onChange={(e) => changeField(key, e.target.value, index)}><option value="draft">Draft</option><option value="published">Published</option></select> : <input value={displayValue(section, item, key)} onChange={(e) => changeField(key, e.target.value, index)} placeholder={humanize(key)} />}</label>; })}</div></article>)}</div>
            <button className="admin-add-entry" onClick={addItem}><span>＋</span> Add {selected.label.replace(/s$/, '')}</button>
          </>}</section></section>
      <div className="admin-bottom-bar"><p><span className="admin-status-dot"/> {message || 'All changes are ready to save.'}</p><div><button className="btn btn-secondary" onClick={() => void load()} disabled={busy}>Reload saved content</button><button className="btn btn-primary" onClick={() => void save()} disabled={busy}>{busy ? 'Saving…' : 'Save changes ↗'}</button></div></div>
    </>}
    {!authenticated && <p role="status" className="admin-auth-message">{message}</p>}
  </main>;
}
