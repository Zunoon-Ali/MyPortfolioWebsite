'use client';

import { useEffect, useMemo, useState } from 'react';
import { PORTFOLIO_DATA } from '../../src/data/portfolioData';
import { DEFAULT_SECTION_SETTINGS, SECTION_REGISTRY, type PortfolioSection } from '../../src/data/sectionRegistry';
import { BackToTop } from '../../src/components/BackToTop';
import { ProjectMediaEditor } from './project-media-editor';
import { VisualSettingsEditor } from './visual-settings-editor';
import { DEFAULT_VISUAL_SETTINGS } from '../../src/data/visualSettings';

type AuthMode = 'login' | 'otp' | 'forgot' | 'reset';
type Content = Record<string, any>;
const SECTIONS = [
  { id: 'dashboard', label: 'Dashboard', key: 'dashboard', kind: 'dashboard' },
  { id: 'sectionSettings', label: 'Sections & templates', key: 'sections', kind: 'sections' },
  { id: 'visualSettings', label: 'Visual design', key: 'theme', kind: 'design' },
  { id: 'profile', label: 'Profile', key: 'profile', kind: 'object' },
  { id: 'projects', label: 'Featured work', key: 'projects', kind: 'list' },
  { id: 'otherProjects', label: 'Other projects', key: 'otherProjects', kind: 'list' },
  { id: 'experience', label: 'Experience', key: 'experience', kind: 'list' },
  { id: 'education', label: 'Education', key: 'education', kind: 'list' },
  { id: 'credentials', label: 'Credentials & documents', key: 'credentials', kind: 'list' },
  { id: 'capabilities', label: 'Capabilities', key: 'capabilities', kind: 'list' },
  { id: 'techStack', label: 'Technology', key: 'techStack', kind: 'list' },
  { id: 'services', label: 'Services', key: 'services', kind: 'list' },
  { id: 'developmentApproach', label: 'Process', key: 'developmentApproach', kind: 'list' },
  { id: 'testimonials', label: 'Testimonials', key: 'testimonials', kind: 'list' },
  { id: 'faqs', label: 'FAQs', key: 'faqs', kind: 'list' },
  { id: 'blogPosts', label: 'Journal', key: 'blogPosts', kind: 'list' },
  { id: 'navigation', label: 'Navigation', key: 'navigation', kind: 'list' },
  { id: 'seo', label: 'SEO settings', key: 'seo', kind: 'object' },
  { id: 'media', label: 'Media library', key: 'mediaAssets', kind: 'media' },
] as const;

const defaults: Content = {
  theme: DEFAULT_VISUAL_SETTINGS,
  profile: PORTFOLIO_DATA.personalInfo,
  projects: PORTFOLIO_DATA.featuredProjects,
  otherProjects: PORTFOLIO_DATA.otherProjects,
  experience: PORTFOLIO_DATA.experience ?? [],
  education: PORTFOLIO_DATA.education ?? [],
  credentials: PORTFOLIO_DATA.credentials,
  capabilities: PORTFOLIO_DATA.capabilities,
  techStack: PORTFOLIO_DATA.techStack,
  services: PORTFOLIO_DATA.whatICanBuild,
  developmentApproach: PORTFOLIO_DATA.developmentApproach,
  testimonials: PORTFOLIO_DATA.testimonials ?? [],
  faqs: PORTFOLIO_DATA.faqs ?? [],
  blogPosts: [], navigation: PORTFOLIO_DATA.navigation ?? [],
  sections: DEFAULT_SECTION_SETTINGS,
  mediaAssets: [
    { key: 'portrait-editorial', url: '/assets/zunoon-editorial.jpeg', alt: 'Zunoon Ali in a dark shirt in a warmly lit studio', type: 'image/jpeg' },
    { key: 'portrait-casual', url: '/assets/zunoon-casual.png', alt: 'Zunoon Ali wearing a black casual shirt', type: 'image/png' },
    { key: 'portrait-blazer', url: '/assets/zunoon-blazer.jpeg', alt: 'Zunoon Ali in a dark blazer', type: 'image/jpeg' },
    { key: 'brand-mark', url: '/assets/logo.png', alt: 'Zunoon Ali portfolio mark', type: 'image/png' },
  ],
  seo: { title: 'Zunoon Ali® — Full Stack Software Developer', description: 'Thoughtful web platforms and business systems, engineered from Karachi, Pakistan.', canonical: 'https://portfolio-zunoon.vercel.app/', ogImage: '/assets/zunoon-editorial.jpeg', robots: 'index, follow' },
};

