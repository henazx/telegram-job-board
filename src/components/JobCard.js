import React from 'react';

function JobCard(props) {
  var job = props.job;

  var days = null;
  if (job.deadline) {
    var d = new Date(job.deadline);
    var now = new Date();
    days = Math.ceil((d - now) / 86400000);
  }

  var deadlineText = 'No deadline';
  var deadlineColor = 'rgba(255,255,255,0.3)';
  var deadlineBg = 'rgba(255,255,255,0.05)';
  if (days !== null) {
    if (days < 0) { deadlineText = 'Expired'; deadlineColor = '#FC8181'; deadlineBg = 'rgba(252,129,129,0.1)'; }
    else if (days === 0) { deadlineText = 'Closes today'; deadlineColor = '#FC8181'; deadlineBg = 'rgba(252,129,129,0.1)'; }
    else if (days === 1) { deadlineText = 'Tomorrow'; deadlineColor = '#F6AD55'; deadlineBg = 'rgba(246,173,85,0.1)'; }
    else if (days <= 5) { deadlineText = days + ' days left'; deadlineColor = '#F6AD55'; deadlineBg = 'rgba(246,173,85,0.1)'; }
    else { deadlineText = days + ' days left'; deadlineColor = '#68D391'; deadlineBg = 'rgba(104,211,145,0.1)'; }
  }

  var initials = 'JB';
  if (job.company) {
    initials = job.company.split(' ').map(function(w) { return w[0]; }).join('').slice(0, 2).toUpperCase();
  }

  var gradients = [
    'linear-gradient(135deg, #4299E1, #805AD5)',
    'linear-gradient(135deg, #805AD5, #D53F8C)',
    'linear-gradient(135deg, #38B2AC, #4299E1)',
    'linear-gradient(135deg, #ED8936, #E53E3E)',
    'linear-gradient(135deg, #48BB78, #38B2AC)',
    'linear-gradient(135deg, #667EEA, #764BA2)'
  ];
  var idx = job.company ? job.company.charCodeAt(0) % gradients.length : 0;

  var applyHref = '#';
  var applyLabel = 'Apply Now';
  if (job.apply_link) {
    if (job.apply_type === 'email') { applyHref = 'mailto:' + job.apply_link; applyLabel = 'Email CV'; }
    else if (job.apply_type === 'phone') { applyHref = 'tel:' + job.apply_link; applyLabel = 'Call'; }
    else if (job.apply_type === 'telegram') { applyHref = 'https://t.me/' + job.apply_link.replace('@', ''); applyLabel = 'Apply on Telegram'; }
    else { applyHref = job.apply_link; }
  }

  var savedList = JSON.parse(localStorage.getItem('savedJobs') || '[]');
  var isSaved = savedList.includes(job.id);

  function toggleSave() {
    var list = JSON.parse(localStorage.getItem('savedJobs') || '[]');
    if (list.includes(job.id)) {
      list = list.filter(function(id) { return id !== job.id; });
    } else {
      list.push(job.id);
    }
    localStorage.setItem('savedJobs', JSON.stringify(list));
    window.location.reload();
  }

  return React.createElement('div', {
    className: 'glass-card',
    style: {
      padding: '1.5rem',
      marginBottom: '14px',
      borderLeft: days !== null && days <= 2 ? '3px solid #FC8181' : undefined
    }
  },

    React.createElement('div', { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' } },
      React.createElement('div', { style: { display: 'flex', gap: '12px', alignItems: 'center' } },
        React.createElement('div', {
          style: {
            width: '44px', height: '44px', borderRadius: '12px',
            background: gradients[idx],
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', fontWeight: '800', color: '#fff', flexShrink: 0,
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
          }
        }, initials),
        React.createElement('div', null,
          React.createElement('div', { style: { fontSize: '15px', fontWeight: '700', color: '#fff', marginBottom: '3px' } }, job.title),
          React.createElement('div', { style: { fontSize: '13px', color: 'rgba(255,255,255,0.5)' } }, job.company || 'Unknown')
        )
      ),
      React.createElement('span', {
        style: { fontSize: '12px', color: deadlineColor, background: deadlineBg, padding: '4px 12px', borderRadius: '20px', fontWeight: '600', whiteSpace: 'nowrap', marginLeft: '12px', border: '1px solid ' + deadlineColor + '30' }
      }, deadlineText)
    ),

    React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' } },
      job.location ? React.createElement('span', { style: { fontSize: '12px', color: 'rgba(255,255,255,0.6)', background: 'rgba(255,255,255,0.07)', padding: '3px 10px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' } }, '📍 ' + job.location) : null,
      job.salary ? React.createElement('span', { style: { fontSize: '12px', color: '#68D391', background: 'rgba(104,211,145,0.1)', padding: '3px 10px', borderRadius: '6px', border: '1px solid rgba(104,211,145,0.2)' } }, '💵 ' + job.salary) : null,
      job.channel ? React.createElement('span', { style: { fontSize: '12px', color: '#63B3ED', background: 'rgba(99,179,237,0.1)', padding: '3px 10px', borderRadius: '6px', border: '1px solid rgba(99,179,237,0.2)', fontWeight: '600' } }, job.channel) : null
    ),

    job.description ? React.createElement('p', {
      style: { fontSize: '13px', color: 'rgba(255,255,255,0.6)', lineHeight: '1.7', marginBottom: '12px', padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }
    }, job.description) : null,

    job.skills ? React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' } },
      job.skills.split(',').map(function(s, i) {
        return React.createElement('span', {
          key: i,
          style: { fontSize: '12px', color: '#B794F4', background: 'rgba(183,148,244,0.1)', padding: '3px 10px', borderRadius: '6px', border: '1px solid rgba(183,148,244,0.2)', fontWeight: '500' }
        }, s.trim());
      })
    ) : null,

    React.createElement('div', { style: { borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '14px', display: 'flex', gap: '8px', flexWrap: 'wrap' } },
      job.apply_link ? React.createElement('a', {
        href: applyHref, target: '_blank', rel: 'noreferrer',
        style: { fontSize: '13px', padding: '9px 20px', background: 'linear-gradient(135deg, #4299E1, #805AD5)', color: '#fff', borderRadius: '8px', fontWeight: '700', boxShadow: '0 4px 15px rgba(66,153,225,0.3)' }
      }, applyLabel) : React.createElement('button', {
        style: { fontSize: '13px', padding: '9px 20px', background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.3)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', cursor: 'not-allowed' }
      }, 'No Link'),

      React.createElement('button', {
        onClick: toggleSave,
        style: { fontSize: '13px', padding: '9px 16px', background: isSaved ? 'rgba(246,173,85,0.15)' : 'rgba(255,255,255,0.05)', color: isSaved ? '#F6AD55' : 'rgba(255,255,255,0.5)', border: '1px solid ' + (isSaved ? 'rgba(246,173,85,0.3)' : 'rgba(255,255,255,0.1)'), borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }
      }, isSaved ? '★ Saved' : '☆ Save'),

      React.createElement('button', {
        style: { fontSize: '13px', padding: '9px 16px', background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', cursor: 'pointer' }
      }, 'Cover Letter')
    )
  );
}

export default JobCard;