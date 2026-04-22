import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card, { CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import './LoginPage.css';

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (role) => {
    setLoading(true);
    setError('');
    
    // Simulate API delay
    setTimeout(() => {
      const success = login(role);
      if (success) {
        navigate('/dashboard');
      } else {
        setError('Login failed. Please try again.');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div className="login-container">
      <div className="login-grid">
        <div className="login-sidebar">
           <div className="login-logo">
              <ShieldCheck size={40} />
              <span>EduResolve</span>
           </div>
           <div className="login-sidebar-content">
              <h1>Welcome Back</h1>
              <p>Sign in to your account to manage complaints and stay updated with campus resolutions.</p>
           </div>
           <div className="login-footer">
              <p>&copy; 2024 EduResolve</p>
           </div>
        </div>

        <div className="login-form-area">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="login-card-wrapper"
          >
            <Card className="login-card">
              <CardHeader>
                <CardTitle>Sign In</CardTitle>
                <p className="card-subtitle">Choose your role to enter the dashboard</p>
              </CardHeader>
              <CardContent>
                <div className="role-buttons">
                   <Button 
                    variant="outline" 
                    className="role-btn" 
                    onClick={() => handleLogin('student')}
                    disabled={loading}
                   >
                     Login as Student <ArrowRight size={18} />
                   </Button>
                   <Button 
                    variant="outline" 
                    className="role-btn" 
                    onClick={() => handleLogin('staff')}
                    disabled={loading}
                   >
                     Login as Staff <ArrowRight size={18} />
                   </Button>
                   <Button 
                    variant="primary" 
                    className="role-btn" 
                    onClick={() => handleLogin('admin')}
                    disabled={loading}
                   >
                     Login as Admin <ArrowRight size={18} />
                   </Button>
                </div>

                <div className="divider">
                  <span>OR</span>
                </div>

                <form onSubmit={(e) => e.preventDefault()}>
                  <Input 
                    label="Email Address"
                    placeholder="name@college.edu"
                    defaultValue="admin@college.edu"
                  />
                  <Input 
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    defaultValue="password"
                  />
                  <Button 
                    variant="primary" 
                    className="w-full" 
                    onClick={() => handleLogin('admin')}
                    disabled={loading}
                  >
                    {loading ? 'Signing in...' : 'Sign In'}
                  </Button>
                </form>

                <div className="login-extra">
                   <Link to="/">Back to Home</Link>
                   <a href="#">Forgot password?</a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
