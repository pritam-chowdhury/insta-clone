import React from 'react';
import { Home, Search, Compass, Film, MessageCircle, Heart, PlusSquare, Menu, LogOut } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { currentUser } from '../data/dummy';
import './Sidebar.css';

const Sidebar = ({ onLogout, onCreateClick }) => {
    const menuItems = [
        { icon: <Home size={24} />, label: 'Home', path: '/' },
        { icon: <Search size={24} />, label: 'Search', path: '/search' }, // Placeholder for now
        { icon: <Compass size={24} />, label: 'Explore', path: '/explore' }, // Placeholder
        { icon: <Film size={24} />, label: 'Reels', path: '/reels' }, // Placeholder
        { icon: <MessageCircle size={24} />, label: 'Messages', path: '/messages' }, // Placeholder
        { icon: <Heart size={24} />, label: 'Notifications', path: '/notifications' }, // Placeholder
        { icon: <PlusSquare size={24} />, label: 'Create', action: onCreateClick },
    ];

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <Link to="/" className="text-decoration-none text-black">
                    <h1 className="logo-text">Instagram</h1>
                </Link>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item, index) => {
                    if (item.path) {
                        return (
                            <NavLink
                                key={index}
                                to={item.path}
                                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                            >
                                <div className="nav-icon">{item.icon}</div>
                                <span className="nav-label">{item.label}</span>
                            </NavLink>
                        );
                    } else {
                        return (
                            <div
                                key={index}
                                className="nav-item"
                                onClick={item.action}
                                style={{ cursor: 'pointer' }}
                            >
                                <div className="nav-icon">{item.icon}</div>
                                <span className="nav-label">{item.label}</span>
                            </div>
                        );
                    }
                })}

                <NavLink
                    to={`/profile/${currentUser.username}`}
                    className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                    <img src={currentUser.avatar} alt="Profile" className="nav-profile-img" />
                    <span className="nav-label">Profile</span>
                </NavLink>
            </nav>

            <div className="sidebar-footer">
                <div className="nav-item" onClick={onLogout} style={{ cursor: 'pointer' }}>
                    <LogOut size={24} />
                    <span className="nav-label">Log out</span>
                </div>
                <div className="nav-item">
                    <Menu size={24} />
                    <span className="nav-label">More</span>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
