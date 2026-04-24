import React, { useState, useEffect } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';

import { Navbar } from '../ui/Navbar';
import { messages } from '../../helpers/calendar-messages-es';
import { CalendarEvent } from './CalendarEvent';
import { CalendarModal } from './CalendarModal';

import { uiOpenModal } from '../../actions/ui';

import 'react-big-calendar/lib/css/react-big-calendar.css';
import './CalendarScreen.css';
import 'moment/locale/es';
import { eventSetActive, eventClearActiveEvent, eventStartLoading } from '../../actions/events';
import { AddNewFab } from '../ui/AddNewFab';
import { DeleteEventFab } from '../ui/DeleteEventFab';

moment.locale('es');

const localizer = momentLocalizer(moment);

// Calendar categories with colors
const calendarCategories = [
    { name: 'Work', color: '#3B82F6', checked: true },
    { name: 'Personal', color: '#8B5CF6', checked: true },
    { name: 'Family', color: '#22C55E', checked: false },
    { name: 'Urgent', color: '#EF4444', checked: true },
];

// Sample upcoming events
const upcomingEvents = [
    { month: 'OCT', day: '12', title: 'Design Review', time: '10:00 AM - 11:30 AM' },
    { month: 'OCT', day: '15', title: 'Client Meeting', time: '2:00 PM - 3:00 PM' },
];

