import React from 'react';
import Home from './pages/Home';
import Saved from './pages/Saved';
import Channels from './pages/Channels';
import Admin from './pages/Admin';
import './index.css';

function App() {
  var hash = window.location.hash;
  if (hash === '#saved') return React.createElement(Saved, null);
  if (hash === '#channels') return React.createElement(Channels, null);
  if (hash === '#admin') return React.createElement(Admin, null);
  return React.createElement(Home, null);
}

export default App;