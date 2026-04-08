import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Target, 
  CheckSquare, 
  BarChart3, 
  Settings,
  ChevronRight,
  Sparkles
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Contacts', icon: Users, path: '/contacts' },
    { name: 'Leads', icon: Target, path: '/leads' },
    { name: 'Tasks', icon: CheckSquare, path: '/tasks' },
  ];

  return (
    <aside className="sidebar glass">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon">
            <Sparkles size={20} fill="white" />
          </div>
          <h1>Stellar CRM</h1>
        </div>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink 
                to={item.path} 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <item.icon size={20} />
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <NavLink to="/settings" className="nav-link">
          <Settings size={20} />
          <span>Settings</span>
        </NavLink>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .sidebar {
          width: 260px;
          height: 100vh;
          display: flex;
          flex-direction: column;
          padding: 1.5rem 1rem;
          border-right: 1px solid var(--surface-container);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .sidebar-header {
          padding: 1rem 0.5rem 2.5rem;
        }

        .logo-container {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-icon {
          width: 36px;
          height: 36px;
          background: var(--primary-gradient);
          color: white;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(79, 70, 229, 0.3);
        }

        .logo-container h1 {
          font-size: 1.25rem;
          letter-spacing: -0.02em;
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .sidebar-nav {
          flex: 1;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.875rem 1rem;
          border-radius: var(--radius-md);
          color: var(--text-muted);
          font-weight: 500;
          transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
          margin-bottom: 0.25rem;
          position: relative;
        }

        .nav-link:hover {
          background: var(--surface-low);
          color: var(--primary);
        }

        .nav-link.active {
          background: var(--surface-container);
          color: var(--primary);
        }
        
        .nav-link.active::after {
          content: '';
          position: absolute;
          left: -4px;
          top: 50%;
          transform: translateY(-50%);
          width: 4px;
          height: 20px;
          background: var(--primary);
          border-radius: 0 4px 4px 0;
        }

        .sidebar-footer {
          margin-top: auto;
          border-top: 1px solid var(--surface-container);
          padding-top: 1rem;
        }
      `}} />
    </aside>
  );
};

export default Sidebar;