export const CalendarScreen = () => {

    const dispatch = useDispatch();
    const { events, activeEvent } = useSelector( state => state.calendar );
    const { uid, name } = useSelector( state => state.auth );

    const validViews = ['month', 'week', 'day', 'agenda'];
    const savedView = localStorage.getItem('lastView');
    const [lastView, setLastView] = useState( validViews.includes(savedView) ? savedView : 'month' );
    const [sidebarDate, setSidebarDate] = useState(new Date());
    const [categories, setCategories] = useState(calendarCategories);

    useEffect(() => {
        dispatch( eventStartLoading() );
    }, [ dispatch ])


    const onDoubleClick = (e) => {
        dispatch( uiOpenModal() );
    }

    const onSelectEvent = (e) => {
        dispatch( eventSetActive( e ) );
    }

    const onViewChange = (e) => {
        setLastView(e);
        localStorage.setItem('lastView', e);
    }

    const onSelectSlot = (e) => {
        dispatch( eventClearActiveEvent() );
    }

    const toggleCategory = (index) => {
        const updated = [...categories];
        updated[index].checked = !updated[index].checked;
        setCategories(updated);
    };

    const eventStyleGetter = ( event, start, end, isSelected ) => {
        // Fallback color if event doesn't have one
        const color = event.color || '#3B82F6';

        const style = {
            backgroundColor: `${color}26`, // 15% opacity background
            borderLeft: `5px solid ${color}`,
            borderRadius: '0 6px 6px 0',
            opacity: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            color: 'white',
            borderTop: 'none',
            borderRight: 'none',
            borderBottom: 'none',
            padding: '4px 8px',
        }

        return { style }
    };

    // Filter events by selected categories
    const activeCategories = categories.filter(c => c.checked).map(c => c.name);
    const filteredEvents = events.filter(e => {
        if (!e.category) return true; // Show events without category
        return activeCategories.includes(e.category);
    });

    // Mini calendar helpers
    const miniCalMonth = moment(sidebarDate);
    const startOfMonth = miniCalMonth.clone().startOf('month');
    const endOfMonth = miniCalMonth.clone().endOf('month');
    const startDay = startOfMonth.clone().startOf('week');
    const endDay = endOfMonth.clone().endOf('week');

    const miniDays = [];
    let day = startDay.clone();
    while (day.isBefore(endDay, 'day') || day.isSame(endDay, 'day')) {
        miniDays.push(day.clone());
        day.add(1, 'day');
    }

    const today = moment();

    return (
        <div className="cal-layout">
            <Navbar />

            <div className="cal-body">
                {/* Sidebar */}
                <aside className="cal-sidebar">
                    <button className="cal-sidebar__create-btn" onClick={() => dispatch(uiOpenModal())}>
                        <span className="material-symbols-outlined">add</span>
                        Create Event
                    </button>

                    {/* Mini Calendar */}
                    <div className="cal-mini">
                        <div className="cal-mini__header">
                            <span className="cal-mini__month-label">
                                {miniCalMonth.format('MMMM YYYY')}
                            </span>
                            <div className="cal-mini__nav">
                                <button onClick={() => setSidebarDate(moment(sidebarDate).subtract(1,'month').toDate())}>
                                    <span className="material-symbols-outlined">chevron_left</span>
                                </button>
                                <button onClick={() => setSidebarDate(moment(sidebarDate).add(1,'month').toDate())}>
                                    <span className="material-symbols-outlined">chevron_right</span>
                                </button>
                            </div>
                        </div>
                        <div className="cal-mini__grid">
                            {['S','M','T','W','T','F','S'].map((d,i) => (
                                <span key={i} className="cal-mini__day-label">{d}</span>
                            ))}
                            {miniDays.map((d,i) => (
                                <span
                                    key={i}
                                    className={`cal-mini__day
                                        ${!d.isSame(miniCalMonth, 'month') ? 'cal-mini__day--other' : ''}
                                        ${d.isSame(today, 'day') ? 'cal-mini__day--today' : ''}
                                    `}
                                >
                                    {d.date()}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* My Calendars */}
                    <div className="cal-categories">
                        <h4 className="cal-sidebar__section-title">MY CALENDARS</h4>
                        {categories.map((cat, idx) => (
                            <label key={idx} className="cal-category">
                                <input
                                    type="checkbox"
                                    checked={cat.checked}
                                    onChange={() => toggleCategory(idx)}
                                />
                                <span className="cal-category__check" style={{borderColor: cat.color, background: cat.checked ? cat.color : 'transparent'}}>
                                    {cat.checked && <span className="material-symbols-outlined">check</span>}
                                </span>
                                <span className="cal-category__name">{cat.name}</span>
                                <span className="cal-category__dot" style={{background: cat.color}}></span>
                            </label>
                        ))}
                    </div>

                    {/* Upcoming Events */}
                    <div className="cal-upcoming">
                        <h4 className="cal-sidebar__section-title">UPCOMING EVENTS</h4>
                        {upcomingEvents.map((ev, idx) => (
                            <div key={idx} className="cal-upcoming__item">
                                <div className="cal-upcoming__date">
                                    <span className="cal-upcoming__month">{ev.month}</span>
                                    <span className="cal-upcoming__day">{ev.day}</span>
                                </div>
                                <div className="cal-upcoming__info">
                                    <p className="cal-upcoming__title">{ev.title}</p>
                                    <p className="cal-upcoming__time">{ev.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* User Profile */}
                    <div className="cal-sidebar__user">
                        <div className="cal-sidebar__user-avatar">
                            <span className="material-symbols-outlined">person</span>
                        </div>
                        <div className="cal-sidebar__user-info">
                            <p className="cal-sidebar__user-name">{name || 'User'}</p>
                            <p className="cal-sidebar__user-email">{name ? `${name.toLowerCase().replace(' ','.')}@studio.com` : 'user@email.com'}</p>
                        </div>
                        <button className="cal-sidebar__settings-btn">
                            <span className="material-symbols-outlined">settings</span>
                        </button>
                    </div>
                </aside>

                {/* Main Calendar Area */}
                <main className="cal-main">
                    <div className="cal-main__header">
                        <div className="cal-main__header-left">
                            <button className="cal-main__nav-btn" onClick={() => {}}>
                                <span className="material-symbols-outlined">chevron_left</span>
                            </button>
                            <button className="cal-main__nav-btn" onClick={() => {}}>
                                <span className="material-symbols-outlined">chevron_right</span>
                            </button>
                            <h2 className="cal-main__title">{moment().format('MMMM YYYY')}</h2>
                        </div>
                        <div className="cal-main__header-right">
                            <div className="cal-main__view-switcher">
                                {['day','week','month','agenda'].map(v => (
                                    <button
                                        key={v}
                                        className={`cal-main__view-btn ${lastView === v ? 'cal-main__view-btn--active' : ''}`}
                                        onClick={() => onViewChange(v)}
                                    >
                                        {v.charAt(0).toUpperCase() + v.slice(1)}
                                    </button>
                                ))}
                            </div>
                            <button className="cal-main__filter-btn">
                                <span className="material-symbols-outlined">filter_list</span>
                                Filter
                            </button>
                        </div>
                    </div>

                    <Calendar
                        localizer={ localizer }
                        events={ filteredEvents }
                        startAccessor="start"
                        endAccessor="end"
                        messages={ messages }
                        eventPropGetter={ eventStyleGetter }
                        onDoubleClickEvent={ onDoubleClick }
                        onSelectEvent={ onSelectEvent }
                        onView={ onViewChange }
                        onSelectSlot={ onSelectSlot }
                        selectable={ true }
                        view={ lastView }
                        components={{
                            event: CalendarEvent
                        }}
                    />
                </main>
            </div>

            { (activeEvent) && <DeleteEventFab /> }
            <CalendarModal />
        </div>
    )
}
