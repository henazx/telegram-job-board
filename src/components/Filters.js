import React from 'react';

function Filters(props) {
  var search = props.search;
  var setSearch = props.setSearch;
  var filter = props.filter;
  var setFilter = props.setFilter;
  var sort = props.sort;
  var setSort = props.setSort;
  var location = props.location;
  var setLocation = props.setLocation;
  var channel = props.channel;
  var setChannel = props.setChannel;
  var channels = props.channels || [];

  function btnStyle(active) {
    return {
      fontSize: '12px', padding: '6px 14px', borderRadius: '20px',
      border: '1px solid',
      borderColor: active ? '#63B3ED' : 'rgba(255,255,255,0.1)',
      background: active ? 'rgba(99,179,237,0.2)' : 'transparent',
      color: active ? '#63B3ED' : 'rgba(255,255,255,0.5)',
      cursor: 'pointer', fontWeight: active ? '600' : '400',
      transition: 'all 0.2s'
    };
  }

  function selectStyle() {
    return {
      fontSize: '13px', padding: '8px 12px',
      border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: '8px',
      background: 'rgba(255,255,255,0.05)',
      color: 'rgba(255,255,255,0.7)',
      cursor: 'pointer'
    };
  }

  return React.createElement('div', { style: { marginBottom: '2rem' } },

    React.createElement('div', { style: { position: 'relative', marginBottom: '12px' } },
      React.createElement('span', {
        style: { position: 'absolute', left: '14px', top: '13px', fontSize: '15px', opacity: 0.5 }
      }, '🔍'),
      React.createElement('input', {
        type: 'text',
        placeholder: 'Search jobs, skills, companies...',
        value: search,
        onChange: function(e) { setSearch(e.target.value); },
        style: {
          width: '100%', padding: '12px 16px 12px 42px',
          fontSize: '14px',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '10px',
          background: 'rgba(255,255,255,0.06)',
          color: '#fff', boxSizing: 'border-box',
          backdropFilter: 'blur(10px)'
        }
      })
    ),

    React.createElement('div', { style: { display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' } },
      React.createElement('select', {
        value: location,
        onChange: function(e) { setLocation(e.target.value); },
        style: selectStyle()
      },
        React.createElement('option', { value: '' }, 'All Locations'),
        React.createElement('option', { value: 'addis' }, 'Addis Ababa'),
        React.createElement('option', { value: 'remote' }, 'Remote'),
        React.createElement('option', { value: 'other' }, 'Other')
      ),
      React.createElement('select', {
        value: channel,
        onChange: function(e) { setChannel(e.target.value); },
        style: selectStyle()
      },
        React.createElement('option', { value: '' }, 'All Channels'),
        channels.map(function(c, i) {
          return React.createElement('option', { key: i, value: c }, c);
        })
      )
    ),

    React.createElement('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' } },
      React.createElement('span', { style: { fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginRight: '2px', letterSpacing: '0.5px' } }, 'SORT'),
      React.createElement('button', { style: btnStyle(sort === 'deadline'), onClick: function() { setSort('deadline'); } }, 'Deadline'),
      React.createElement('button', { style: btnStyle(sort === 'date'), onClick: function() { setSort('date'); } }, 'Newest'),
      React.createElement('button', { style: btnStyle(sort === 'company'), onClick: function() { setSort('company'); } }, 'Company'),
      React.createElement('div', { style: { width: '1px', height: '16px', background: 'rgba(255,255,255,0.1)', margin: '0 6px' } }),
      React.createElement('span', { style: { fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginRight: '2px', letterSpacing: '0.5px' } }, 'FILTER'),
      React.createElement('button', { style: btnStyle(filter === 'all'), onClick: function() { setFilter('all'); } }, 'All'),
      React.createElement('button', { style: btnStyle(filter === 'urgent'), onClick: function() { setFilter('urgent'); } }, '🔥 Closing Soon'),
      React.createElement('button', { style: btnStyle(filter === 'remote'), onClick: function() { setFilter('remote'); } }, '🌍 Remote'),
      React.createElement('button', { style: btnStyle(filter === 'today'), onClick: function() { setFilter('today'); } }, 'Today')
    )
  );
}

export default Filters;