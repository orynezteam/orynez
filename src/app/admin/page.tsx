'use client';

import React, { useState, useEffect } from 'react';
import '../pages.css';

interface Lead {
  id: string;
  name: string;
  email: string;
  type: string;
  detail: string;
  message: string;
  date: string;
}

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    // Simulated initial data
    const initialLeads: Lead[] = [
      {
        id: '1',
        name: 'Amit Kumar',
        email: 'amit@example.com',
        type: 'Product Inquiry',
        detail: 'Unifloq',
        message: 'Interested in a demo for my team of 50.',
        date: '2026-04-30 10:20 AM'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        email: 'priya@startup.in',
        type: 'Job Application',
        detail: 'UI/UX Product Designer',
        message: 'Attached my portfolio. Looking forward to hearing from you.',
        date: '2026-04-30 11:45 AM'
      },
      {
        id: '3',
        name: 'Rajesh V',
        email: 'rajesh@corp.com',
        type: 'Custom Software',
        detail: '₹1,00,000 - ₹5,00,000',
        message: 'Need a custom ERP solution for manufacturing.',
        date: '2026-04-30 12:15 PM'
      }
    ];

    // Load from localStorage if exists
    const savedLeads = localStorage.getItem('orynez_leads');
    if (savedLeads) {
      setLeads(JSON.parse(savedLeads));
    } else {
      setLeads(initialLeads);
    }
  }, []);

  const clearLeads = () => {
    if (confirm('Are you sure you want to clear all leads?')) {
      localStorage.removeItem('orynez_leads');
      setLeads([]);
    }
  };

  return (
    <div style={{ backgroundColor: '#F9FAFB', minHeight: '100vh', padding: '40px 0' }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <div>
            <span className="eyebrow">Admin Dashboard</span>
            <h1 style={{ fontSize: '32px', margin: '8px 0' }}>Inquiry Management</h1>
            <p style={{ color: 'var(--text-muted)' }}>Manage and track all incoming leads from the contact form.</p>
          </div>
          <button 
            onClick={clearLeads}
            className="btn" 
            style={{ border: '1px solid #EF4444', color: '#EF4444', padding: '10px 20px', fontSize: '14px' }}
          >
            Clear All Data
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid-3" style={{ marginBottom: '40px' }}>
          <div className="card" style={{ padding: '24px', textAlign: 'center' }}>
            <span className="eyebrow">Total Leads</span>
            <h2 style={{ fontSize: '36px', marginTop: '8px', color: 'var(--primary)' }}>{leads.length}</h2>
          </div>
          <div className="card" style={{ padding: '24px', textAlign: 'center' }}>
            <span className="eyebrow">New Today</span>
            <h2 style={{ fontSize: '36px', marginTop: '8px', color: '#10B981' }}>{leads.length > 0 ? '3' : '0'}</h2>
          </div>
          <div className="card" style={{ padding: '24px', textAlign: 'center' }}>
            <span className="eyebrow">Conversion Rate</span>
            <h2 style={{ fontSize: '36px', marginTop: '8px', color: '#F59E0B' }}>24%</h2>
          </div>
        </div>

        {/* Leads Table */}
        <div className="card" style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--primary-border)' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--primary-surface)', borderBottom: '1px solid var(--primary-border)' }}>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>Date</th>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>Candidate / Client</th>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>Type</th>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>Detail</th>
                  <th style={{ padding: '16px 24px', fontSize: '13px', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>Message</th>
                </tr>
              </thead>
              <tbody>
                {leads.length > 0 ? (
                  leads.map((lead) => (
                    <tr key={lead.id} style={{ borderBottom: '1px solid #F3F4F6', transition: 'background-color 0.2s ease' }} className="table-row-hover">
                      <td style={{ padding: '20px 24px', fontSize: '14px', color: 'var(--text-muted)' }}>{lead.date}</td>
                      <td style={{ padding: '20px 24px' }}>
                        <div style={{ fontWeight: 700, fontSize: '15px' }}>{lead.name}</div>
                        <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{lead.email}</div>
                      </td>
                      <td style={{ padding: '20px 24px' }}>
                        <span style={{ 
                          padding: '4px 10px', 
                          borderRadius: '6px', 
                          fontSize: '12px', 
                          fontWeight: 600,
                          backgroundColor: lead.type === 'Job Application' ? '#FDF2F8' : '#F5F3FF',
                          color: lead.type === 'Job Application' ? '#DB2777' : 'var(--primary)'
                        }}>
                          {lead.type}
                        </span>
                      </td>
                      <td style={{ padding: '20px 24px', fontSize: '14px', fontWeight: 500 }}>{lead.detail}</td>
                      <td style={{ padding: '20px 24px', fontSize: '14px', color: 'var(--text-muted)', maxWidth: '300px' }}>
                        <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {lead.message}
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No leads found. Submit a response on the contact page to see it here.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <style jsx>{`
          .table-row-hover:hover {
            background-color: #F9FAFB;
          }
        `}</style>
      </div>
    </div>
  );
}
