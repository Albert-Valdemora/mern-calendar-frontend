import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import moment from 'moment';
import Modal from 'react-modal';
import DateTimePicker from 'react-datetime-picker';
import Swal from 'sweetalert2';

import { uiCloseModal } from '../../actions/ui';
import { eventClearActiveEvent, eventStartAddNew, eventStartUpdate } from '../../actions/events';
import './CalendarModal.css';

const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
        background: 'transparent',
        border: 'none',
        padding: 0,
        overflow: 'visible',
    },
    overlay: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(4px)',
        zIndex: 999,
    }
};
Modal.setAppElement('#root');

const now = moment().minutes(0).seconds(0).add(1, 'hours');
const nowPlus1 = now.clone().add(2, 'hours');

const categories = ['Work', 'Personal', 'Family', 'Urgent'];
const eventColors = [
    { name: 'Blue', value: '#3B82F6' },
    { name: 'Green', value: '#22C55E' },
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Red', value: '#EF4444' },
    { name: 'Orange', value: '#F59E0B' },
    { name: 'Pink', value: '#EC4899' },
    { name: 'Teal', value: '#14B8A6' },
];

const initEvent = {
    title: '',
    notes: '',
    start: now.toDate(),
    end: nowPlus1.toDate(),
    category: 'Work',
    color: '#3B82F6'
}

