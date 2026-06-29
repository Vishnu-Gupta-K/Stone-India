import React, { useEffect, useState } from 'react';

function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    const t = setTimeout(() => document.querySelectorAll('.rv,.rv-l,.rv-r,.rv-scale').forEach(el => obs.observe(el)), 50);
    return () => { clearTimeout(t); obs.disconnect(); };
  }, []);
}

const jobs = [
  { role: 'Senior Electrochemist',     dept: 'R&D',           loc: 'Hyderabad',    type: 'Full-time', exp: '5+ Yrs Exp', salary: '₹18L - ₹25L PA', desc: 'Design next-gen solid-state & high-density NMC cell chemistries and supervise pilot production.' },
  { role: 'BMS Software Engineer',     dept: 'Engineering',   loc: 'Hyderabad',  type: 'Full-time', exp: '3+ Yrs Exp', salary: '₹12L - ₹18L PA', desc: 'Develop low-level C firmware and safety layers for our 16-layer smart Battery Management Systems.' },
  { role: 'Thermal Systems Engineer',  dept: 'Engineering',   loc: 'Hyderabad',  type: 'Full-time', exp: '4+ Yrs Exp', salary: '₹14L - ₹20L PA', desc: 'Model and design liquid cooling and phase-change material composite thermal architectures.' },
  { role: 'Predictive Battery Diagnostics Engineer', dept: 'R&D', loc: 'Hyderabad', type: 'Full-time', exp: '2+ Yrs Exp', salary: '₹15L - ₹22L PA', desc: 'Build cloud-based statistical and machine-learning models to predict cell degradation, SOC/SOH, and prevent thermal runaway.' },
  { role: 'Fleet Sales Manager',       dept: 'Sales',         loc: 'Pan-India', type: 'Full-time', exp: '6+ Yrs Exp', salary: '₹16L - ₹24L PA', desc: 'Drive key account acquisition with commercial fleet operators and EV vehicle OEMs across India.' },
  { role: 'Quality Assurance Engineer',dept: 'Manufacturing', loc: 'Hyderabad',  type: 'Full-time', exp: '3+ Yrs Exp', salary: '₹10L - ₹15L PA', desc: 'Manage QA protocols for automated cell sorting, assembly lines, and high-precision dry rooms.' },
];

const perks = [
  { icon: 'fas fa-rupee-sign',     color: 'blue',   title: 'Competitive Pay',  desc: 'Industry-leading compensation with performance bonuses and ESOPs for senior roles.' },
  { icon: 'fas fa-graduation-cap', color: 'purple', title: 'Learning Budget',  desc: '₹1 lakh annual learning budget for courses, conferences and certifications.' },
  { icon: 'fas fa-heartbeat',      color: 'cyan',   title: 'Health Coverage',  desc: 'Full medical, dental and vision coverage for you and your entire family from day one.' },
  { icon: 'fas fa-home',           color: 'blue',   title: 'Flexible Work',    desc: 'Hybrid model — remote-friendly for non-lab roles. WFH Wednesdays for all teams.' },
];

const colorMap = {
  blue:   { bg: 'var(--blue-dim)',   border: 'var(--border-2)',          text: 'var(--blue-light)' },
  cyan:   { bg: 'var(--cyan-dim)',   border: 'rgba(6,182,212,.2)',        text: 'var(--cyan-light)' },
  purple: { bg: 'var(--purple-dim)', border: 'rgba(139,92,246,.2)',       text: 'var(--purple)' },
};

/* ─── Reusable styled form field ─── */
function Field({ label, required, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{
        fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-3)',
        textTransform: 'uppercase', letterSpacing: '0.9px', margin: 0,
      }}>
        {label}{required && <span style={{ color: 'var(--rose)', marginLeft: '3px' }}>*</span>}
      </label>
      {children}
    </div>
  );
}

/* ─── Section divider inside modal ─── */
function SectionHeading({ icon, children }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      padding: '10px 0 14px',
      borderBottom: '1px solid var(--border-0)',
      marginBottom: '20px',
    }}>
      <span style={{
        width: '32px', height: '32px', borderRadius: '8px',
        background: 'var(--blue-dim)', border: '1px solid var(--border-2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--blue-light)', fontSize: '0.85rem', flexShrink: 0,
      }}>
        <i className={icon} />
      </span>
      <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-1)' }}>{children}</span>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid var(--border-1)',
  color: 'var(--text-1)',
  fontFamily: 'var(--font-body)',
  fontSize: '0.88rem',
  padding: '11px 14px',
  borderRadius: '10px',
  outline: 'none',
  transition: 'border-color 0.2s, box-shadow 0.2s',
};

