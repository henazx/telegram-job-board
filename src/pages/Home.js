import React from 'react';
import { getJobs } from '../services/supabase';
import JobCard from '../components/JobCard';
import Filters from '../components/Filters';
import Navbar from '../components/Navbar';

class Home extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      jobs: [], loading: true, fetching: false,
      search: '', filter: 'all', sort: 'deadline',
      location: '', channel: ''
    };
    this.loadJobs = this.loadJobs.bind(this);
    this.handleFetch = this.handleFetch.bind(this);
  }

  componentDidMount() { this.loadJobs(); }

  async loadJobs() {
    this.setState({ loading: true });
    var data = await getJobs();
    this.setState({ jobs: data || [], loading: false });
  }

  async handleFetch() {
    this.setState({ fetching: true });
    await this.loadJobs();
    this.setState({ fetching: false });
  }

  render() {
    var self = this;
    var state = this.state;
    var jobs = state.jobs;
    var today = new Date().toISOString().split('T')[0];

    var uniqueChannels = jobs
      .map(function(j) { return j.channel; })
      .filter(function(c, i, arr) { return c && arr.indexOf(c) === i; });

    var urgentCount = jobs.filter(function(j) {
      var d = Math.ceil((new Date(j.deadline) - new Date()) / 86400000);
      return d >= 0 && d <= 3;
    }).length;

    var filtered = jobs
      .filter(function(job) {
        if (state.filter === 'urgent') {
          var d = Math.ceil((new Date(job.deadline) - new Date()) / 86400000);
          return d >= 0 && d <= 3;
        }
        if (state.filter === 'remote') return job.location && job.location.toLowerCase().includes('remote');
        if (state.filter === 'today') return job.posted_date === today;
        return true;
      })
      .filter(function(job) {
        if (!state.location) return true;
        if (!job.location) return false;
        var loc = job.location.toLowerCase();
        if (state.location === 'remote') return loc.includes('remote');
        if (state.location === 'addis') return loc.includes('addis');
        if (state.location === 'other') return !loc.includes('addis') && !loc.includes('remote');
        return true;
      })
      .filter(function(job) {
        if (!state.channel) return true;
        return job.channel === state.channel;
      })
      .filter(function(job) {
        if (!state.search) return true;
        var s = state.search.toLowerCase();
        return (
          (job.title && job.title.toLowerCase().includes(s)) ||
          (job.company && job.company.toLowerCase().includes(s)) ||
          (job.skills && job.skills.toLowerCase().includes(s)) ||
          (job.location && job.location.toLowerCase().includes(s))
        );
      })
      .sort(function(a, b) {
        if (state.sort === 'deadline') return new Date(a.deadline) - new Date(b.deadline);
        if (state.sort === 'date') return new Date(b.posted_date) - new Date(a.posted_date);
        if (state.sort === 'company') return (a.company || '').localeCompare(b.company || '');
        return 0;
      });

    var todayDate = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    function statCard(label, value, color) {
      return React.createElement('div', {
        className: 'glass',
        style: { padding: '1.25rem 1.5rem', flex: 1, textAlign: 'center' }
      },
        React.createElement('div', { style: { fontSize: '28px', fontWeight: '800', color: color || '#fff', marginBottom: '4px' } }, value),
        React.createElement('div', { style: { fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px' } }, label)
      );
    }

    return React.createElement('div', { style: { minHeight: '100vh', background: 'linear-gradient(135deg, #0A0F2C 0%, #1A1040 50%, #0D1B3E 100%)' } },
      React.createElement(Navbar, { onFetch: this.handleFetch, fetching: state.fetching }),

      React.createElement('div', { style: { padding: '3rem 2rem', textAlign: 'center', position: 'relative' } },
        React.createElement('div', { style: { position: 'absolute', top: '0', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '300px', background: 'radial-gradient(ellipse, rgba(66,153,225,0.15) 0%, transparent 70%)', pointerEvents: 'none' } }),
        React.createElement('div', { style: { fontSize: '12px', color: '#63B3ED', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' } }, '🇪🇹 Ethiopia\'s #1 Telegram Job Board'),
        React.createElement('h1', { style: { fontSize: '42px', fontWeight: '900', color: '#fff', letterSpacing: '-1px', marginBottom: '12px', lineHeight: '1.1' } },
          'Find Your Next ', React.createElement('span', { style: { background: 'linear-gradient(135deg, #63B3ED, #B794F4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } }, 'Dream Job')
        ),
        React.createElement('p', { style: { fontSize: '15px', color: 'rgba(255,255,255,0.5)', marginBottom: '2.5rem' } }, todayDate + ' · Updated just now'),

        React.createElement('div', { style: { display: 'flex', gap: '16px', maxWidth: '600px', margin: '0 auto', justifyContent: 'center' } },
          statCard('Total Jobs', jobs.length),
          statCard('Closing Soon', urgentCount, '#FC8181'),
          statCard('Channels', uniqueChannels.length, '#68D391')
        )
      ),

      React.createElement('div', { style: { maxWidth: '720px', margin: '0 auto', padding: '0 1rem 4rem' } },
        React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' } },
          React.createElement('div', { style: { fontSize: '15px', fontWeight: '600', color: 'rgba(255,255,255,0.8)' } }, filtered.length + ' jobs found'),
          React.createElement('div', { style: { fontSize: '13px', color: 'rgba(255,255,255,0.3)' } }, 'sorted by ' + state.sort)
        ),

        React.createElement(Filters, {
          search: state.search, setSearch: function(v) { self.setState({ search: v }); },
          filter: state.filter, setFilter: function(v) { self.setState({ filter: v }); },
          sort: state.sort, setSort: function(v) { self.setState({ sort: v }); },
          location: state.location, setLocation: function(v) { self.setState({ location: v }); },
          channel: state.channel, setChannel: function(v) { self.setState({ channel: v }); },
          channels: uniqueChannels
        }),

        state.loading ? React.createElement('div', { style: { textAlign: 'center', padding: '4rem', color: 'rgba(255,255,255,0.3)' } },
          React.createElement('div', { style: { fontSize: '32px', marginBottom: '12px' } }, '⏳'),
          React.createElement('p', null, 'Loading jobs from Telegram...')
        ) : null,

        !state.loading && filtered.length === 0 ? React.createElement('div', { style: { textAlign: 'center', padding: '4rem', color: 'rgba(255,255,255,0.3)' } },
          React.createElement('div', { style: { fontSize: '32px', marginBottom: '12px' } }, '🔍'),
          React.createElement('p', null, 'No jobs found. Try a different search.')
        ) : null,

        filtered.map(function(job) {
          return React.createElement(JobCard, { key: job.id, job: job });
        })
      )
    );
  }
}

export default Home;