export const CalendarModal = () => {

    const { modalOpen } = useSelector(state => state.ui);
    const { activeEvent } = useSelector(state => state.calendar);
    const dispatch = useDispatch();

    const [dateStart, setDateStart] = useState(now.toDate());
    const [dateEnd, setDateEnd] = useState(nowPlus1.toDate());
    const [titleValid, setTitleValid] = useState(true);

    const [formValues, setFormValues] = useState(initEvent);

    const { notes, title, start, end, category, color } = formValues;

    useEffect(() => {
        if (activeEvent) {
            setFormValues(activeEvent);
        } else {
            setFormValues(initEvent);
        }
    }, [activeEvent, setFormValues])

    const handleInputChange = ({ target }) => {
        setFormValues({
            ...formValues,
            [target.name]: target.value
        });
    }

    const closeModal = () => {
        // TODO: cerrar el modal
        dispatch(uiCloseModal());
        dispatch(eventClearActiveEvent());
        setFormValues(initEvent);
    }

    const handleStartDateChange = (e) => {
        setDateStart(e);
        setFormValues({
            ...formValues,
            start: e
        })
    }

    const handleEndDateChange = (e) => {
        setDateEnd(e);
        setFormValues({
            ...formValues,
            end: e
        })
    }

    const handleSubmitForm = (e) => {
        e.preventDefault();

        const momentStart = moment(start);
        const momentEnd = moment(end);

        if (momentStart.isSameOrAfter(momentEnd)) {
            return Swal.fire('Error', 'La fecha fin debe de ser mayor a la fecha de inicio', 'error');
        }

        if (title.trim().length < 2) {
            return setTitleValid(false);
        }

        if (activeEvent) {
            dispatch(eventStartUpdate(formValues))
        } else {
            dispatch(eventStartAddNew(formValues));
        }

        setTitleValid(true);
        closeModal();
    }

    return (
        <Modal
            isOpen={modalOpen}
            onRequestClose={closeModal}
            style={customStyles}
            closeTimeoutMS={200}
        >
            <div className="event-modal__container">
                <div className="event-modal__header">
                    <h2 className="event-modal__title">
                        {(activeEvent) ? 'Edit Event' : 'New Event'}
                    </h2>
                    <button className="event-modal__close" onClick={closeModal}>
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <form className="event-modal__form" onSubmit={handleSubmitForm}>
                    {/* Event Title */}
                    <div className="event-modal__field">
                        <input
                            type="text"
                            className={`event-modal__title-input ${!titleValid ? 'event-modal__title-input--invalid' : ''}`}
                            placeholder="Event title"
                            name="title"
                            autoComplete="off"
                            value={title}
                            onChange={handleInputChange}
                        />
                    </div>

                    {/* Date & Time Row */}
                    <div className="event-modal__row">
                        <div className="event-modal__field event-modal__field--half">
                            <label className="event-modal__label">Start Date</label>
                            <div className="event-modal__date-wrapper">
                                <span className="material-symbols-outlined">calendar_today</span>
                                <DateTimePicker
                                    onChange={handleStartDateChange}
                                    value={dateStart}
                                    className="event-modal__datepicker"
                                    format="MMM dd, y"
                                    disableClock={true}
                                />
                            </div>
                        </div>
                        <div className="event-modal__field event-modal__field--half">
                            <label className="event-modal__label">Start Time</label>
                            <div className="event-modal__date-wrapper">
                                <span className="material-symbols-outlined">schedule</span>
                                <span className="event-modal__time-display">
                                    {moment(dateStart).format('hh:mm A')}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="event-modal__row">
                        <div className="event-modal__field event-modal__field--half">
                            <label className="event-modal__label">End Date</label>
                            <div className="event-modal__date-wrapper">
                                <span className="material-symbols-outlined">calendar_today</span>
                                <DateTimePicker
                                    onChange={handleEndDateChange}
                                    value={dateEnd}
                                    minDate={dateStart}
                                    className="event-modal__datepicker"
                                    format="MMM dd, y"
                                    disableClock={true}
                                />
                            </div>
                        </div>
                        <div className="event-modal__field event-modal__field--half">
                            <label className="event-modal__label">End Time</label>
                            <div className="event-modal__date-wrapper">
                                <span className="material-symbols-outlined">schedule</span>
                                <span className="event-modal__time-display">
                                    {moment(dateEnd).format('hh:mm A')}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Category & Guests */}
                    <div className="event-modal__row">
                        <div className="event-modal__field event-modal__field--half">
                            <label className="event-modal__label">Category</label>
                            <div className="event-modal__select-wrapper">
                                <select
                                    name="category"
                                    value={category || 'Work'}
                                    onChange={handleInputChange}
                                    className="event-modal__select"
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="event-modal__field event-modal__field--half">
                            <label className="event-modal__label">Add Guests</label>
                            <div className="event-modal__date-wrapper">
                                <span className="material-symbols-outlined">group_add</span>
                                <input type="text" placeholder="Email addresses" className="event-modal__inline-input" />
                            </div>
                        </div>
                    </div>

                    {/* Location */}
                    <div className="event-modal__field">
                        <label className="event-modal__label">Location / Link</label>
                        <div className="event-modal__date-wrapper">
                            <span className="material-symbols-outlined">link</span>
                            <input type="text" placeholder="Add location or video call link" className="event-modal__inline-input" />
                        </div>
                    </div>

                    {/* Description */}
                    <div className="event-modal__field">
                        <label className="event-modal__label">Description</label>
                        <textarea
                            className="event-modal__textarea"
                            placeholder="Add description..."
                            rows="4"
                            name="notes"
                            value={notes}
                            onChange={handleInputChange}
                        ></textarea>
                    </div>

                    {/* Color Picker */}
                    <div className="event-modal__field">
                        <label className="event-modal__label">Color</label>
                        <div className="event-modal__colors">
                            {eventColors.map(c => (
                                <button
                                    key={c.value}
                                    type="button"
                                    className={`event-modal__color-dot ${color === c.value ? 'event-modal__color-dot--active' : ''}`}
                                    style={{ background: c.value }}
                                    onClick={() => handleInputChange({ target: { name: 'color', value: c.value } })}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="event-modal__actions">
                        <button type="button" className="event-modal__btn event-modal__btn--cancel" onClick={closeModal}>
                            Cancel
                        </button>
                        <button type="submit" className="event-modal__btn event-modal__btn--save">
                            <span className="material-symbols-outlined">save</span>
                            {(activeEvent) ? 'Update Event' : 'Create Event'}
                        </button>
                    </div>
                </form>
            </div>
        </Modal>
    )
}