function StyledInput(props) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      style={{
        ...inputStyle,
        borderColor: focused ? 'var(--blue)' : 'var(--border-1)',
        boxShadow: focused ? '0 0 0 3px rgba(59,130,246,0.13)' : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function StyledTextarea(props) {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      {...props}
      style={{
        ...inputStyle,
        resize: 'vertical',
        minHeight: '80px',
        borderColor: focused ? 'var(--blue)' : 'var(--border-1)',
        boxShadow: focused ? '0 0 0 3px rgba(59,130,246,0.13)' : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function StyledSelect({ children, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      {...props}
      style={{
        ...inputStyle,
        cursor: 'pointer',
        borderColor: focused ? 'var(--blue)' : 'var(--border-1)',
        boxShadow: focused ? '0 0 0 3px rgba(59,130,246,0.13)' : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {children}
    </select>
  );
}

function FileInput({ label, name, required }) {
  const [fileName, setFileName] = useState('');
  return (
    <Field label={label} required={required}>
      <label
        htmlFor={name}
        style={{
          display: 'flex', alignItems: 'center', gap: '10px',
          background: 'rgba(255,255,255,0.03)',
          border: '1px dashed var(--border-1)',
          borderRadius: '10px',
          padding: '10px 14px',
          cursor: 'pointer',
          transition: 'border-color 0.2s',
          margin: 0,
          textTransform: 'none',
          letterSpacing: 0,
          fontSize: '0.85rem',
          color: fileName ? 'var(--text-2)' : 'var(--text-4)',
          fontWeight: 500,
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--blue)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-1)'}
      >
        <i className="fas fa-cloud-upload-alt" style={{ color: 'var(--blue-light)', fontSize: '1rem' }} />
        {fileName || 'Click to upload (.pdf, .doc, .docx)'}
      </label>
      <input
        id={name}
        name={name}
        type="file"
        accept=".pdf,.doc,.docx"
        required={required}
        style={{ display: 'none' }}
        onChange={e => setFileName(e.target.files[0]?.name || '')}
      />
    </Field>
  );
}

/* ── Grid helper for 2-col form layout ── */
function Grid2({ children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
      {children}
    </div>
  );
}

export default function Careers() {
  useScrollReveal();

  const [selectedJob, setSelectedJob] = useState(null);
  const [candidateType, setCandidateType] = useState('Fresher');
  const [status, setStatus] = useState(null);   // null | 'ok' | 'err' | 'loading'

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setStatus(null);
    setCandidateType('Fresher');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedJob(null);
    document.body.style.overflow = 'auto';
  };

  const submitApplication = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    formData.append('appliedRole', selectedJob.role);
    formData.set('candidateType', candidateType);

    setStatus('loading');

    try {
      const res = await fetch('/api/apply', { method: 'POST', body: formData });
      if (res.ok) {
        setStatus('ok');
        form.reset();
        setTimeout(closeModal, 3500);
      } else throw new Error();
    } catch {
      setStatus('err');
    }
  };

  const isBusy = status === 'loading' || status === 'ok';

  return (
    <div style={{ background: 'var(--bg-0)', paddingTop: '68px', minHeight: '100vh' }}>

      {/* ── Hero ── */}
      <section className="page-hero">
        <div className="container rv">
          <div className="section-label"><i className="fas fa-briefcase" /> Careers</div>
          <h1 className="section-title">Build the <span className="grad-text">Future of Energy</span><br />with Us</h1>
          <p className="section-subtitle" style={{ margin: '0 auto var(--space-6)' }}>
            We're hiring engineers, electrochemists, data scientists and business professionals passionate about clean energy.
            Join 240+ world-class professionals shaping India's EV revolution.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#openings" className="btn btn-primary btn-lg"><i className="fas fa-search" /> View Open Positions</a>
            <a href="mailto:careers@stoneindia.com" className="btn btn-outline btn-lg"><i className="fas fa-envelope" /> Send Your CV</a>
          </div>
        </div>
      </section>

      {/* ── Perks ── */}
      <section className="section" style={{ background: 'var(--bg-1)', borderTop: '1px solid var(--border-0)' }}>
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-star" /> Why Stone India</div>
            <h2 className="section-title">Benefits &amp; <span className="grad-text">Culture</span></h2>
          </div>
          <div className="grid-4">
            {perks.map((p, i) => {
              const c = colorMap[p.color];
              return (
                <div key={i} className="card rv" style={{ transitionDelay: `${i * 0.1}s` }}>
                  <div style={{
                    width: '52px', height: '52px', borderRadius: 'var(--r-md)',
                    background: c.bg, border: `1px solid ${c.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: c.text, fontSize: '1.2rem', marginBottom: 'var(--space-4)',
                  }}>
                    <i className={p.icon} />
                  </div>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 'var(--space-3)', color: 'var(--text-1)' }}>{p.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-3)', lineHeight: 1.75 }}>{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Open Positions ── */}
      <section id="openings" className="section">
        <div className="container">
          <div className="text-center rv mb-7">
            <div className="section-label"><i className="fas fa-list" /> Open Roles</div>
            <h2 className="section-title">Current <span className="grad-text">Openings</span></h2>
          </div>

          <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {jobs.map((job, i) => (
              <div
                key={i}
                className="rv"
                style={{
                  background: 'var(--bg-card)', border: '1px solid var(--border-1)',
                  borderRadius: 'var(--r-lg)', padding: 'var(--space-5) var(--space-6)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  backdropFilter: 'blur(16px)', transition: 'all var(--t-mid)',
                  transitionDelay: `${i * 0.06}s`, flexWrap: 'wrap', gap: 'var(--space-4)',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border-2)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-1)'; e.currentTarget.style.transform = 'translateX(0)'; }}
              >
                <div style={{ flex: 1, minWidth: '280px' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-1)', marginBottom: '4px' }}>{job.role}</div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-3)', marginBottom: '10px', lineHeight: '1.5' }}>{job.desc}</p>
                  <div style={{ display: 'flex', gap: '12px 18px', flexWrap: 'wrap' }}>
                    {[
                      { icon: 'fas fa-layer-group', val: job.dept },
                      { icon: 'fas fa-map-marker-alt', val: job.loc },
                      { icon: 'fas fa-briefcase', val: job.type },
                      { icon: 'fas fa-history', val: job.exp },
                      { icon: 'fas fa-rupee-sign', val: job.salary }
                    ].map(({ icon, val }) => (
                      <span key={val} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.74rem', color: 'var(--text-4)', fontWeight: 500 }}>
                        <i className={icon} style={{ color: 'var(--blue-light)', fontSize: '0.7rem' }} /> {val}
                      </span>
                    ))}
                  </div>
                </div>
                <button onClick={() => handleApplyClick(job)} className="btn btn-ghost btn-sm">
                  <i className="fas fa-paper-plane" /> Apply Now
                </button>
              </div>
            ))}
          </div>

          <p className="rv" style={{ textAlign: 'center', color: 'var(--text-4)', marginTop: 'var(--space-6)', fontSize: '0.87rem' }}>
            Don't see a matching role? Email your CV to{' '}
            <a href="mailto:careers@stoneindia.com" style={{ color: 'var(--blue-light)', textDecoration: 'underline' }}>careers@stoneindia.com</a>
          </p>
        </div>
      </section>

      {/* ── Application Modal ── */}
      {selectedJob && (
        <div
          onClick={e => { if (e.target === e.currentTarget) closeModal(); }}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.65)',
            zIndex: 9999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '16px',
            backdropFilter: 'blur(6px)',
            animation: 'fadeIn 0.2s ease forwards',
          }}
        >
          <div style={{
            background: 'var(--bg-1)',
            border: '1px solid var(--border-1)',
            borderRadius: '20px',
            width: '100%',
            maxWidth: '680px',
            maxHeight: '92vh',
            overflowY: 'auto',
            position: 'relative',
            boxShadow: '0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
            animation: 'fadeUp 0.3s cubic-bezier(.22,1,.36,1) forwards',
          }}>

            {/* Header */}
            <div style={{
              padding: '20px 24px',
              borderBottom: '1px solid var(--border-0)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
              position: 'sticky', top: 0,
              background: 'var(--bg-1)',
              zIndex: 10,
              backdropFilter: 'blur(20px)',
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                  <span style={{
                    fontSize: '1.1rem',
                    background: 'var(--grad-primary)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>📋</span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0, color: 'var(--text-1)' }}>
                    Application Form
                  </h3>
                </div>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-4)' }}>
                  Applying for: <strong style={{ color: 'var(--blue-light)' }}>{selectedJob.role}</strong>
                  &nbsp;·&nbsp;{selectedJob.dept}&nbsp;·&nbsp;{selectedJob.loc}
                </p>
              </div>
              <button
                onClick={closeModal}
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--border-1)',
                  color: 'var(--text-3)',
                  fontSize: '1rem',
                  cursor: 'pointer',
                  width: '32px', height: '32px',
                  borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              >
                <i className="fas fa-times" />
              </button>
            </div>

            {/* Body */}
            <div style={{ padding: '24px' }}>
              <form onSubmit={submitApplication}>

                {/* Status banners */}
                {status === 'ok' && (
                  <div style={{
                    padding: '14px 18px', borderRadius: '10px', marginBottom: '20px',
                    background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.28)',
                    color: 'var(--emerald)', fontSize: '0.87rem', display: 'flex', alignItems: 'center', gap: '10px',
                  }}>
                    <i className="fas fa-check-circle" style={{ fontSize: '1.1rem' }} />
                    <span><strong>Application submitted!</strong> Our HR team will review your profile and contact you shortly.</span>
                  </div>
                )}
                {status === 'err' && (
                  <div style={{
                    padding: '14px 18px', borderRadius: '10px', marginBottom: '20px',
                    background: 'rgba(244,63,94,0.07)', border: '1px solid rgba(244,63,94,0.28)',
                    color: 'var(--rose)', fontSize: '0.87rem', display: 'flex', alignItems: 'center', gap: '10px',
                  }}>
                    <i className="fas fa-exclamation-circle" style={{ fontSize: '1.1rem' }} />
                    <span>Submission failed. Please email us at <a href="mailto:careers@stoneindia.com" style={{ color: 'var(--rose)', textDecoration: 'underline' }}>careers@stoneindia.com</a></span>
                  </div>
                )}

                {/* ── 👤 Personal Details ── */}
                <div style={{ marginBottom: '24px' }}>
                  <SectionHeading icon="fas fa-user">👤 Personal Details</SectionHeading>
                  <Grid2>
                    <Field label="Full Name" required>
                      <StyledInput name="fullName" type="text" placeholder="John Doe" required />
                    </Field>
                    <Field label="Email Address" required>
                      <StyledInput name="email" type="email" placeholder="john@example.com" required />
                    </Field>
                    <Field label="Phone Number" required>
                      <StyledInput name="phone" type="tel" placeholder="+91 98765 43210" required />
                    </Field>
                    <Field label="Current Location" required>
                      <StyledInput name="location" type="text" placeholder="City, State" required />
                    </Field>
                  </Grid2>
                </div>

                {/* ── 🎯 Candidate Type ── */}
                <div style={{ marginBottom: '24px' }}>
                  <SectionHeading icon="fas fa-user-tag">🎯 Candidate Type</SectionHeading>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    {['Fresher', 'Experienced'].map(type => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setCandidateType(type)}
                        style={{
                          flex: 1,
                          padding: '12px',
                          borderRadius: '10px',
                          border: `1.5px solid ${candidateType === type ? 'var(--blue)' : 'var(--border-1)'}`,
                          background: candidateType === type ? 'var(--blue-dim)' : 'rgba(255,255,255,0.03)',
                          color: candidateType === type ? 'var(--blue-light)' : 'var(--text-3)',
                          fontFamily: 'var(--font-body)',
                          fontWeight: 600,
                          fontSize: '0.88rem',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px',
                        }}
                      >
                        <i className={type === 'Fresher' ? 'fas fa-graduation-cap' : 'fas fa-briefcase'} />
                        {type}
                      </button>
                    ))}
                  </div>
                  {/* Hidden input so FormData has candidateType */}
                  <input type="hidden" name="candidateType" value={candidateType} />
                </div>

                {/* ── 🎓 Fresher Section ── */}
                {candidateType === 'Fresher' && (
                  <div style={{
                    marginBottom: '24px',
                    padding: '20px',
                    background: 'rgba(59,130,246,0.04)',
                    border: '1px solid var(--border-1)',
                    borderRadius: '14px',
                    animation: 'fadeUp 0.3s ease forwards',
                  }}>
                    <SectionHeading icon="fas fa-graduation-cap">🎓 For Freshers</SectionHeading>
                    <Grid2>
                      <Field label="Highest Qualification" required>
                        <StyledInput name="fresherQualification" type="text" placeholder="B.Tech, M.Sc, MBA…" required={candidateType === 'Fresher'} />
                      </Field>
                      <Field label="College / University Name" required>
                        <StyledInput name="fresherCollege" type="text" placeholder="University Name" required={candidateType === 'Fresher'} />
                      </Field>
                      <Field label="Year of Passing" required>
                        <StyledInput name="fresherYear" type="text" placeholder="e.g. 2024" required={candidateType === 'Fresher'} />
                      </Field>
                      <Field label="Percentage / CGPA" required>
                        <StyledInput name="fresherScore" type="text" placeholder="8.5 CGPA / 85%" required={candidateType === 'Fresher'} />
                      </Field>
                    </Grid2>
                    <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <Field label="Key Skills" required>
                        <StyledInput name="fresherSkills" type="text" placeholder="e.g. Python, SQL, React, AutoCAD" required={candidateType === 'Fresher'} />
                      </Field>
                      <Field label="Internship Experience (if any)">
                        <StyledTextarea name="fresherInternships" rows="3" placeholder="Briefly describe any internships you've done…" />
                      </Field>
                      <Field label="Projects">
                        <StyledTextarea name="fresherProjects" rows="3" placeholder="Describe your key academic or personal projects…" />
                      </Field>
                    </div>
                  </div>
                )}

                {/* ── 💼 Experienced Section ── */}
                {candidateType === 'Experienced' && (
                  <div style={{
                    marginBottom: '24px',
                    padding: '20px',
                    background: 'rgba(139,92,246,0.04)',
                    border: '1px solid var(--border-1)',
                    borderRadius: '14px',
                    animation: 'fadeUp 0.3s ease forwards',
                  }}>
                    <SectionHeading icon="fas fa-briefcase">💼 For Experienced Candidates</SectionHeading>
                    <Grid2>
                      <Field label="Total Years of Experience" required>
                        <StyledInput name="expTotal" type="text" placeholder="e.g. 3.5 years" required={candidateType === 'Experienced'} />
                      </Field>
                      <Field label="Current Company Name" required>
                        <StyledInput name="expCompany" type="text" placeholder="Current Employer" required={candidateType === 'Experienced'} />
                      </Field>
                      <Field label="Current Job Role" required>
                        <StyledInput name="expRole" type="text" placeholder="e.g. Software Engineer" required={candidateType === 'Experienced'} />
                      </Field>
                      <Field label="Notice Period" required>
                        <StyledInput name="expNotice" type="text" placeholder="30 / 60 / 90 Days" required={candidateType === 'Experienced'} />
                      </Field>
                      <Field label="Current Salary (Optional)">
                        <StyledInput name="expCurrentCtc" type="text" placeholder="e.g. ₹8 LPA" />
                      </Field>
                      <Field label="Expected Salary" required>
                        <StyledInput name="expExpectedCtc" type="text" placeholder="e.g. ₹12 LPA" required={candidateType === 'Experienced'} />
                      </Field>
                    </Grid2>
                    <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      <Field label="Key Skills / Technologies" required>
                        <StyledInput name="expSkills" type="text" placeholder="e.g. Node.js, Electrochemistry, Hardware Design" required={candidateType === 'Experienced'} />
                      </Field>
                      <Field label="Previous Companies (Optional)">
                        <StyledTextarea name="expPrev" rows="2" placeholder="List any previous employers (optional)…" />
                      </Field>
                    </div>
                  </div>
                )}

                {/* ── 📎 Documents Upload ── */}
                <div style={{ marginBottom: '24px' }}>
                  <SectionHeading icon="fas fa-paperclip">📎 Documents Upload</SectionHeading>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <FileInput label="Upload Resume" name="resume" required />
                    <FileInput label="Upload Cover Letter (Optional)" name="coverLetter" required={false} />
                  </div>
                </div>

                {/* ── Submit ── */}
                <div>
                  <button
                    type="submit"
                    disabled={isBusy}
                    style={{
                      width: '100%',
                      padding: '15px',
                      borderRadius: '12px',
                      background: status === 'ok'
                        ? 'rgba(16,185,129,0.18)'
                        : 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                      border: status === 'ok' ? '1px solid rgba(16,185,129,0.4)' : 'none',
                      color: status === 'ok' ? 'var(--emerald)' : '#fff',
                      fontFamily: 'var(--font-body)',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      cursor: isBusy ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      boxShadow: status === 'ok' ? 'none' : '0 4px 24px rgba(59,130,246,0.3)',
                      transition: 'all 0.25s',
                      opacity: status === 'loading' ? 0.75 : 1,
                    }}
                  >
                    {status === 'loading' && <i className="fas fa-spinner fa-spin" />}
                    {status === 'ok'      && <i className="fas fa-check-circle" />}
                    {!status              && <i className="fas fa-paper-plane" />}
                    {status === 'loading' ? 'Submitting…'
                      : status === 'ok'  ? 'Application Submitted!'
                      : 'Submit Application'}
                  </button>
                  <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-4)', marginTop: '12px' }}>
                    👉 Click "Submit Application" to send your application.&nbsp;
                    Our HR team will review your profile and contact you shortly.
                  </p>
                </div>

              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
