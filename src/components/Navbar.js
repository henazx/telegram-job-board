import React from 'react';
import Logo from './Logo';

function Navbar(props) {
  var onFetch = props.onFetch || function() {};
  var fetching = props.fetching || false;
  var hash = window.location.hash;

  function go(h) {
    window.location.hash = h;
    window.location.reload();
  }

  var links = [
    { label: 'Jobs', hash: '#home' },
    { label: 'Saved', hash: '#saved' },
    { label: 'Channels', hash: '#channels' }
  ];

  return React.createElement('nav', {
    style: {
      background: 'rgba(10, 15, 44, 0.8)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      padding: '0 2rem',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }
  },

    React.createElement('div', {
      style: { display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },
      onClick: function() { go('#home'); }
    },
      React.createElement(Logo, null),
      React.createElement('div', null,
        React.createElement('div', {
          style: { fontSize: '15px', fontWeight: '800', letterSpacing: '-0.3px', background: 'linear-gradient(135deg, #63B3ED, #B794F4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
        }, 'JobRadar ET'),
        React.createElement('div', { style: { fontSize: '10px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.5px', textTransform: 'uppercase' } }, 'Telegram Jobs')
      )
    ),

    React.createElement('div', { style: { display: 'flex', gap: '2rem' } },
      links.map(function(link) {
        var active = hash === link.hash || (link.hash === '#home' && (hash === '' || hash === '#'));
        return React.createElement('span', {
          key: link.hash,
          onClick: function() { go(link.hash); },
          style: {
            fontSize: '14px', fontWeight: active ? '600' : '400',
            color: active ? '#63B3ED' : 'rgba(255,255,255,0.5)',
            cursor: 'pointer',
            borderBottom: active ? '1.5px solid #63B3ED' : '1.5px solid transparent',
            paddingBottom: '2px', transition: 'all 0.2s'
          }
        }, link.label);
      })
    ),

    React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
      React.createElement('span', {
        onClick: function() { go('#admin'); },
        style: { fontSize: '13px', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }
      }, 'Admin'),
      React.createElement('div', {
        style: { display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px', color: '#68D391', background: 'rgba(104,211,145,0.1)', padding: '5px 12px', borderRadius: '20px', border: '1px solid rgba(104,211,145,0.2)' }
      },
        React.createElement('div', { style: { width: '6px', height: '6px', borderRadius: '50%', background: '#68D391' } }),
        'Live'
      ),
      React.createElement('button', {
        onClick: onFetch,
        disabled: fetching,
        style: {
          fontSize: '13px', padding: '9px 20px',
          background: fetching ? 'rgba(255,255,255,0.1)' : 'linear-gradient(135deg, #4299E1, #805AD5)',
          color: '#fff', border: 'none', borderRadius: '8px',
          cursor: fetching ? 'not-allowed' : 'pointer',
          fontWeight: '700', opacity: fetching ? 0.7 : 1,
          boxShadow: fetching ? 'none' : '0 4px 15px rgba(66,153,225,0.4)'
        }
      }, fetching ? 'Fetching...' : 'Fetch Jobs')
    )
  );
}

export default Navbar;