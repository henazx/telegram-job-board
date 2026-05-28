import React from 'react';
import { supabase } from '../services/supabase';
import Navbar from '../components/Navbar';

var channelList = [
  { name: 'Ethio Jobs Hubs', handle: '@Ethiojobshubs' },
  { name: 'Ethio Jobs 03', handle: '@ethiojobs03' },
  { name: 'Ethio Job 1', handle: '@ethio_job1' }
];

class Admin extends React.Component {
  constructor(props) {
    super(props);
    this.state = { jobs: [], loading: true, deletingId: null, message: '' };
    this.loadJobs = this.loadJobs.bind(this);
    this.deleteJob = this.deleteJob.bind(this);
    this.clearAll = this.clearAll.bind(this);
  }

  async componentDidMount() { this.loadJobs(); }

  async loadJobs() {
    this.setState({ loading: true });
    var res = await supabase.from('jobs').select('*').order('created_at', { ascending: false });
    this.setState({ jobs: res.data || [], loading: false });
  }

  async deleteJob(id) {
    this.setState({ deletingId: id });
    await supabase.from('jobs').delete().eq('id', id);
    this.setState({ message: '✓ Job deleted' });
    await this.loadJobs();
    this.setState({ deletingId: null });
    var self = this;
    setTimeout(function() { self.setState({ message: '' }); }, 2000);
  }

  async clearAll() {
    if (!window.confirm('Delete ALL jobs? This cannot be undone.')) return;
    await supabase.from('jobs').delete().neq('id', 0);
    this.setState({ message: '✓ All jobs cleared' });
    await this.loadJobs();
    var self = this;
    setTimeout(function() { self.setState({ message: '' }); }, 2000);
  }

  render() {
    var self = this;
    var state = this.state;
    var jobs = state.jobs;

    var urgentCount = jobs.filter(function(j) {
      var d = Math.ceil((new Date(j.deadline) - new Date()) / 86400000);
      return d >= 0 && d <= 3;
    }).length;

    var todayCount = jobs.filter(function(j) {
      return j.posted_date === new Date().toISOString().split('T')[0];
    }).length;

    function statCard(label, value, color) {
      return React.createElement('div', {
        className: 'glass',
        style: { padding: '1.25rem', flex: 1, textAlign: 'center' }
      },
        React.createElement('div', { style: { fontSize: '26px', fontWeight: '800', color: color || '#fff', marginBottom: '4px' } }, value),
        React.createElement('div', { style: { fontSize: '12px', color: 'rgba(255,255,255,0.4)' } }, label)
      );
    }

    return React.createElement('div', { style: { minHeight: '100vh', background: 'linear-gradient(135deg, #0A0F2C 0%, #1A1040 50%, #0D1B3E 100%)' } },
      React.createElement(Navbar, { onFetch: function() {}, fetching: false }),
      React.createElement('div', { style: { maxWidth: '900px', margin: '0 auto', padding: '3rem 1rem' } },

        React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' } },
          React.createElement('div', null,
            React.createElement('h1', { style: { fontSize: '28px', fontWeight: '800', color: '#fff', marginBottom: '4px' } }, 'Admin Dashboard'),
            React.createElement('p', { style: { fontSize: '14px', color: 'rgba(255,255,255,0.4)' } }, 'Manage your job board')
          ),
          state.message ? React.createElement('div', {
            style: { fontSize: '13px', color: '#68D391', background: 'rgba(104,211,145,0.1)', padding: '8px 16px', borderRadius: '8px', border: '1px solid rgba(104,211,145,0.2)' }
          }, state.message) : null
        ),

        React.createElement('div', { style: { display: 'flex', gap: '12px', marginBottom: '2rem' } },
          statCard('Total Jobs', jobs.length),
          statCard('Closing Soon', urgentCount, '#FC8181'),
          statCard('Posted Today', todayCount, '#63B3ED'),
          statCard('Channels', channelList.length, '#B794F4')
        ),

        React.createElement('div', { className: 'glass', style: { padding: '1.5rem', marginBottom: '1.5rem' } },
          React.createElement('h2', { style: { fontSize: '16px', fontWeight: '700', color: '#fff', marginBottom: '1rem' } }, 'Connected Channels'),
          channelList.map(function(ch, i) {
            return React.createElement('div', {
              key: i,
              style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < channelList.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none' }
            },
              React.createElement('div', null,
                React.createElement('div', { style: { fontSize: '14px', fontWeight: '600', color: '#fff' } }, ch.name),
                React.createElement('div', { style: { fontSize: '12px', color: '#63B3ED' } }, ch.handle)
              ),
              React.createElement('span', { style: { fontSize: '12px', color: '#68D391', background: 'rgba(104,211,145,0.1)', padding: '3px 12px', borderRadius: '20px', border: '1px solid rgba(104,211,145,0.2)' } }, 'Active')
            );
          })
        ),

        React.createElement('div', { className: 'glass', style: { padding: '1.5rem' } },
          React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' } },
            React.createElement('h2', { style: { fontSize: '16px', fontWeight: '700', color: '#fff' } }, 'All Jobs (' + jobs.length + ')'),
            React.createElement('button', {
              onClick: self.clearAll,
              style: { fontSize: '12px', padding: '7px 16px', background: 'rgba(252,129,129,0.1)', color: '#FC8181', border: '1px solid rgba(252,129,129,0.2)', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }
            }, 'Clear All')
          ),

          state.loading ? React.createElement('div', { style: { textAlign: 'center', padding: '2rem', color: 'rgba(255,255,255,0.3)' } }, 'Loading...') : null,

          jobs.map(function(job) {
            return React.createElement('div', {
              key: job.id,
              style: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.06)' }
            },
              React.createElement('div', { style: { flex: 1, minWidth: 0 } },
                React.createElement('div', { style: { fontSize: '14px', fontWeight: '500', color: '#fff', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, job.title || 'Untitled'),
                React.createElement('div', { style: { fontSize: '12px', color: 'rgba(255,255,255,0.35)' } }, (job.company || '?') + ' · ' + (job.channel || '') + ' · ' + (job.posted_date || ''))
              ),
              React.createElement('div', { style: { fontSize: '12px', color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' } }, job.deadline || 'No date'),
              React.createElement('button', {
                onClick: function() { self.deleteJob(job.id); },
                disabled: state.deletingId === job.id,
                style: { fontSize: '12px', padding: '5px 14px', background: 'rgba(252,129,129,0.1)', color: '#FC8181', border: '1px solid rgba(252,129,129,0.2)', borderRadius: '6px', cursor: 'pointer', whiteSpace: 'nowrap' }
              }, state.deletingId === job.id ? '...' : 'Delete')
            );
          })
        )
      )
    );
  }
}

export default Admin;