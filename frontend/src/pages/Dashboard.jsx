import React from 'react';
import { useCRM } from '../context/CRMContext';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Clock, 
  ArrowUpRight,
  MoreVertical,
  Calendar
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Jan', revenue: 45000 },
  { name: 'Feb', revenue: 52000 },
  { name: 'Mar', revenue: 48000 },
  { name: 'Apr', revenue: 61000 },
  { name: 'May', revenue: 55000 },
  { name: 'Jun', revenue: 67000 },
];

const MetricCard = ({ title, value, icon: Icon, trend, trendValue, color }) => (
  <div className="card metric-card">
    <div className="metric-header">
      <div className={`icon-wrapper ${color}`}>
        <Icon size={20} />
      </div>
      <button className="more-btn"><MoreVertical size={16} /></button>
    </div>
    <div className="metric-content">
      <p className="metric-title">{title}</p>
      <h3 className="metric-value">{value}</h3>
      <div className="metric-footer">
         <span className={`trend ${trend === 'up' ? 'positive' : 'negative'}`}>
           <ArrowUpRight size={14} /> {trendValue}
         </span>
         <span className="period">since last month</span>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const { contacts, leads, tasks } = useCRM();

  // Calculate some simple metrics based on real state
  const totalRevenue = leads.filter(l => l.stage === 'won').reduce((acc, l) => acc + parseInt(l.value.replace(/,/g, '')), 0);
  const activeLeads = leads.filter(l => l.stage !== 'won').length;
  const pendingTasks = tasks.filter(t => !t.completed).length;

  return (
    <div className="dashboard-page">
      <div className="welcome-section">
        <div className="welcome-text">
          <h1>Welcome, Alex</h1>
          <p>Here's what's happening with Stellar CRM today.</p>
        </div>
        <button className="btn-primary">
          <Calendar size={18} /> View Schedule
        </button>
      </div>

      <div className="metrics-grid">
        <MetricCard 
          title="Won Revenue" 
          value={`$${totalRevenue.toLocaleString()}`} 
          icon={TrendingUp} 
          trend="up" 
          trendValue="+12.5%" 
          color="indigo"
        />
        <MetricCard 
          title="Active Leads" 
          value={activeLeads.toString()} 
          icon={Target} 
          trend="up" 
          trendValue="+5.2%" 
          color="emerald"
        />
        <MetricCard 
          title="Total Contacts" 
          value={contacts.length.toString()} 
          icon={Users} 
          trend="up" 
          trendValue="+8.1%" 
          color="amber"
        />
        <MetricCard 
          title="Tasks Due" 
          value={pendingTasks.toString()} 
          icon={Clock} 
          trend="down" 
          trendValue="-2.3%" 
          color="rose"
        />
      </div>

      <div className="dashboard-content">
        <div className="chart-section card">
          <div className="section-header">
            <h3>Revenue Growth</h3>
            <div className="chart-filters">
              <button className="active">Monthly</button>
              <button>Weekly</button>
            </div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontSize: 12}} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="activity-section card">
          <div className="section-header">
            <h3>Quick Updates</h3>
            <button className="view-all">View All</button>
          </div>
          <div className="activity-list">
             <div className="activity-item">
                <div className="activity-icon-container">
                  <div className="activity-bullet positive"></div>
                </div>
                <div className="activity-info">
                  <p className="activity-title">Live State Synchronized</p>
                  <p className="activity-time">Just now</p>
                </div>
              </div>
              <div className="activity-item">
                <div className="activity-icon-container">
                  <div className="activity-bullet done"></div>
                </div>
                <div className="activity-info">
                  <p className="activity-title">Storage Persistence Active</p>
                  <p className="activity-time">A few seconds ago</p>
                </div>
              </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .dashboard-page {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .welcome-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .welcome-text h1 {
          font-size: 1.875rem;
          letter-spacing: -0.02em;
        }

        .welcome-text p {
          color: var(--text-muted);
          margin-top: 0.25rem;
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
        }

        .metric-card {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .metric-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .icon-wrapper {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-wrapper.indigo { background: rgba(79, 70, 229, 0.1); color: #4F46E5; }
        .icon-wrapper.emerald { background: rgba(16, 185, 129, 0.1); color: #10B981; }
        .icon-wrapper.amber { background: rgba(245, 158, 11, 0.1); color: #F59E0B; }
        .icon-wrapper.rose { background: rgba(244, 63, 94, 0.1); color: #F43F5E; }

        .more-btn {
          background: transparent;
          color: var(--text-muted);
        }

        .metric-title {
          font-size: 0.875rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .metric-value {
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0.25rem 0;
        }

        .metric-footer {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.75rem;
        }

        .trend {
          display: flex;
          align-items: center;
          gap: 0.1rem;
          font-weight: 600;
        }

        .trend.positive { color: #10B981; }
        .trend.negative { color: #F43F5E; }

        .period {
          color: #94A3B8;
        }

        .dashboard-content {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 1.5rem;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .section-header h3 {
          font-size: 1.125rem;
        }

        .chart-filters {
          display: flex;
          background: var(--bg-main);
          padding: 0.25rem;
          border-radius: var(--radius-md);
        }

        .chart-filters button {
          padding: 0.4rem 0.75rem;
          font-size: 0.75rem;
          border-radius: var(--radius-sm);
          font-weight: 500;
          background: transparent;
          color: var(--text-muted);
        }

        .chart-filters button.active {
          background: white;
          color: var(--primary);
          box-shadow: var(--shadow-sm);
        }

        .activity-list {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .activity-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .activity-icon-container {
          display: flex;
          justify-content: center;
        }

        .activity-bullet {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .activity-bullet.positive { background: #10B981; }
        .activity-bullet.done { background: #4F46E5; }

        .activity-info { flex: 1; }
        .activity-title { font-size: 0.875rem; font-weight: 500; }
        .activity-time { font-size: 0.75rem; color: var(--text-muted); }

        .view-all {
          font-size: 0.875rem;
          color: var(--primary);
          font-weight: 600;
          background: transparent;
        }

        @media (max-width: 1200px) {
          .dashboard-content {
            grid-template-columns: 1fr;
          }
        }
      `}} />
    </div>
  );
};

export default Dashboard;
