import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  PlusCircle, 
  List, 
  Search, 
  Filter, 
  Eye, 
  MessageSquare,
  Clock,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';
import Card, { CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input, { TextArea } from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import { MOCK_COMPLAINTS, COMPLAINT_STATUS, CATEGORIES } from '../../utils/mockData';
import './Dashboard.css';

const StudentDashboard = ({ activeTab = 'overview' }) => {
  const [tab, setTab] = useState(activeTab);
  const [complaints, setComplaints] = useState(MOCK_COMPLAINTS);
  const [showSuccess, setShowSuccess] = useState(false);

  const stats = [
    { label: 'Total Submitted', count: complaints.length, icon: <List />, color: 'blue' },
    { label: 'Pending', count: complaints.filter(c => c.status === COMPLAINT_STATUS.PENDING).length, icon: <Clock />, color: 'red' },
    { label: 'Resolved', count: complaints.filter(c => c.status === COMPLAINT_STATUS.RESOLVED).length, icon: <CheckCircle2 />, color: 'green' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="dashboard-view animate-fade-in">
      <div className="dashboard-header-flex">
        <div>
          <h1>Student Portal</h1>
          <p className="text-muted">Manage and track your campus concerns.</p>
        </div>
        <div className="header-actions">
           <Button variant={tab === 'new' ? 'primary' : 'outline'} onClick={() => setTab('new')}>
             <PlusCircle size={18} className="mr-2" /> New Complaint
           </Button>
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

      {tab === 'new' ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Card className="form-card">
            <CardHeader>
              <CardTitle>Submit New Complaint</CardTitle>
            </CardHeader>
            <CardContent>
               {showSuccess && (
                 <div className="success-alert glass">
                    <CheckCircle2 color="var(--resolved)" />
                    <span>Complaint submitted successfully!</span>
                 </div>
               )}
               <form onSubmit={handleSubmit}>
                  <div className="form-grid">
                    <Input label="Complaint Title" placeholder="e.g. Broken Wi-Fi in Hostel" required />
                    <div className="input-group">
                       <label className="input-label">Category</label>
                       <select className="input-field">
                         {CATEGORIES.map(cat => <option key={cat}>{cat}</option>)}
                       </select>
                    </div>
                  </div>
                  <TextArea label="Description" placeholder="Describe your issue in detail..." required />
                  <div className="form-actions">
                    <Button type="button" variant="secondary" onClick={() => setTab('overview')}>Cancel</Button>
                    <Button type="submit" variant="primary">Submit Complaint</Button>
                  </div>
               </form>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <Card className="table-card">
           <CardHeader className="table-header">
              <CardTitle>My Complaints</CardTitle>
              <div className="table-filters">
                <div className="search-box">
                  <Search size={16} />
                  <input type="text" placeholder="Search..." />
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
                      <th>Title</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Submitted On</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complaints.map((c) => (
                      <tr key={c.id}>
                        <td><span className="id-tag">{c.id}</span></td>
                        <td><span className="font-600">{c.title}</span></td>
                        <td>{c.category}</td>
                        <td>
                          <Badge variant={c.status}>{c.status}</Badge>
                        </td>
                        <td>{new Date(c.createdAt).toLocaleDateString()}</td>
                        <td>
                          <div className="action-btns">
                             <Button variant="ghost" size="sm"><Eye size={16} /></Button>
                             <Button variant="ghost" size="sm"><MessageSquare size={16} /></Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
           </CardContent>
        </Card>
      )}
    </div>
  );
};

export default StudentDashboard;
