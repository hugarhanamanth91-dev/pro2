import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  Eye, 
  Filter, 
  Search,
  MoreVertical,
  Reply,
  ArrowRight
} from 'lucide-react';
import Card, { CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { MOCK_COMPLAINTS, COMPLAINT_STATUS } from '../../utils/mockData';
import './Dashboard.css';

const StaffDashboard = ({ activeTab = 'overview' }) => {
  const [complaints, setComplaints] = useState(MOCK_COMPLAINTS.filter(c => c.assignedTo === '2' || c.status === COMPLAINT_STATUS.PENDING));

  const stats = [
    { label: 'Assigned', count: complaints.length, icon: <Clock />, color: 'blue' },
    { label: 'Pending Action', count: complaints.filter(c => c.status === COMPLAINT_STATUS.PENDING).length, icon: <AlertCircle />, color: 'red' },
    { label: 'Recently Resolved', count: 5, icon: <CheckCircle2 />, color: 'green' }
  ];

  return (
    <div className="dashboard-view animate-fade-in">
      <div className="dashboard-header-flex">
        <div>
          <h1>Staff Dashboard</h1>
          <p className="text-muted">Manage complaints assigned to you and respond to students.</p>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <Card key={i} className={`stat-card border-${stat.color}`}>
            <CardContent>
              <div className="stat-content">
                <div className={`stat-icon bg-${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="stat-text">
                  <span className="stat-count">{stat.count}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="table-card">
         <CardHeader className="table-header">
            <CardTitle>Complaint Queue</CardTitle>
            <div className="table-filters">
              <div className="search-box">
                <Search size={16} />
                <input type="text" placeholder="Search by ID or student..." />
              </div>
              <Button variant="outline" size="sm"><Filter size={16} /></Button>
            </div>
         </CardHeader>
         <CardContent className="p-0">
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Complaint Title</th>
                    <th>Student</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map((c) => (
                    <tr key={c.id}>
                      <td><span className="id-tag">{c.id}</span></td>
                      <td>
                        <div className="flex-col">
                          <span className="font-600">{c.title}</span>
                          <span className="text-xs text-muted">{c.category}</span>
                        </div>
                      </td>
                      <td>{c.studentName}</td>
                      <td>
                        <Badge variant={c.status}>{c.status}</Badge>
                      </td>
                      <td>
                        <span className={`priority-indicator ${c.status === 'pending' ? 'high' : 'medium'}`}>
                          {c.status === 'pending' ? 'High' : 'Medium'}
                        </span>
                      </td>
                      <td>
                        <div className="action-btns">
                           <Button variant="secondary" size="sm">
                             <Reply size={16} className="mr-2" /> Respond
                           </Button>
                           <Button variant="ghost" size="sm"><Eye size={16} /></Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
         </CardContent>
      </Card>
    </div>
  );
};

// Simple utility CSS additions for this file
const additionalStyles = `
.flex-col { display: flex; flex-direction: column; }
.text-xs { font-size: 0.75rem; }
.priority-indicator { display: flex; align-items: center; gap: 6px; font-size: 0.875rem; font-weight: 500; }
.priority-indicator::before { content: ""; width: 8px; height: 8px; border-radius: 50%; }
.priority-indicator.high::before { background-color: var(--pending); }
.priority-indicator.medium::before { background-color: var(--in-progress); }
.priority-indicator.low::before { background-color: var(--resolved); }
`;

export default StaffDashboard;
