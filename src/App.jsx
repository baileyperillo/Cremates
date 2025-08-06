import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar';
import { Outlet } from 'react-router-dom';

function App() {
  return (
    <div className="test" style={{ display: 'flex' }}>
      <Sidebar />
      <div style={{ marginLeft: '100px', marginTop: '20px', padding: '20px', width: '100%' }}>
        <Outlet />
      </div>
    </div>
  );
}

export default App;

