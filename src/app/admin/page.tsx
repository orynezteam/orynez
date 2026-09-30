'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import './Admin.css';

interface Lead {
  id: string;
  name: string;
  email: string;
  type: string;
  detail: string;
  message: string;
  date: string;
  status?: 'New' | 'Contacted' | 'In Progress' | 'Closed';
}

export default function AdminLeadsPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeModalLead, setActiveModalLead] = useState<Lead | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Default Passcode
  const ADMIN_PASSCODE = 'orynez2026';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.admin-dots-wrapper')) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  useEffect(() => {
    // Check session authentication
    const savedAuth = sessionStorage.getItem('orynez_admin_auth');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }

    // Initial default samples if storage empty
    const initialLeads: Lead[] = [
      {
        id: '1',
        name: 'Amit Kumar',
        email: 'amit.kumar@techcorp.in',
        type: 'Product Inquiry',
        detail: 'OrynFlow SaaS',
        message: 'We are looking for enterprise workflow automation for a team of 45 engineers. Would like to schedule a demo.',
        date: '2026-09-29 10:20 AM',
        status: 'New'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        email: 'priya.s@designstudio.io',
        type: 'Job Application',
        detail: 'UI/UX Product Designer',
        message: 'Attached my portfolio and resume link. I have 4+ years of experience in SaaS product design and design systems.',
        date: '2026-09-29 11:45 AM',
        status: 'In Progress'
      },
      {
        id: '3',
        name: 'Rajesh Varma',
        email: 'rajesh@manufacturing-solutions.com',
        type: 'Custom Software',
        detail: '₹5,00,000+',
        message: 'We need a custom cloud ERP and inventory tracking mobile app for our manufacturing plants across 3 cities.',
        date: '2026-09-29 12:15 PM',
        status: 'New'
      },
      {
        id: '4',
        name: 'Ananya Reddy',
        email: 'ananya@growthscale.com',
        type: 'Digital Marketing',
        detail: '₹1,00,000 - ₹5,00,000',
        message: 'Looking for organic SEO optimization, Google Ads campaigns, and brand repositioning for our fintech platform.',
        date: '2026-09-28 04:30 PM',
        status: 'Contacted'
      }
    ];

    const savedLeads = localStorage.getItem('orynez_leads');
    if (savedLeads) {
      try {
        setLeads(JSON.parse(savedLeads));
      } catch (e) {
        setLeads(initialLeads);
      }
    } else {
      setLeads(initialLeads);
      localStorage.setItem('orynez_leads', JSON.stringify(initialLeads));
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSCODE) {
      setIsAuthenticated(true);
      sessionStorage.setItem('orynez_admin_auth', 'true');
      setAuthError('');
      setPasswordInput('');
    } else {
      setAuthError('Incorrect passcode. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('orynez_admin_auth');
  };

  const updateLeadStatus = (id: string, newStatus: Lead['status']) => {
    const updated = leads.map(l => l.id === id ? { ...l, status: newStatus } : l);
    setLeads(updated);
    localStorage.setItem('orynez_leads', JSON.stringify(updated));
  };

  const deleteLead = (id: string) => {
    if (confirm('Are you sure you want to delete this lead record?')) {
      const updated = leads.filter(l => l.id !== id);
      setLeads(updated);
      localStorage.setItem('orynez_leads', JSON.stringify(updated));
      if (activeModalLead?.id === id) {
        setActiveModalLead(null);
      }
    }
  };

  const clearAllData = () => {
    if (confirm('WARNING: This will delete all lead records from local storage. Continue?')) {
      localStorage.removeItem('orynez_leads');
      setLeads([]);
    }
  };

  const exportToCSV = () => {
    if (leads.length === 0) {
      alert('No data available to export.');
      return;
    }

    const headers = ['ID', 'Date & Time', 'Client / Candidate Name', 'Email Address', 'Inquiry Type', 'Requirement Detail', 'Status', 'Message'];
    const rows = leads.map(l => [
      l.id,
      `"${l.date.replace(/"/g, '""')}"`,
      `"${l.name.replace(/"/g, '""')}"`,
      `"${l.email.replace(/"/g, '""')}"`,
      `"${l.type.replace(/"/g, '""')}"`,
      `"${l.detail.replace(/"/g, '""')}"`,
      `"${l.status || 'New'}"`,
      `"${l.message.replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `orynez_leads_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyLeadInfo = (lead: Lead) => {
    const info = `Name: ${lead.name}\nEmail: ${lead.email}\nType: ${lead.type}\nDetail: ${lead.detail}\nDate: ${lead.date}\nMessage: ${lead.message}`;
    navigator.clipboard.writeText(info);
    setCopiedId(lead.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getTypeBadgeClass = (type: string) => {
    const lower = type.toLowerCase();
    if (lower.includes('software')) return 'type-badge software';
    if (lower.includes('website')) return 'type-badge website';
    if (lower.includes('product')) return 'type-badge product';
    if (lower.includes('marketing')) return 'type-badge marketing';
    if (lower.includes('job')) return 'type-badge job';
    if (lower.includes('newsletter')) return 'type-badge newsletter';
    return 'type-badge software';
  };

  const getStatusClass = (status?: string) => {
    if (status === 'Closed') return 'admin-status-select closed';
    if (status === 'Contacted') return 'admin-status-select contacted';
    if (status === 'In Progress') return 'admin-status-select in-progress';
    return 'admin-status-select new';
  };

  const filteredLeads = leads.filter(lead => {
    const matchesFilter = selectedFilter === 'All' || lead.type === selectedFilter;
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.detail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="admin-root">
      <div className="admin-bg-glow" />

      {/* HEADER NAVBAR */}
      <header className="admin-header">
        <div className="admin-header-inner">
          <div className="admin-brand-group">
            <Link href="/" className="admin-logo-link">
              <img src="/logo-header.png" alt="Orynez logo" className="admin-logo-img" />
              <span className="admin-brand-name">Orynez</span>
            </Link>
            <span className="admin-brand-separator">|</span>
            <div className="admin-title-badge">
              <span className="admin-page-title">Executive Dashboard</span>
              <span className="admin-live-dot">LIVE SYNC</span>
            </div>
          </div>

          <div className="admin-nav-actions">
            <Link href="/" className="admin-back-link">
              ← Main Site
            </Link>

            {isAuthenticated && (
              <>
                <button onClick={exportToCSV} className="admin-btn-export">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                  Export CSV
                </button>
                <button onClick={handleLogout} className="admin-btn-logout">
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {!isAuthenticated ? (
        /* LOGIN SCREEN */
        <div className="admin-login-wrapper">
          <div className="admin-login-card">
            <div className="admin-login-icon-box">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </div>

            <span className="admin-login-tag">RESTRICTED ACCESS</span>
            <h2 className="admin-login-title">Orynez Admin Portal</h2>
            <p className="admin-login-sub">
              Enter secure admin passcode to access client inquiries & submissions.
            </p>

            {authError && (
              <div className="admin-error-box">
                <span>⚠️ {authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin}>
              <div className="admin-input-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter Passcode..."
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="admin-input-field"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="admin-eye-btn"
                  aria-label="Toggle password visibility">
                  {showPassword ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>

              <button type="submit" className="admin-login-submit">
                Authenticate Access →
              </button>
            </form>
          </div>
        </div>
      ) : (
        /* MAIN DASHBOARD PANEL */
        <div className="admin-container">
          <div className="admin-dashboard-title">
            <h1 className="admin-page-heading">Lead & Inquiry Management</h1>
            <p className="admin-page-desc">Real-time repository of form inquiries, project requests, and newsletter subscribers.</p>
          </div>

          {/* STAT CARDS GRID */}
          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <span className="admin-stat-label">Total Leads</span>
              <div className="admin-stat-value purple">{leads.length}</div>
              <span className="admin-stat-footer">Recorded Entries</span>
            </div>

            <div className="admin-stat-card">
              <span className="admin-stat-label">Action Needed</span>
              <div className="admin-stat-value red">
                {leads.filter(l => !l.status || l.status === 'New').length}
              </div>
              <span className="admin-stat-footer">Awaiting Response</span>
            </div>

            <div className="admin-stat-card">
              <span className="admin-stat-label">Custom Software</span>
              <div className="admin-stat-value blue">
                {leads.filter(l => l.type === 'Custom Software').length}
              </div>
              <span className="admin-stat-footer">Enterprise Clients</span>
            </div>

            <div className="admin-stat-card">
              <span className="admin-stat-label">Job Applications</span>
              <div className="admin-stat-value pink">
                {leads.filter(l => l.type === 'Job Application').length}
              </div>
              <span className="admin-stat-footer">Candidates</span>
            </div>

            <div className="admin-stat-card">
              <span className="admin-stat-label">Subscribers</span>
              <div className="admin-stat-value emerald">
                {leads.filter(l => l.type === 'Newsletter Subscription').length}
              </div>
              <span className="admin-stat-footer">Newsletter Opt-ins</span>
            </div>
          </div>

          {/* CONTROLS TOOLBAR */}
          <div className="admin-toolbar">
            <div className="admin-search-wrapper">
              <svg className="admin-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input
                type="text"
                placeholder="Search by name, email, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="admin-search-input"
              />
            </div>

            <div className="admin-filter-tabs">
              {['All', 'Custom Software', 'Website Development', 'Product Inquiry', 'Digital Marketing', 'Consulting', 'Job Application', 'Newsletter Subscription'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setSelectedFilter(tab)}
                  className={`admin-tab-btn ${selectedFilter === tab ? 'active' : ''}`}>
                  {tab}
                </button>
              ))}
            </div>

            <div className="admin-toolbar-right">
              <button onClick={clearAllData} className="admin-btn-clear">
                Clear Local Storage
              </button>
            </div>
          </div>

          {/* TABLE CONTAINER */}
          <div className="admin-table-card">
            <div className="admin-table-header">
              <div className="admin-table-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                </svg>
                Inquiry Records
              </div>
              <span className="admin-table-count">
                Showing {filteredLeads.length} of {leads.length} entries
              </span>
            </div>

            {/* DESKTOP TABLE VIEW */}
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th style={{ width: '18%' }}>Date & Time</th>
                    <th style={{ width: '22%' }}>Client / Candidate</th>
                    <th style={{ width: '18%' }}>Inquiry Type</th>
                    <th style={{ width: '15%' }}>Requirement</th>
                    <th style={{ width: '14%' }}>Status</th>
                    <th style={{ width: '8%', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.length > 0 ? (
                    filteredLeads.map((lead, idx) => {
                      const isDropUp = filteredLeads.length === 1 || idx >= Math.max(0, filteredLeads.length - 2);
                      return (
                        <tr key={lead.id} className={openMenuId === lead.id ? 'has-active-menu' : ''}>
                          <td className="admin-date-cell">{lead.date}</td>
                          <td>
                            <div className="admin-client-name">{lead.name}</div>
                            <a href={`mailto:${lead.email}`} className="admin-client-email">
                              {lead.email}
                            </a>
                          </td>
                          <td>
                            <span className={getTypeBadgeClass(lead.type)}>
                              {lead.type}
                            </span>
                          </td>
                          <td style={{ fontWeight: 600, color: '#E2E8F0', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {lead.detail}
                          </td>
                          <td>
                            <select
                              value={lead.status || 'New'}
                              onChange={(e) => updateLeadStatus(lead.id, e.target.value as Lead['status'])}
                              className={getStatusClass(lead.status)}>
                              <option value="New">New</option>
                              <option value="In Progress">In Progress</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Closed">Closed</option>
                            </select>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <div className="admin-dots-wrapper">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenMenuId(openMenuId === lead.id ? null : lead.id);
                                }}
                                className={`admin-dots-btn ${openMenuId === lead.id ? 'active' : ''}`}
                                aria-label="Actions menu">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <circle cx="12" cy="12" r="1.5"/>
                                  <circle cx="12" cy="5" r="1.5"/>
                                  <circle cx="12" cy="19" r="1.5"/>
                                </svg>
                              </button>

                              {openMenuId === lead.id && (
                                <div className={`admin-dropdown-menu ${isDropUp ? 'drop-up' : ''}`}>
                                  <button
                                    onClick={() => {
                                      setActiveModalLead(lead);
                                      setOpenMenuId(null);
                                    }}
                                    className="admin-dropdown-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                    View Details
                                  </button>
                                  <button
                                    onClick={() => {
                                      copyLeadInfo(lead);
                                      setOpenMenuId(null);
                                    }}
                                    className="admin-dropdown-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                                    {copiedId === lead.id ? 'Copied ✓' : 'Copy Info'}
                                  </button>
                                  <a
                                    href={`mailto:${lead.email}?subject=Regarding your Orynez Inquiry`}
                                    onClick={() => setOpenMenuId(null)}
                                    className="admin-dropdown-item">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                                    Reply Email
                                  </a>
                                  <button
                                    onClick={() => {
                                      deleteLead(lead.id);
                                      setOpenMenuId(null);
                                    }}
                                    className="admin-dropdown-item danger">
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                                    Delete Lead
                                  </button>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} style={{ padding: '60px', textAlign: 'center', color: '#64748B' }}>
                        No matching entries found. Try changing your search query or filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* RESPONSIVE MOBILE CARDS VIEW */}
            <div className="admin-mobile-cards-view">
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead, idx) => {
                  const isDropUp = filteredLeads.length === 1 || idx >= Math.max(0, filteredLeads.length - 2);
                  return (
                    <div key={lead.id} className="admin-lead-card">
                      <div className="admin-lead-card-header">
                        <div>
                          <div className="admin-client-name">{lead.name}</div>
                          <a href={`mailto:${lead.email}`} className="admin-client-email">
                            {lead.email}
                          </a>
                        </div>
                        <span className={getTypeBadgeClass(lead.type)}>
                          {lead.type}
                        </span>
                      </div>

                      <div style={{ fontSize: '12px', color: '#94A3B8' }}>
                        <strong>Detail:</strong> {lead.detail} &bull; <span>{lead.date}</span>
                      </div>

                      <div className="admin-lead-card-body">
                        {lead.message}
                      </div>

                      <div className="admin-lead-card-footer">
                        <select
                          value={lead.status || 'New'}
                          onChange={(e) => updateLeadStatus(lead.id, e.target.value as Lead['status'])}
                          className={getStatusClass(lead.status)}>
                          <option value="New">New</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Closed">Closed</option>
                        </select>

                        <div className="admin-dots-wrapper">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMenuId(openMenuId === lead.id ? null : lead.id);
                            }}
                            className={`admin-dots-btn ${openMenuId === lead.id ? 'active' : ''}`}
                            aria-label="Actions menu">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="12" r="1.5"/>
                              <circle cx="12" cy="5" r="1.5"/>
                              <circle cx="12" cy="19" r="1.5"/>
                            </svg>
                          </button>

                          {openMenuId === lead.id && (
                            <div className={`admin-dropdown-menu ${isDropUp ? 'drop-up' : ''}`}>
                              <button
                                onClick={() => {
                                  setActiveModalLead(lead);
                                  setOpenMenuId(null);
                                }}
                                className="admin-dropdown-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                                View Details
                              </button>
                              <button
                                onClick={() => {
                                  copyLeadInfo(lead);
                                  setOpenMenuId(null);
                                }}
                                className="admin-dropdown-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                                {copiedId === lead.id ? 'Copied ✓' : 'Copy Info'}
                              </button>
                              <a
                                href={`mailto:${lead.email}?subject=Regarding your Orynez Inquiry`}
                                onClick={() => setOpenMenuId(null)}
                                className="admin-dropdown-item">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                                Reply Email
                              </a>
                              <button
                                onClick={() => {
                                  deleteLead(lead.id);
                                  setOpenMenuId(null);
                                }}
                                className="admin-dropdown-item danger">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                                Delete Lead
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div style={{ padding: '40px', textAlign: 'center', color: '#64748B', fontSize: '14px' }}>
                  No matching entries found.
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* DETAIL MODAL */}
      {activeModalLead && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-card">
            <button onClick={() => setActiveModalLead(null)} className="admin-modal-close" aria-label="Close modal">
              ✕
            </button>

            <span className="admin-modal-eyebrow">INQUIRY DETAIL</span>
            <h2 className="admin-modal-title">{activeModalLead.name}</h2>
            <a href={`mailto:${activeModalLead.email}`} className="admin-modal-email">
              {activeModalLead.email}
            </a>

            <div className="admin-modal-grid">
              <div>
                <span className="admin-modal-item-label">Inquiry Type</span>
                <div className="admin-modal-item-val">{activeModalLead.type}</div>
              </div>
              <div>
                <span className="admin-modal-item-label">Requirement / Detail</span>
                <div className="admin-modal-item-val">{activeModalLead.detail}</div>
              </div>
              <div>
                <span className="admin-modal-item-label">Submitted On</span>
                <div className="admin-modal-item-val">{activeModalLead.date}</div>
              </div>
              <div>
                <span className="admin-modal-item-label">Status</span>
                <div className="admin-modal-item-val" style={{ color: '#34D399' }}>
                  {activeModalLead.status || 'New'}
                </div>
              </div>
            </div>

            <div className="admin-modal-msg-box">
              <span className="admin-modal-item-label" style={{ marginBottom: '8px' }}>
                Full Message / Details
              </span>
              <div className="admin-modal-msg-content">{activeModalLead.message}</div>
            </div>

            <div className="admin-modal-actions">
              <a
                href={`mailto:${activeModalLead.email}?subject=Regarding your Orynez Inquiry&body=Hi ${activeModalLead.name},\n\nThank you for reaching out to Orynez...`}
                className="admin-btn-reply">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                Reply via Email
              </a>
              <button onClick={() => setActiveModalLead(null)} className="admin-btn-action" style={{ padding: '12px 20px', borderRadius: '12px' }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
