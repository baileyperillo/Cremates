import { Link } from 'react-router-dom';
import './Sidebar.css'; // optional: for styling

const Sidebar = () => {
  return (
    <div className="sidebar">
      <nav className = "nav">
        {/* style={{ width: '200px', padding: '20px', background: '#eee', height: '100vh' }} */}
        <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/create">Create Crewmate</Link></li>
            <li><Link to="/summary">Summary</Link></li>
          
        </ul>
      </nav>
    </div>
    // <div style={{ background: 'lightblue', width: '200px', height: '100vh' }}>
    //   <p>Sidebar is working</p>
    // </div>
  );
};

export default Sidebar;
