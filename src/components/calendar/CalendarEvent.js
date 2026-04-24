import React from 'react';
import moment from 'moment';

export const CalendarEvent = ({ event }) => {
    const { title, start, color } = event;
    const timeString = moment(start).format('hh:mm A');
    
    // We pass the color so we can use it for the text of the time.
    const timeStyle = color ? { color: color } : { color: '#22C55E' };

    return (
        <div className="custom-event">
            <p className="custom-event__title">{title}</p>
            <p className="custom-event__time" style={timeStyle}>{timeString}</p>
        </div>
    )
}
