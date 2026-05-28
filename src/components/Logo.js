import React from 'react';

function Logo() {
  return React.createElement('div', {
    style: {
      width: '36px', height: '36px', borderRadius: '10px',
      background: 'linear-gradient(135deg, #4299E1, #805AD5)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontSize: '14px', fontWeight: '900',
      boxShadow: '0 0 20px rgba(66,153,225,0.5)'
    }
  }, 'JR');
}

export default Logo;