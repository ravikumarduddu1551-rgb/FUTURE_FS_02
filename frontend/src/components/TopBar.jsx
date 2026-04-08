import React from 'react';
import { Search, Bell, User, Menu } from 'lucide-react';

const TopBar = () => {
  return (
    <header className="top-bar">
      <div className="search-container">
        <Search size={18} className="search-icon" />
        <input type="text" placeholder="Search contacts, deals, or tasks..." />
      </div>

      <div className="top-bar-actions">
        <button className="icon-btn">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>
        
        <div className="user-profile">
          <div className="avatar">
            <User size={20} />
          </div>
          <div className="user-info">
            <p className="user-name">Alex Sterling</p>
            <p className="user-role">Administrator</p>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .top-bar {
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          background: white;
          border-bottom: 1px solid var(--surface-container);
          position: sticky;
          top: 0;
          z-index: 90;
        }

        .search-container {
          display: flex;
          align-items: center;
          background: var(--bg-main);
          padding: 0.6rem 1.25rem;
          border-radius: var(--radius-xl);
          width: 400px;
          gap: 0.75rem;
        }

        .search-icon {
          color: var(--text-muted);
        }

        .search-container input {
          border: none;
          background: transparent;
          outline: none;
          width: 100%;
          font-family: var(--font-ui);
          font-size: 0.875rem;
        }

        .top-bar-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .icon-btn {
          position: relative;
          background: var(--surface-low);
          width: 40px;
          height: 40px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
        }

        .notification-dot {
          position: absolute;
          top: 10px;
          right: 11px;
          width: 8px;
          height: 8px;
          background: var(--error);
          border: 2px solid white;
          border-radius: 50%;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.4rem 0.75rem;
          border-radius: var(--radius-xl);
          transition: background 0.2s;
          cursor: pointer;
        }

        .user-profile:hover {
          background: var(--bg-main);
        }

        .avatar {
          width: 36px;
          height: 36px;
          background: var(--surface-container);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
        }

        .user-info p {
          line-height: 1.2;
        }

        .user-name {
          font-weight: 600;
          font-size: 0.875rem;
        }

        .user-role {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        @media (max-width: 768px) {
          .search-container {
            display: none;
          }
        }
      `}} />
    </header>
  );
};

export default TopBar;
