import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import App from './App'; // Contains layout with Sidebar and Outlet
import CreateCrew from './pages/createCrew';
import ReadCrew from './pages/readCrew';
import Homepage from './pages/homepage';
import './index.css'; // optional
import EditCrew from './pages/EditCrew';
import CrewmateDetail from './pages/CrewmateDetail';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Main layout route */}
        <Route path="/" element={<App />}>
          {/* Nested routes rendered inside <Outlet /> in App.jsx */}
          <Route index element={<Homepage />} />
          <Route path="create" element={<CreateCrew />} />
          <Route path="summary" element={<ReadCrew />} />
        </Route>
        <Route path="/edit/:id" element={<EditCrew />} />
        <Route path="/crewmate/:id" element={<CrewmateDetail />} />
        
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
