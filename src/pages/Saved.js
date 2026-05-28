import React from 'react';
import { getJobs } from '../services/supabase';
import JobCard from '../components/JobCard';
import Navbar from '../components/Navbar';

class Saved extends React.Component {
  constructor(props) {
    super(props);
    this.state = { jobs: [], loading: true };
  }

  async componentDidMount() {
    var all = await getJobs();
    var ids = JSON.parse(localStorage.getItem('savedJobs') || '[]');
    var saved = (all || []).filter(function(j) { return ids.includes(j.id); });
    this.setState({ jobs: saved, loading: false });
  }

  render() {
    var jobs = this.state.jobs;
    var loading = this.state.loading;

    return React.createElement('div', { style: { minHeight: '100vh', background: 'linear-gradient(135deg, #0A0F2C 0%, #1A1040 50%, #0D1B3E 100%)' } },
      React.createElement(Navbar, { onFetch: function() {}, fetching: false }),
      React.createElement('div', { style: { maxWidth: '720px', margin: '0 auto', padding: '3rem 1rem' } },
        React.createElement('h1', { style: { fontSize: '28px', fontWeight: '800', color: '#fff', marginBottom: '6px', letterSpacing: '-0.5px' } }, 'Saved Jobs'),
        React.createElement('p', { style: { fontSize: '14px', color: 'rgba(255,255,255,0.4)', marginBottom: '2rem' } }, jobs.length + ' saved jobs'),
        loading ? React.createElement('div', { style: { textAlign: 'center', padding: '3rem', color: 'rgba(255,255,255,0.3)' } }, 'Loading...') : null,
        !loading && jobs.length === 0 ? React.createElement('div', { className: 'glass', style: { textAlign: 'center', padding: '3rem', color: 'rgba(255,255,255,0.3)' } },
          React.createElement('div', { style: { fontSize: '40px', marginBottom: '12px' } }, '🔖'),
          React.createElement('p', null, 'No saved jobs yet. Save jobs from the home page.')
        ) : null,
        jobs.map(function(job) { return React.createElement(JobCard, { key: job.id, job: job }); })
      )
    );
  }
}

export default Saved;