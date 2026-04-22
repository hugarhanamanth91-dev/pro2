import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  PlusCircle, 
  MessageSquare, 
  Users, 
  Settings, 
  LogOut,
  ShieldCheck,
  ChevronRight,
  HelpCircle,
  PieChart
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ROLES } from '../../utils/mockData';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const studentLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'New Complaint', path: '/dashboard/new', icon: <PlusCircle size={20} /> },
    { name: 'My Complaints', path: '/dashboard/my-complaints', icon: <FileText size={20} /> },
    { name: 'Messages', path: '/dashboard/messages', icon: <MessageSquare size={20} /> }
  ];

  const staffLinks = [
    { name: 'Overview', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Assigned Issues', path: '/dashboard/assigned', icon: <FileText size={20} /> },
    { name: 'Communication', path: '/dashboard/messages', icon: <MessageSquare size={20} /> }
  ];

  const adminLinks = [
    { name: 'Admin Control', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'All Complaints', path: '/dashboard/all', icon: <FileText size={20} /> },
    { name: 'User Management', path: '/dashboard/users', icon: <Users size={20} /> },
    { name: 'Analytics', path: '/dashboard/analytics', icon: <PieChart size={20} /> },
    { name: 'Settings', path: '/dashboard/settings', icon: <Settings size={20} /> }
  ];

  const getLinks = () => {
    if (user?.role === ROLES.ADMIN) return adminLinks;
    if (user?.role === ROLES.STAFF) return staffLinks;
    return studentLinks;
  };

  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <ShieldCheck />
          <span>EduResolve</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-group">
          <span className="nav-group-label">Main Menu</span>
          {getLinks().map((link) => (
            <NavLink 
              key={link.path} 
              to={link.path} 
              end
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.icon}
              <span className="link-text">{link.name}</span>
              <ChevronRight size={16} className="chevron" />
            </NavLink>
          ))}
        </div>

        <div className="nav-group secondary">
          <span className="nav-group-label">Support</span>
          <NavLink to="/help" className="nav-link">
            <HelpCircle size={20} />
            <span className="link-text">Help Center</span>
          </NavLink>
        </div>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={logout}>
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