const fieldsBySection: Record<string, string[]> = {
  profile: ['name', 'tagline', 'shortRole', 'location', 'email', 'phone', 'statement', 'availability', 'statusNote', 'whatsappUrl', 'githubUrl', 'linkedinUrl', 'fiverrUrl'],
  projects: ['title', 'subtitle', 'category', 'badge', 'role', 'clientProblem', 'solutionDelivered', 'architectureHighlight', 'coverImage', 'coverVideo', 'liveUrl', 'githubUrl', 'techStack', 'keyFeatures', 'gallery', 'status'],
  otherProjects: ['title', 'description', 'tech', 'image', 'video', 'link', 'githubUrl'], experience: ['role', 'place', 'dates', 'summary', 'technologies'],
  education: ['degree', 'institution', 'dates', 'expectedGraduation', 'summary'], capabilities: ['title', 'tagline', 'description', 'points', 'tech'],
  credentials: ['id', 'title', 'category', 'issuer', 'date', 'description', 'file', 'backFile', 'previewImage', 'status'],
  techStack: ['name', 'category', 'level', 'description', 'badge'], services: ['title', 'tagline', 'icon', 'supportingTech', 'services'],
  developmentApproach: ['step', 'phase', 'title', 'description', 'deliverable'], testimonials: ['name', 'role', 'company', 'quote', 'image'],
  faqs: ['question', 'answer'], blogPosts: ['title', 'slug', 'excerpt', 'coverImage', 'body', 'status'], navigation: ['label', 'href'],
  seo: ['title', 'description', 'canonical', 'ogImage', 'robots'],
};

const humanize = (key: string) => key.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase());
const blankFor = (section: string) => Object.fromEntries((fieldsBySection[section] ?? []).map((key) => [key, key === 'status' ? 'draft' : '']));
const splitText = (value: unknown) => Array.isArray(value) ? value.join(', ') : String(value ?? '');
const displayValue = (section: string, item: Content, key: string) => section === 'services' && key === 'services'
  ? (Array.isArray(item[key]) ? item[key].map((service: Content) => `${service.label ?? ''} | ${service.description ?? ''}`).join('\n') : '')
  : splitText(item[key]);

