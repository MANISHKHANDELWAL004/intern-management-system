
import React, { useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "./CalendarPage.css";

const localizer = momentLocalizer(moment);

function CalendarPage() {
  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Team Meeting",
      start: new Date(),
      end: new Date(new Date().getTime() + 60 * 60 * 1000),
      color: "#7c3aed",
    },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [form, setForm] = useState({ title: "", color: "#7c3aed" });
  const [errors, setErrors] = useState({});

  const COLOR_OPTIONS = [
    { label: "Purple", value: "#7c3aed" },
    { label: "Pink",   value: "#ec4899" },
    { label: "Blue",   value: "#3b82f6" },
    { label: "Green",  value: "#10b981" },
    { label: "Orange", value: "#f59e0b" },
    { label: "Red",    value: "#f43f5e" },
  ];

  // Open modal on empty slot click
  const handleSelectSlot = (slotInfo) => {
    setSelectedSlot(slotInfo);
    setSelectedEvent(null);
    setForm({ title: "", color: "#7c3aed" });
    setErrors({});
    setModalOpen(true);
  };

  // Open modal on existing event click
  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setSelectedSlot(null);
    setForm({ title: event.title, color: event.color || "#7c3aed" });
    setErrors({});
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedSlot(null);
    setSelectedEvent(null);
    setForm({ title: "", color: "#7c3aed" });
    setErrors({});
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Event title is required";
    return newErrors;
  };

  const handleSave = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (selectedEvent) {
      // Edit existing
      setEvents((prev) =>
        prev.map((e) =>
          e.id === selectedEvent.id
            ? { ...e, title: form.title, color: form.color }
            : e
        )
      );
    } else {
      // Add new
      setEvents((prev) => [
        ...prev,
        {
          id: Date.now(),
          title: form.title,
          start: selectedSlot.start,
          end: selectedSlot.end,
          color: form.color,
        },
      ]);
    }
    closeModal();
  };

  const handleDelete = () => {
    setEvents((prev) => prev.filter((e) => e.id !== selectedEvent.id));
    closeModal();
  };

  // Custom event style based on color
  const eventStyleGetter = (event) => ({
    style: {
      backgroundColor: event.color || "#7c3aed",
      border: "none",
      borderRadius: "6px",
      color: "#fff",
      fontSize: "12px",
      fontWeight: 600,
      padding: "2px 8px",
    },
  });

  return (
    <div className="calendar-page">
      {/* Header */}
      <div className="calendar-header">
        <div>
          <h2 className="calendar-title">📅 Calendar</h2>
          <p className="calendar-subtitle">Click a date to add an event</p>
        </div>
        <div className="calendar-event-count">
          {events.length} event{events.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* Calendar */}
      <div className="calendar-wrapper">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          selectable
          onSelectSlot={handleSelectSlot}
          onSelectEvent={handleSelectEvent}
          eventPropGetter={eventStyleGetter}
          style={{ height: "70vh" }}
        />
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="cal-modal-overlay" onClick={closeModal}>
          <div className="cal-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="cal-modal-header">
              <h3>{selectedEvent ? "Edit Event" : "Add Event"}</h3>
              <button className="cal-modal-close" onClick={closeModal}>✕</button>
            </div>

            {/* Date info */}
            <div className="cal-date-info">
              📆{" "}
              {selectedEvent
                ? moment(selectedEvent.start).format("DD MMM YYYY")
                : moment(selectedSlot?.start).format("DD MMM YYYY")}
            </div>

            {/* Title input */}
            <div className="cal-form-field">
              <label>Event Title</label>
              <input
                placeholder="e.g. Team Standup"
                value={form.title}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, title: e.target.value }));
                  if (errors.title) setErrors({});
                }}
                className={errors.title ? "input-error" : ""}
                autoFocus
              />
              {errors.title && <span className="field-error">{errors.title}</span>}
            </div>

            {/* Color picker */}
            <div className="cal-form-field">
              <label>Color</label>
              <div className="color-options">
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c.value}
                    className={`color-dot ${form.color === c.value ? "selected" : ""}`}
                    style={{ background: c.value }}
                    title={c.label}
                    onClick={() => setForm((prev) => ({ ...prev, color: c.value }))}
                  />
                ))}
              </div>
            </div>

            {/* Buttons */}
            <div className="cal-modal-actions">
              {selectedEvent && (
                <button className="cal-btn-delete" onClick={handleDelete}>
                  🗑 Delete
                </button>
              )}
              <button className="cal-btn-cancel" onClick={closeModal}>Cancel</button>
              <button className="cal-btn-save" onClick={handleSave}>
                {selectedEvent ? "✓ Update" : "+ Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CalendarPage;