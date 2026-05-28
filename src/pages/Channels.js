import React from 'react';
import Navbar from '../components/Navbar';

var channelList = [
  { name: 'Ethio Jobs Hubs', handle: '@Ethiojobshubs', description: 'General Ethiopian job listings', jobs: 10 },
  { name: 'Ethio Jobs 03', handle: '@ethiojobs03', description: 'Daily Ethiopian job vacancies', jobs: 10 },
  { name: 'Ethio Job 1', handle: '@ethio_job1', description: 'Ethiopian job opportunities', jobs: 10 }
];

function Channels() {
  return React.createElement('div', { style: { minHeight: '100vh', background: 'linear-gradient(135deg, #0A0F2C 0%, #1A1040 50%, #0D1B3E 100%)' } },
    React.createElement(Navbar, { onFetch: function() {}, fetching: false }),
    React.createElement('div', { style: { maxWidth: '720px', margin: '0 auto', padding: '3rem 1rem' } },
      React.createElement('h1', { style: { fontSize: '28px', fontWeight: '800', color: '#fff', marginBottom: '6px', letterSpacing: '-0.5px' } }, 'Connected Channels'),
      React.createElement('p', { style: { fontSize: '14px', color: 'rgba(255,255,255,0.4)', marginBottom: '2rem' } }, channelList.length + ' Telegram channels'),

      channelList.map(function(ch, i) {
        return React.createElement('div', {
          key: i, className: 'glass-card',
          style: { padding: '1.5rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '16px' }
        },
          React.createElement('div', {
            style: { width: '50px', height: '50px', borderRadius: '14px', background: 'linear-gradient(135deg, #4299E1, #805AD5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0, boxShadow: '0 4px 15px rgba(66,153,225,0.3)' }
          }, '📢'),
          React.createElement('div', { style: { flex: 1 } },
            React.createElement('div', { style: { fontSize: '15px', fontWeight: '700', color: '#fff', marginBottom: '3px' } }, ch.name),
            React.createElement('div', { style: { fontSize: '13px', color: '#63B3ED', marginBottom: '3px' } }, ch.handle),
            React.createElement('div', { style: { fontSize: '12px', color: 'rgba(255,255,255,0.4)' } }, ch.description)
          ),
          React.createElement('div', { style: { textAlign: 'right' } },
            React.createElement('div', { style: { fontSize: '12px', color: '#68D391', background: 'rgba(104,211,145,0.1)', padding: '4px 12px', borderRadius: '20px', border: '1px solid rgba(104,211,145,0.2)', marginBottom: '6px' } }, '● Active'),
            React.createElement('div', { style: { fontSize: '12px', color: 'rgba(255,255,255,0.3)' } }, ch.jobs + ' jobs pulled')
          )
        );
      }),

      React.createElement('div', {
        className: 'glass',
        style: { marginTop: '1.5rem', padding: '1.5rem', textAlign: 'center' }
      },
        React.createElement('p', { style: { fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: '0 0 8px' } }, 'Want to add more channels?'),
        React.createElement('p', { style: { fontSize: '12px', color: 'rgba(255,255,255,0.25)' } }, 'Edit the channel list in backend/gramfetcher.js')
      )
    )
  );
}

export default Channels;