export default function AdminEditor() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState(''); const [newPassword, setNewPassword] = useState('');
  const [content, setContent] = useState<Content>(defaults); const [section, setSection] = useState('dashboard');
  const [authenticated, setAuthenticated] = useState(false); const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(''); const [advanced, setAdvanced] = useState(false); const [raw, setRaw] = useState('');
  const [uploading, setUploading] = useState(false);
  const [mediaAlt, setMediaAlt] = useState('');
  const selected = SECTIONS.find((item) => item.id === section)!;
  const items = useMemo(() => Array.isArray(content[selected.key]) ? content[selected.key] : [], [content, selected.key]);

  useEffect(() => {
    const saved = window.localStorage.getItem('zunoon-theme');
    if (saved === 'light' || saved === 'dark') setTheme(saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    window.localStorage.setItem('zunoon-theme', next);
    setTheme(next);
  };

  useEffect(() => {
    const url = new URL(window.location.href);
    const error = url.searchParams.get('error');
    if (!error) return;

    const messages: Record<string, string> = {
      google_cancelled: 'Google sign-in was cancelled. Try again or use email and password.',
      google_not_configured: 'Google sign-in is missing its server configuration.',
      google_token_failed: 'Google sign-in could not exchange the code. Check the exact authorized redirect URI in Google Cloud Console.',
      google_no_token: 'Google did not return an access token. Try the sign-in again.',
      google_unverified_email: 'Google did not return a verified email address.',
      unauthorized_email: 'This Google account is not approved for the portfolio CMS.',
    };
    setMessage(messages[error] || 'Google sign-in did not complete. Try again or use email and password.');
    url.searchParams.delete('error');
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
  }, []);

  const load = async () => {
    setBusy(true);
    try {
      const response = await fetch('/api/admin/content');
      if (!response.ok) { setMessage('Sign in first to load the saved content.'); setAuthenticated(false); return false; }
      const saved = await response.json();
      const savedMedia: Content[] = Array.isArray(saved.mediaAssets) ? saved.mediaAssets : [];
      const mediaByUrl = new Map([...defaults.mediaAssets, ...savedMedia].map((asset: Content) => [asset.url, asset]));
      setContent({ ...defaults, ...saved, profile: { ...defaults.profile, ...(saved.profile ?? {}) }, mediaAssets: [...mediaByUrl.values()], sections: Array.isArray(saved.sections) ? saved.sections : DEFAULT_SECTION_SETTINGS });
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
  const toggleItemVisibility = (index: number) => setContent((current) => ({ ...current, [selected.key]: current[selected.key].map((item: Content, i: number) => i === index ? { ...item, status: item.status === 'draft' ? 'published' : 'draft' } : item) }));
  const addItem = () => setContent((current) => ({ ...current, [selected.key]: [...(current[selected.key] ?? []), blankFor(selected.id)] }));
  const updateSection = (id: string, update: Partial<PortfolioSection>) => setContent((current) => ({ ...current, sections: (current.sections ?? DEFAULT_SECTION_SETTINGS).map((entry: PortfolioSection) => entry.id === id ? { ...entry, ...update } : entry) }));
  const moveSection = (index: number, direction: -1 | 1) => setContent((current) => {
    const list = [...(current.sections ?? DEFAULT_SECTION_SETTINGS)]; const next = index + direction;
    if (next < 0 || next >= list.length) return current;
    [list[index], list[next]] = [list[next], list[index]];
    return { ...current, sections: list.map((entry, order) => ({ ...entry, displayOrder: order })) };
  });
  const uploadMedia = async (file?: File, alt = '') => {
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData(); form.set('file', file); form.set('alt', alt);
        if (file.type.startsWith('image/')) {
          try { const image = await createImageBitmap(file); form.set('width', String(image.width)); form.set('height', String(image.height)); image.close(); } catch { throw new Error('The image could not be decoded. Choose a valid image file.'); }
        }
      const response = await fetch('/api/admin/media', { method: 'POST', body: form });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Upload failed. Check the private storage configuration.');
      setContent((current) => ({ ...current, mediaAssets: [data.asset, ...(current.mediaAssets ?? [])] }));
        setMessage('Media uploaded. Add it to a project, then save changes.');
        return data.asset as Content;
      } catch (error) { setMessage(error instanceof Error ? error.message : 'Media upload failed.'); }
    finally { setUploading(false); }
  };
  const setMediaField = (name: string, value: string, index: number) => setContent((current) => ({ ...current, mediaAssets: current.mediaAssets.map((asset: Content, position: number) => position === index ? { ...asset, [name]: value } : asset) }));

  return <main className="editorial-page admin-page" data-authenticated={authenticated} data-theme={theme}>
    <div className="admin-topline"><a href="/" className="back-link">← Portfolio</a><span className="label">Private content studio</span><button type="button" className="admin-theme-toggle" onClick={toggleTheme} aria-label="Toggle dashboard color theme">{theme === 'dark' ? 'Light mode' : 'Dark mode'}</button></div>
    <div className="admin-heading"><div><p className="label">ZUNOON ALI / CONTENT MANAGEMENT</p><h1>Portfolio <span>CMS.</span></h1></div><p>Manage the content visitors see on your portfolio. Changes are saved to the site database.</p></div>
    {!authenticated ? <section className="admin-auth-panel"><div><p className="label">SECURE ACCESS</p><h2>{mode === 'login' ? 'Welcome back.' : mode === 'otp' ? 'Verify it’s you.' : mode === 'forgot' ? 'Reset your password.' : 'Choose a new password.'}</h2><p>Sign in to edit projects, profile details, experience and journal posts.</p></div>
      <div className="admin-auth-controls">
        {mode === 'login' && <><label>Email<input type="email" placeholder="Your admin email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" /></label><label>Password<div className="admin-password-field"><input type={showPassword ? 'text' : 'password'} placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" onKeyDown={(e) => e.key === 'Enter' && void login()} /><button type="button" className="admin-password-toggle" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></div></label><button className="btn btn-primary" disabled={busy} onClick={() => void login()}>{busy ? 'Signing in…' : 'Sign in'}</button><a className="btn btn-secondary" href="/api/admin/google">Continue with Google ↗</a><button className="admin-text-button" onClick={() => setMode('forgot')}>Forgot password?</button><button className="admin-text-button" disabled={busy} onClick={() => void load()}>Already signed in? Load CMS</button></>}
        {mode === 'otp' && <><label>Verification code<input inputMode="numeric" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="6-digit code" /></label><button className="btn btn-primary" disabled={busy} onClick={() => void verifyOtp()}>Verify code</button><button className="admin-text-button" onClick={() => setMode('login')}>Back to sign in</button></>}
        {mode === 'forgot' && <><label>Admin email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your admin email" /></label><button className="btn btn-primary" disabled={busy} onClick={() => void requestReset()}>Send reset code</button><button className="admin-text-button" onClick={() => setMode('login')}>Back to sign in</button></>}
        {mode === 'reset' && <><label>Reset code<input inputMode="numeric" value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="6-digit code" /></label><label>New password<input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="At least 8 characters" /></label><button className="btn btn-primary" disabled={busy} onClick={() => void confirmReset()}>Update password</button><button className="admin-text-button" onClick={() => setMode('login')}>Back to sign in</button></>}
      </div></section> : <>
      <section className="admin-workspace"><aside className="admin-sidebar"><label className="admin-mobile-nav">Content module<select value={section} onChange={(event) => { setSection(event.target.value); setAdvanced(false); }}>{SECTIONS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label><div className="admin-sidebar-title"><span>CONTENT</span><span>{SECTIONS.length}</span></div>{SECTIONS.map((item) => <button key={item.id} className={section === item.id ? 'active' : ''} onClick={() => { setSection(item.id); setAdvanced(false); }}><span>{item.label}</span><small>{item.kind === 'list' ? (content[item.key]?.length ?? 0) : item.kind === 'sections' ? 'Manage' : 'Edit'}</small></button>)}<div className="admin-sidebar-foot"><span className="admin-status-dot"/> Connected to portfolio CMS</div></aside>
        <section className="admin-content-panel"><div className="admin-panel-heading"><div><p className="label">CONTENT / {selected.id.toUpperCase()}</p><h2>{selected.label}</h2></div><div className="admin-panel-actions">{!['dashboard','sectionSettings','visualSettings','media'].includes(section) && <button className="btn btn-secondary" onClick={() => { setRaw(JSON.stringify(content, null, 2)); setAdvanced((value) => !value); }}>{advanced ? 'Visual editor' : 'Advanced JSON'}</button>}<button className="btn btn-primary" onClick={() => void save()} disabled={busy}>{busy ? 'Saving…' : 'Save changes ↗'}</button></div></div>
          <datalist id="portfolio-media-options">{(content.mediaAssets ?? []).map((asset: Content) => <option key={asset.key ?? asset.url} value={asset.url}>{asset.alt}</option>)}</datalist>
          {section === 'dashboard' ? <div className="admin-dashboard"><div className="admin-welcome"><p className="label">CONTENT STUDIO / OVERVIEW</p><h3>Good work starts<br/><span>with a clear system.</span></h3><p>Choose a module to update your portfolio. Changes go live after you save and the site revalidates.</p></div><div className="admin-dashboard-stats">{SECTIONS.filter((item) => item.kind === 'list').slice(0, 6).map((item) => <button key={item.id} onClick={() => setSection(item.id)}><span>{item.label}</span><strong>{(content[item.key] ?? []).length}</strong><small>Manage collection ↗</small></button>)}</div><div className="admin-dashboard-tip"><span>↗</span><p>Section templates change the public layout while keeping your content intact. Use Preview before saving the selection.</p></div></div>
          : section === 'visualSettings' ? <VisualSettingsEditor value={content.theme} onChange={(theme) => setContent((current) => ({ ...current, theme }))} /> : section === 'sectionSettings' ? <div className="admin-section-list">{(content.sections ?? DEFAULT_SECTION_SETTINGS).map((entry: PortfolioSection, index: number) => { const definition = SECTION_REGISTRY.find((item) => item.id === entry.id)!; const template = definition.templates.find((item) => item.id === entry.template) ?? definition.templates[0]; return <article className={`admin-section-card ${entry.visible ? '' : 'is-disabled'}`} key={entry.id}><div className="admin-section-card-top"><div><span className="label">SECTION / {String(index + 1).padStart(2, '0')}</span><h3>{entry.label}</h3><p>{definition.description}</p></div><label className="admin-switch"><input type="checkbox" checked={entry.visible} onChange={(e) => updateSection(entry.id, { visible: e.target.checked })}/><span>{entry.visible ? 'Visible' : 'Hidden'}</span></label></div><div className="admin-section-controls"><label>Template<select value={entry.template} onChange={(e) => updateSection(entry.id, { template: e.target.value })}>{definition.templates.map((option) => <option value={option.id} key={option.id}>{option.label}</option>)}</select></label><label>Background<select value={entry.background} onChange={(e) => updateSection(entry.id, { background: e.target.value as PortfolioSection['background'] })}>{['navy','ivory','brown','blue','maroon'].map((color) => <option key={color} value={color}>{({ navy: 'Ink', ivory: 'Soft surface', brown: 'Raised surface', blue: 'Light surface', maroon: 'Deep surface' } as Record<string, string>)[color]}</option>)}</select></label><label>Accent<input type="color" value={entry.accent} onChange={(e) => updateSection(entry.id, { accent: e.target.value })}/></label><label>Motion<select value={entry.animationPreset} onChange={(e) => updateSection(entry.id, { animationPreset: e.target.value as PortfolioSection['animationPreset'] })}>{['reveal','parallax','subtle','none'].map((preset) => <option key={preset} value={preset}>{humanize(preset)}</option>)}</select></label><div className="admin-order-actions"><button onClick={() => moveSection(index,-1)} disabled={index===0} aria-label={`Move ${entry.label} up`}>↑</button><button onClick={() => moveSection(index,1)} disabled={index===content.sections.length-1} aria-label={`Move ${entry.label} down`}>↓</button></div></div><div className="admin-template-preview" data-background={entry.background} style={{'--cms-accent':entry.accent} as React.CSSProperties}><span>{template.label}</span><strong>{entry.label}</strong><small>{template.note}</small><i/></div></article>; })}</div>
          : section === 'media' ? <div className="admin-media-library"><div className="admin-media-upload"><div><p className="label">MEDIA / LIBRARY</p><h3>Add project media or documents</h3><p>Images, MP4, WebM and PDFs use configured S3 storage. Videos up to 4 MB. Use a hosted HTTPS URL for larger files.</p><label className="admin-field">Accessible description<input value={mediaAlt} onChange={(e)=>setMediaAlt(e.target.value)} placeholder="Describe this file"/></label></div><label className="btn btn-primary">{uploading ? 'Uploading…' : 'Choose file'}<input type="file" accept="image/jpeg,image/png,image/webp,application/pdf,video/mp4,video/webm" disabled={uploading} onChange={(e) => { const file=e.target.files?.[0]; void uploadMedia(file,mediaAlt); e.currentTarget.value=''; }} hidden/></label></div><div className="admin-media-grid">{(content.mediaAssets ?? []).map((asset: Content,index:number)=><article key={asset.key ?? asset.url} className="admin-media-card">{asset.type?.startsWith('video/') ? <video src={asset.url} controls playsInline preload="metadata"/> : asset.type === 'application/pdf' ? <a className="admin-pdf-tile" href={asset.url} target="_blank" rel="noreferrer">PDF</a> : <img src={asset.url} alt={asset.alt ?? ''}/>}<label>Alt text / description<input value={asset.alt ?? ''} onChange={(e)=>setMediaField('alt',e.target.value,index)}/></label><code>{asset.url}</code><button className="btn btn-secondary" onClick={()=>void navigator.clipboard?.writeText(asset.url).then(()=>setMessage('File URL copied.'))}>Copy file URL</button></article>)}{!content.mediaAssets?.length && <p className="admin-empty">Uploaded images and documents will appear here.</p>}</div></div>
          : advanced ? <div className="admin-advanced"><p>Advanced mode edits the same saved content as the visual editor.</p><textarea className="admin-editor" spellCheck={false} value={raw} onChange={(e) => setRaw(e.target.value)} /><button className="btn btn-secondary" onClick={() => { try { const parsed = JSON.parse(raw); if (!parsed || Array.isArray(parsed) || typeof parsed !== 'object') throw new Error(); setContent(parsed); setAdvanced(false); setMessage('JSON applied to the editor. Save to publish it.'); } catch { setMessage('JSON must be a valid object before applying.'); } }}>Apply JSON</button></div> : selected.kind === 'object' ? <div className="admin-fields-grid">{(fieldsBySection[section] ?? Object.keys(content[selected.key] ?? {})).map((key) => <label className="admin-field" key={key}><span>{humanize(key)}</span>{key === 'statement' || key === 'description' ? <textarea value={splitText(content[selected.key]?.[key])} onChange={(e) => changeField(key, e.target.value)} /> : <input list={['ogImage','image'].includes(key)?'portfolio-media-options':undefined} value={splitText(content[selected.key]?.[key])} onChange={(e) => changeField(key, e.target.value)} placeholder={`Enter ${humanize(key).toLowerCase()}`} />}</label>)}</div> : <>
            {items.length === 0 && <div className="admin-empty"><span>↗</span><h3>No {selected.label.toLowerCase()} yet</h3><p>Add an item below; it will appear here as a draft until published.</p></div>}
            <div className="admin-entry-list">{items.map((item: Content, index: number) => <article className={`admin-entry-card ${item.status === 'draft' ? 'is-draft' : ''}`} key={`${section}-${index}`}><div className="admin-entry-top"><span>ENTRY / {String(index + 1).padStart(2, '0')} · {item.status === 'draft' ? 'DRAFT' : 'PUBLISHED'}</span><button onClick={() => toggleItemVisibility(index)} aria-label={item.status === 'draft' ? 'Publish entry' : 'Set entry to draft'}>{item.status === 'draft' ? 'Publish ↗' : 'Set draft'}</button></div><div className="admin-fields-grid">{(fieldsBySection[section] ?? Object.keys(item)).map((key) => { const longText = ['description', 'summary', 'clientProblem', 'solutionDelivered', 'architectureHighlight', 'quote', 'answer', 'body', 'excerpt', 'tagline', 'services'].includes(key); const listField = ['techStack', 'keyFeatures', 'gallery', 'tech', 'technologies', 'points', 'supportingTech'].includes(key); return <label className={`admin-field ${longText ? 'wide' : ''}`} key={key}><span>{humanize(key)}{listField && <small>Separate items with commas</small>}{key === 'services' && <small>One per line: label | description</small>}</span>{longText ? <textarea value={displayValue(section, item, key)} onChange={(e) => changeField(key, e.target.value, index)} /> : key === 'status' ? <select value={item[key] || 'draft'} onChange={(e) => changeField(key, e.target.value, index)}><option value="draft">Draft</option><option value="published">Published</option></select> : <input list={['coverImage','coverVideo','ogImage','image','video','file','backFile','previewImage'].includes(key)?'portfolio-media-options':undefined} value={displayValue(section, item, key)} onChange={(e) => changeField(key, e.target.value, index)} placeholder={humanize(key)} />}</label>; })}</div>{['projects','otherProjects'].includes(section) && <ProjectMediaEditor featured={section === 'projects'} item={item} busy={uploading} upload={uploadMedia} onChange={(key, value) => changeField(key, value, index)} />}{section === 'credentials' && item.file && <div className="credential-admin-links"><a href={item.file} target="_blank" rel="noreferrer">Preview current file ↗</a><a href={item.file} download>Download current file ↓</a>{item.backFile && <><a href={item.backFile} target="_blank" rel="noreferrer">Preview reverse side ↗</a><a href={item.backFile} download>Download reverse side ↓</a></>}</div>}</article>)}</div>
            <button className="admin-add-entry" onClick={addItem}><span>＋</span> Add {selected.label.replace(/s$/, '')}</button>
          </>}</section></section>
      <div className="admin-bottom-bar"><p><span className="admin-status-dot"/> {message || 'All changes are ready to save.'}</p><div><button className="btn btn-secondary" onClick={() => void load()} disabled={busy}>Reload saved content</button><button className="btn btn-primary" onClick={() => void save()} disabled={busy}>{busy ? 'Saving…' : 'Save changes ↗'}</button></div></div>
    </>}
    {!authenticated && <p role="status" className="admin-auth-message">{message}</p>}
    <BackToTop />
  </main>;
}
