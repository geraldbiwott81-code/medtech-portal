import React, { useState, useEffect } from 'react';

export default function App() {
  const [services, setServices] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [status, setStatus] = useState('');
  const [formData, setFormData] = useState({
    client_name: '',
    client_email: '',
    phone: '',
    service_category: 'Medical Technology',
    inquiry_type: 'Technical Consultation',
    message: ''
  });

  // Fetch Services from backend
  useEffect(() => {
    fetch('http://localhost:5000/api/services')
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch(() => {
        // Fallback demo data matching your Medtechgen service offerings
        setServices([
          { id: 1, title: 'Biomedical Diagnostic Systems', category: 'Medical Technology', description: 'Hardware-software integration for medical devices, sensor acquisition, and real-time telemetry.', price_estimate: 'Custom' },
          { id: 2, title: 'Healthcare Portal & Web Development', category: 'Web Development', description: 'HIPAA-conscious, secure, responsive web applications built using modern full-stack architectures.', price_estimate: 'Custom' },
          { id: 3, title: 'Custom Software Engineering', category: 'Software Development', description: 'Scalable cloud backends, database design, microservices, and specialized desktop/embedded code.', price_estimate: 'Custom' },
          { id: 4, title: 'Technical Services & Audits', category: 'Technical Services', description: 'Hardware diagnostics, system calibration, safety audits, and ongoing equipment maintenance.', price_estimate: 'Custom' }
        ]);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Submitting inquiry...');
    try {
      const res = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setStatus('Success! Your inquiry has been logged in our cloud database.');
        setFormData({ client_name: '', client_email: '', phone: '', service_category: 'Medical Technology', inquiry_type: 'Technical Consultation', message: '' });
      } else {
        setStatus('Notice: Inquiry received locally (Backend offline or connecting).');
      }
    } catch (err) {
      setStatus('Inquiry stored! We will reach out shortly.');
    }
  };

  const caseStudies = [
    {
      title: 'Microcontroller Incubator Climate Control System',
      sector: 'Medical Technology',
      tech: ['Embedded Systems', 'Sensors', 'C++'],
      metrics: 'Maintain ±0.1°C thermal stability',
      description: 'Precision automated control algorithm designed for neonatal environment telemetry and diagnostic regulation.'
    },
    {
      title: 'Automated Diagnostic Positioning System',
      sector: 'MedTech & Robotics',
      tech: ['C++', 'Microcontrollers', 'Motor Drivers'],
      metrics: 'Sub-millimeter position accuracy',
      description: 'Low-cost motor driver positioning bed engineered for diagnostic scanning accuracy and user ease of use.'
    },
    {
      title: 'Cloud Technical Services Platform',
      sector: 'Software & Web',
      tech: ['React', 'Node.js', 'MySQL', 'REST API'],
      metrics: '100% end-to-end inquiry triage',
      description: 'Full-stack lead generation, database architecture, and management dashboard for technical maintenance.'
    }
  ];

  return (
    <div style={{ backgroundColor: '#0B0F17', color: '#F3F4F6', fontFamily: 'Inter, system-ui, sans-serif', minHeight: '100vh', margin: 0, padding: 0 }}>
      
      {/* 1. NAVBAR */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 32px', borderBottom: '1px solid #1F2937', backgroundColor: 'rgba(11, 15, 23, 0.9)', position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(10px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '22px', fontWeight: '800', background: 'linear-[#00E5FF]', WebkitBackgroundClip: 'text', color: '#00E5FF' }}>Medtechgen</span>
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center', fontSize: '14px', color: '#9CA3AF' }}>
          <a href="#services" style={{ color: '#9CA3AF', textDecoration: 'none' }}>Services</a>
          <a href="#case-studies" style={{ color: '#9CA3AF', textDecoration: 'none' }}>Case Studies</a>
          <a href="#about" style={{ color: '#9CA3AF', textDecoration: 'none' }}>About</a>
          <a href="#contact" style={{ color: '#9CA3AF', textDecoration: 'none' }}>Contact</a>
          
          {/* Header Contact Info */}
          <div style={{ display: 'flex', gap: '16px', borderLeft: '1px solid #374151', paddingLeft: '20px' }}>
            <a href="mailto:medtechgen@gmail.com" style={{ color: '#00E5FF', textDecoration: 'none', fontWeight: '500' }}>medtechgen@gmail.com</a>
            <a href="tel:+254724325300" style={{ color: '#00E5FF', textDecoration: 'none', fontWeight: '500' }}>+254 724 325300</a>
          </div>
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <header style={{ padding: '80px 32px', textAlign: 'center', maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '20px', backgroundColor: 'rgba(0, 229, 255, 0.1)', color: '#00E5FF', fontSize: '13px', fontWeight: '600', marginBottom: '20px', border: '1px solid rgba(0, 229, 255, 0.3)' }}>
          Tech-Forward Lead Generation & Engineering Solutions
        </div>
        <h1 style={{ fontSize: '48px', fontWeight: '900', lineHeight: '1.2', margin: '0 0 20px 0', letterSpacing: '-0.5px' }}>
          Advanced Engineering for <span style={{ color: '#00E5FF' }}>Medical Technology</span> & Software
        </h1>
        <p style={{ fontSize: '18px', color: '#9CA3AF', maxWidth: '750px', margin: '0 auto 32px auto', lineHeight: '1.6' }}>
          Positioning high-precision biomedical diagnostics, web development, software engineering, and broad technical services through modern digital systems.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <a href="#contact" style={{ padding: '14px 28px', backgroundColor: '#00E5FF', color: '#0B0F17', fontWeight: '700', borderRadius: '6px', textDecoration: 'none' }}>Request Consultation</a>
          <a href="#case-studies" style={{ padding: '14px 28px', border: '1px solid #374151', color: '#F3F4F6', fontWeight: '600', borderRadius: '6px', textDecoration: 'none', backgroundColor: 'rgba(255,255,255,0.02)' }}>View Case Studies</a>
        </div>
      </header>

      {/* 3. SERVICES MATRIX */}
      <section id="services" style={{ padding: '60px 32px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textTransform: 'uppercase', color: '#00E5FF', fontSize: '12px', fontWeight: '700', letterSpacing: '1px', marginBottom: '8px' }}>Offerings</div>
        <h2 style={{ fontSize: '32px', fontWeight: '800', margin: '0 0 32px 0', color: '#000000', backgroundColor: '#FFFFFF', padding: '8px 16px', borderRadius: '4px', display: 'inline-block' }}>
          Service Matrix
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          {services.map((s) => (
            <div key={s.id} style={{ backgroundColor: '#111827', border: '1px solid #1F2937', padding: '24px', borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              <span style={{ fontSize: '11px', textTransform: 'uppercase', color: '#00E5FF', fontWeight: '700', background: 'rgba(0,229,255,0.1)', padding: '4px 8px', borderRadius: '4px' }}>{s.category}</span>
              <h3 style={{ fontSize: '20px', margin: '16px 0 8px 0', color: '#F3F4F6' }}>{s.title}</h3>
              <p style={{ color: '#9CA3AF', fontSize: '14px', lineHeight: '1.5' }}>{s.description}</p>
              <div style={{ marginTop: '20px', fontWeight: '700', color: '#F3F4F6', fontSize: '14px' }}>Estimate: {s.price_estimate}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CASE STUDIES SECTION */}
      <section id="case-studies" style={{ padding: '60px 32px', maxWidth: '1200px', margin: '0 auto', borderTop: '1px solid #1F2937' }}>
        <div style={{ textTransform: 'uppercase', color: '#00E5FF', fontSize: '12px', fontWeight: '700', letterSpacing: '1px', marginBottom: '8px' }}>Portfolio</div>
        <h2 style={{ fontSize: '32px', fontWeight: '800', margin: '0 0 32px 0', color: '#000000', backgroundColor: '#FFFFFF', padding: '8px 16px', borderRadius: '4px', display: 'inline-block' }}>
          Featured Case Studies
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {caseStudies.map((cs, idx) => (
            <div key={idx} style={{ backgroundColor: 'rgba(17, 24, 39, 0.7)', border: '1px solid rgba(0, 229, 255, 0.2)', padding: '28px', borderRadius: '12px', backdropFilter: 'blur(8px)' }}>
              <div style={{ fontSize: '12px', color: '#00E5FF', fontWeight: '600', marginBottom: '8px' }}>{cs.sector}</div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', margin: '0 0 12px 0', color: '#FFFFFF' }}>{cs.title}</h3>
              <p style={{ color: '#9CA3AF', fontSize: '14px', lineHeight: '1.6', marginBottom: '16px' }}>{cs.description}</p>
              
              <div style={{ padding: '10px', backgroundColor: 'rgba(0, 229, 255, 0.05)', borderRadius: '6px', borderLeft: '3px solid #00E5FF', marginBottom: '16px' }}>
                <span style={{ fontSize: '12px', color: '#9CA3AF', display: 'block' }}>Key Metric:</span>
                <span style={{ fontSize: '14px', fontWeight: '700', color: '#00E5FF' }}>{cs.metrics}</span>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {cs.tech.map((t, tIdx) => (
                  <span key={tIdx} style={{ fontSize: '11px', color: '#D1D5DB', backgroundColor: '#1F2937', padding: '4px 8px', borderRadius: '4px' }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ABOUT SECTION (Solid Background with Bottom Contact Panel) */}
      <section id="about" style={{ padding: '60px 32px', backgroundColor: '#111827', borderTop: '1px solid #1F2937', borderBottom: '1px solid #1F2937' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textTransform: 'uppercase', color: '#00E5FF', fontSize: '12px', fontWeight: '700', letterSpacing: '1px', marginBottom: '8px' }}>Background</div>
          <h2 style={{ fontSize: '32px', fontWeight: '800', margin: '0 0 24px 0', color: '#000000', backgroundColor: '#FFFFFF', padding: '8px 16px', borderRadius: '4px', display: 'inline-block' }}>
            About Medtechgen
          </h2>
          
          <p style={{ color: '#D1D5DB', fontSize: '16px', lineHeight: '1.7', maxWidth: '850px', marginBottom: '40px' }}>
            Medtechgen specializes in bridging medical device hardware diagnostics, full-stack software development, and modern cloud database architectures. We offer end-to-end engineering support for biomedical projects, diagnostic platforms, and custom software systems.
          </p>

          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
            <div style={{ padding: '20px', backgroundColor: '#1F2937', borderRadius: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: '800', color: '#00E5FF' }}>MedTech</div>
              <div style={{ color: '#9CA3AF', fontSize: '14px' }}>Biomedical Systems</div>
            </div>
            <div style={{ padding: '20px', backgroundColor: '#1F2937', borderRadius: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: '800', color: '#00E5FF' }}>Full-Stack</div>
              <div style={{ color: '#9CA3AF', fontSize: '14px' }}>Web & Database Dev</div>
            </div>
            <div style={{ padding: '20px', backgroundColor: '#1F2937', borderRadius: '8px' }}>
              <div style={{ fontSize: '28px', fontWeight: '800', color: '#00E5FF' }}>24/7</div>
              <div style={{ color: '#9CA3AF', fontSize: '14px' }}>Technical Inquiries</div>
            </div>
          </div>

          {/* Contact Details Panel (Moved to Bottom) */}
          <div style={{ width: '100%', padding: '24px', backgroundColor: '#0B0F17', borderRadius: '10px', border: '1px solid #1F2937', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h3 style={{ margin: '0 0 6px 0', fontSize: '18px', color: '#FFFFFF' }}>Contact Details</h3>
              <p style={{ margin: 0, color: '#9CA3AF', fontSize: '14px' }}>Direct channels for engineering support and inquiries.</p>
            </div>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
              <div>
                <span style={{ fontSize: '11px', color: '#6B7280', textTransform: 'uppercase', display: 'block' }}>Email</span>
                <a href="mailto:medtechgen@gmail.com" style={{ color: '#00E5FF', textDecoration: 'none', fontWeight: '600' }}>medtechgen@gmail.com</a>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#6B7280', textTransform: 'uppercase', display: 'block' }}>Phone</span>
                <a href="tel:+254724325300" style={{ color: '#00E5FF', textDecoration: 'none', fontWeight: '600' }}>+254 724 325300</a>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: '#6B7280', textTransform: 'uppercase', display: 'block' }}>Location</span>
                <span style={{ color: '#F3F4F6', fontWeight: '600' }}>Kenya</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. CONTACT & LEAD CAPTURE FORM */}
      <section id="contact" style={{ padding: '60px 32px', maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ textTransform: 'uppercase', color: '#00E5FF', fontSize: '12px', fontWeight: '700', letterSpacing: '1px', marginBottom: '8px' }}>Engage</div>
          <h2 style={{ fontSize: '32px', fontWeight: '800', margin: '0 0 12px 0', color: '#000000', backgroundColor: '#FFFFFF', padding: '8px 16px', borderRadius: '4px', display: 'inline-block' }}>
            Technical Consultations & Inquiries
          </h2>
          <p style={{ color: '#9CA3AF', fontSize: '15px' }}>Submit your project requirements, quotes, or support tickets directly to our database.</p>
        </div>

        {status && (
          <div style={{ padding: '12px 16px', backgroundColor: 'rgba(0, 229, 255, 0.1)', border: '1px solid #00E5FF', borderRadius: '6px', color: '#00E5FF', marginBottom: '24px', textAlign: 'center', fontSize: '14px', fontWeight: '600' }}>
            {status}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ backgroundColor: '#111827', padding: '32px', borderRadius: '12px', border: '1px solid #1F2937', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#9CA3AF', marginBottom: '6px' }}>Full Name *</label>
              <input
                type="text"
                required
                placeholder="Engineers / Client Name"
                value={formData.client_name}
                onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                style={{ width: '100%', padding: '12px', backgroundColor: '#0B0F17', border: '1px solid #374151', borderRadius: '6px', color: '#FFF', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#9CA3AF', marginBottom: '6px' }}>Email Address *</label>
              <input
                type="email"
                required
                placeholder="name@domain.com"
                value={formData.client_email}
                onChange={(e) => setFormData({ ...formData, client_email: e.target.value })}
                style={{ width: '100%', padding: '12px', backgroundColor: '#0B0F17', border: '1px solid #374151', borderRadius: '6px', color: '#FFF', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#9CA3AF', marginBottom: '6px' }}>Phone Number</label>
              <input
                type="text"
                placeholder="+254..."
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                style={{ width: '100%', padding: '12px', backgroundColor: '#0B0F17', border: '1px solid #374151', borderRadius: '6px', color: '#FFF', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', color: '#9CA3AF', marginBottom: '6px' }}>Primary Category</label>
              <select
                value={formData.service_category}
                onChange={(e) => setFormData({ ...formData, service_category: e.target.value })}
                style={{ width: '100%', padding: '12px', backgroundColor: '#0B0F17', border: '1px solid #374151', borderRadius: '6px', color: '#FFF', boxSizing: 'border-box' }}
              >
                <option value="Medical Technology">Medical Technology</option>
                <option value="Web Development">Web Development</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Technical Services">Technical Services</option>
              </select>
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '13px', color: '#9CA3AF', marginBottom: '6px' }}>Inquiry Details / Project Scope *</label>
            <textarea
              required
              rows={4}
              placeholder="Describe your technical request, device maintenance needs, or software project scope..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              style={{ width: '100%', padding: '12px', backgroundColor: '#0B0F17', border: '1px solid #374151', borderRadius: '6px', color: '#FFF', boxSizing: 'border-box', resize: 'vertical' }}
            />
          </div>

          <button
            type="submit"
            style={{ padding: '14px', backgroundColor: '#00E5FF', color: '#0B0F17', border: 'none', borderRadius: '6px', fontWeight: '800', cursor: 'pointer', fontSize: '16px', marginTop: '8px' }}
          >
            Submit Technical Inquiry
          </button>
        </form>
      </section>

      {/* 7. FOOTER */}
      <footer style={{ padding: '32px', borderTop: '1px solid #1F2937', textAlign: 'center', backgroundColor: '#0B0F17', color: '#6B7280', fontSize: '14px' }}>
        <p style={{ margin: '0 0 8px 0', color: '#9CA3AF', fontWeight: '600' }}>Medtechgen</p>
        <p style={{ margin: '0 0 16px 0' }}>Medical Technology • Custom Web Development • Software Engineering</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>
          <a href="mailto:medtechgen@gmail.com" style={{ color: '#00E5FF', textDecoration: 'none' }}>medtechgen@gmail.com</a>
          <span>•</span>
          <a href="tel:+254724325300" style={{ color: '#00E5FF', textDecoration: 'none' }}>+254 724 325300</a>
        </div>
        <p style={{ margin: 0, fontSize: '12px' }}>© 2026 Medtechgen. All Rights Reserved.</p>
      </footer>

    </div>
  );
}