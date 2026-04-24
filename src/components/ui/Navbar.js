import React, { useState, useRef, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { startLogout } from '../../actions/auth';
import './Navbar.css';

export const Navbar = () => {

    const dispatch = useDispatch();
    const { name } = useSelector( state => state.auth );
    const [showNotifications, setShowNotifications] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const notifRef = useRef(null);
    const searchRef = useRef(null);

    const handleLogout = () => {
        dispatch( startLogout() );
    }

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (notifRef.current && !notifRef.current.contains(e.target)) {
                setShowNotifications(false);
            }
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setShowSearch(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                setShowSearch(prev => !prev);
            }
            if (e.key === 'Escape') {
                setShowSearch(false);
                setShowNotifications(false);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, []);

    return (
        <>
        <nav className="app-nav">
            <div className="app-nav__left">
                <div className="app-nav__brand">
                    <span className="material-symbols-outlined app-nav__logo-icon">calendar_month</span>
                    <span className="app-nav__logo-text">Calendar</span>
                </div>
                <div className="app-nav__search-trigger" onClick={() => setShowSearch(true)}>
                    <span className="material-symbols-outlined">search</span>
                    <span>Search events...</span>
                </div>
            </div>

            <div className="app-nav__center">
                <a href="#dashboard" className="app-nav__link">Dashboard</a>
                <a href="#calendar" className="app-nav__link app-nav__link--active">Calendar</a>
                <a href="#tasks" className="app-nav__link">Tasks</a>
                <a href="#team" className="app-nav__link">Team</a>
            </div>

            <div className="app-nav__right">
                <div className="app-nav__notif-wrapper" ref={notifRef}>
                    <button
                        className="app-nav__icon-btn app-nav__notif-btn"
                        onClick={() => setShowNotifications(!showNotifications)}
                    >
                        <span className="material-symbols-outlined">notifications</span>
                        <span className="app-nav__notif-badge">3</span>
                    </button>

                    {showNotifications && (
                        <div className="notif-dropdown">
                            <div className="notif-dropdown__header">
                                <h4>Notifications</h4>
                                <button className="notif-dropdown__mark-read">Mark all as read</button>
                            </div>
                            <div className="notif-dropdown__list">
                                <div className="notif-item notif-item--unread">
                                    <div className="notif-item__icon notif-item__icon--blue">
                                        <span className="material-symbols-outlined">videocam</span>
                                    </div>
                                    <div className="notif-item__content">
                                        <p className="notif-item__title">Team Standup starting</p>
                                        <p className="notif-item__desc">Daily sync with Product Team</p>
                                        <p className="notif-item__time">Now</p>
                                        <div className="notif-item__actions">
                                            <button className="notif-item__btn notif-item__btn--primary">Join</button>
                                            <button className="notif-item__btn notif-item__btn--secondary">Snooze</button>
                                        </div>
                                    </div>
                                    <span className="notif-item__dot"></span>
                                </div>
                                <div className="notif-item">
                                    <div className="notif-item__icon notif-item__icon--green">
                                        <span className="material-symbols-outlined">calendar_today</span>
                                    </div>
                                    <div className="notif-item__content">
                                        <p className="notif-item__title">Project Review</p>
                                        <p className="notif-item__desc">Reminder: Prepare slides for Q3 review</p>
                                        <p className="notif-item__time">in 15 mins</p>
                                    </div>
                                </div>
                                <div className="notif-item">
                                    <div className="notif-item__icon notif-item__icon--emerald">
                                        <span className="material-symbols-outlined">check_circle</span>
                                    </div>
                                    <div className="notif-item__content">
                                        <p className="notif-item__title">Task Completed</p>
                                        <p className="notif-item__desc">Alex marked "Homepage Redesign" as done</p>
                                        <p className="notif-item__time">2 hours ago</p>
                                    </div>
                                </div>
                            </div>
                            <button className="notif-dropdown__view-all">View all notifications</button>
                        </div>
                    )}
                </div>

                <button className="app-nav__icon-btn">
                    <span className="material-symbols-outlined">settings</span>
                </button>

                <div className="app-nav__user" onClick={handleLogout} title="Sign out">
                    <span className="material-symbols-outlined">account_circle</span>
                </div>
            </div>
        </nav>

        {/* Command Palette / Search Modal */}
        {showSearch && (
            <div className="cmd-palette-overlay" onClick={() => setShowSearch(false)}>
                <div className="cmd-palette" ref={searchRef} onClick={e => e.stopPropagation()}>
                    <div className="cmd-palette__input-row">
                        <span className="material-symbols-outlined">search</span>
                        <input type="text" placeholder="Type a command or search..." autoFocus />
                    </div>
                    <div className="cmd-palette__section">
                        <p className="cmd-palette__label">RECENT</p>
                        <div className="cmd-palette__item cmd-palette__item--active">
                            <span className="material-symbols-outlined">videocam</span>
                            <div>
                                <p className="cmd-palette__item-title">Team Standup</p>
                                <p className="cmd-palette__item-sub">Today, 10:00 AM • Video Call</p>
                            </div>
                        </div>
                        <div className="cmd-palette__item">
                            <span className="material-symbols-outlined">description</span>
                            <div>
                                <p className="cmd-palette__item-title">Q4 Roadmap Planning</p>
                                <p className="cmd-palette__item-sub">Doc • Last opened 2h ago</p>
                            </div>
                        </div>
                    </div>
                    <div className="cmd-palette__section">
                        <p className="cmd-palette__label">ACTIONS</p>
                        <div className="cmd-palette__item">
                            <span className="material-symbols-outlined">add</span>
                            <div><p className="cmd-palette__item-title">Create New Event</p></div>
                        </div>
                        <div className="cmd-palette__item">
                            <span className="material-symbols-outlined">group_add</span>
                            <div><p className="cmd-palette__item-title">Invite Team Member</p></div>
                        </div>
                    </div>
                    <div className="cmd-palette__section">
                        <p className="cmd-palette__label">GO TO</p>
                        <div className="cmd-palette__item">
                            <span className="material-symbols-outlined">settings</span>
                            <div><p className="cmd-palette__item-title">Settings</p></div>
                        </div>
                    </div>
                    <div className="cmd-palette__footer">
                        <span><kbd>↵</kbd> to select</span>
                        <span><kbd>↑↓</kbd> to navigate</span>
                        <span className="cmd-palette__footer-brand">Search by <a href="#cal">Calendar UI</a></span>
                    </div>
                </div>
            </div>
        )}
        </>
    )
}
