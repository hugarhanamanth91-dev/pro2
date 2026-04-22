import React from 'react';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  User,
  Menu,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import './DashboardNavbar.css';

const DashboardNavbar = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="dashboard-navbar glass">
      <div className="navbar-left">
        <button className="mobile-menu-btn">
          <Menu size={20} />
        </button>
        <div className="search-bar">
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search for complaints..." />
        </div>
      </div>

      <div className="navbar-right">
        <button className="nav-icon-btn" onClick={toggleTheme}>
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        <div className="notification-wrapper">
          <button className="nav-icon-btn">
            <Bell size={20} />
            <span className="notification-badge"></span>
          </button>
        </div>

        <div className="user-profile">
          <div className="user-avatar">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="user-info">
            <span className="user-name">{user?.name || 'User'}</span>
            <span className="user-role">{user?.role}</span>
          </div>
          <ChevronDown size={16} className="text-muted" />
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbar;
