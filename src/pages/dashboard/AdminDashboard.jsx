import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  FileText, 
  PieChart, 
  TrendingUp, 
  UserPlus, 
  Settings,
  MoreHorizontal,
  ArrowUpRight,
  ArrowDownRight,
  Search
} from 'lucide-react';
import Card, { CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { MOCK_COMPLAINTS, MOCK_USERS, COMPLAINT_STATUS } from '../../utils/mockData';
import './Dashboard.css';

const AdminDashboard = ({ activeTab = 'overview' }) => {
  const [tab, setTab] = useState(activeTab);

  const stats = [
    { label: 'Total Complaints', count: 124, trend: '+12%', up: true, icon: <FileText /> },
    { label: 'Active Staff', count: 18, trend: '+2', up: true, icon: <Users /> },
    { label: 'Avg. Resolution', count: '2.4 Days', trend: '-5%', up: false, icon: <TrendingUp /> },
    { label: 'Student Satisfaction', count: '94%', trend: '+3%', up: true, icon: <TrendingUp /> }
  ];

  return (
    <div className="dashboard-view animate-fade-in">
      <div className="dashboard-header-flex">
        <div>
          <h1>Admin Control Panel</h1>
          <p className="text-muted">Monitor system analytics, manage users, and oversee all campus complaints.</p>
        </div>
        <div className="header-actions">
           <Button variant="outline" className="mr-2">
             <Settings size={18} />
           </Button>
           <Button variant="primary">
             <UserPlus size={18} className="mr-2" /> Invite Staff
           </Button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <Card key={i} className="admin-stat-card">
            <CardContent>
              <div className="admin-stat-flex">
                <div className="stat-label-group">
                   <span className="stat-label">{stat.label}</span>
                   <span className="stat-count">{stat.count}</span>
                   <div className={`stat-trend ${stat.up ? 'trend-up' : 'trend-down'}`}>
                      {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      <span>{stat.trend} from last month</span>
                   </div>
                </div>
                <div className="stat-icon-wrapper">
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="admin-grid-layout">
        <Card className="full-width">
           <CardHeader className="table-header">
              <CardTitle>System-wide Complaints</CardTitle>
              <div className="table-filters">
                <div className="search-box">
                  <Search size={16} />
                  <input type="text" placeholder="Search across all categories..." />
                </div>
                <Button variant="secondary" size="sm">Export Data</Button>
              </div>
           </CardHeader>
           <CardContent className="p-0">
              <div className="table-responsive">
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Student</th>
                      <th>Assignment</th>
                      <th>Status</th>
                      <th>Category</th>
                      <th>Resolution Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_COMPLAINTS.map((c) => (
                      <tr key={c.id}>
                        <td><span className="id-tag">{c.id}</span></td>
                        <td>{c.studentName}</td>
                        <td>
                           {c.assignedTo ? (
                             <div className="user-pill">
                               <div className="small-avatar">J</div>
                               <span>Prof. Johnson</span>
                             </div>
                           ) : (
                             <Button variant="ghost" size="sm" className="text-primary">+ Assign</Button>
                           )}
                        </td>
                        <td><Badge variant={c.status}>{c.status}</Badge></td>
                        <td>{c.category}</td>
                        <td>{c.status === 'resolved' ? '1.5 days' : '--'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
           </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
