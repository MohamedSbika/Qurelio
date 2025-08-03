import { useState, useRef, useEffect } from "react";
import {
  EventInput,
  DateSelectArg,
  EventClickArg,
  EventApi,
} from "@fullcalendar/core";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import axios from "axios";

import { useModal } from "../hooks/useModal";
import PageMeta from "../components/common/PageMeta";
import { Modal } from "../components/ui/modal";

// --- Interfaces ---
interface ApiEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  category: string;
  eventType?: string;
  description?: string;
}

interface CalendarEvent extends EventInput {
  id: string;
  extendedProps: {
    calendar: string;
    eventType?: string;
    description?: string;
  };
}

// --- Main Calendar Component ---
const Calendar: React.FC = () => {
  const [selectedEvent, setSelectedEvent] = useState<EventApi | null>(null);
  const [eventTitle, setEventTitle] = useState("");
  const [eventStartDate, setEventStartDate] = useState("");
  const [eventEndDate, setEventEndDate] = useState("");
  const [eventCategory, setEventCategory] = useState("Primary");
  const [eventType, setEventType] = useState("");
  const [eventDescription, setEventDescription] = useState("");

  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const { isOpen, openModal, closeModal } = useModal();

  const eventColors: { [key: string]: string } = {
    Primary: "#6698FF",  // blue-500
    Success: "#93E9BE",  // green-500
    Warning: "#FAF884",  // yellow-500
    Danger: "#E75480",   // red-500
  };

  const categoryStyles: { [key: string]: { dot: string; radio: string } } = {
    Primary: { dot: "bg-cyan-500", radio: "text-blue-600 focus:ring-blue-500" },
    Success: { dot: "bg-green-300", radio: "text-green-600 focus:ring-green-500" },
    Warning: { dot: "bg-yellow-300", radio: "text-yellow-600 focus:ring-yellow-500" },
    Danger: { dot: "bg-red-500", radio: "text-red-600 focus:ring-red-500" },
  };

  const formatApiEvent = (event: ApiEvent): CalendarEvent => ({
    id: event.id,
    title: event.title,
    start: event.start,
    end: event.end,
    extendedProps: {
      calendar: event.category || "Primary",
      eventType: event.eventType,
      description: event.description,
    },
    className: `event-category-${(event.category || "Primary").toLowerCase()}`,
    color: eventColors[event.category || "Primary"],
  });

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await axios.get<ApiEvent[]>("http://localhost:3001/event");
        setEvents(response.data.map(formatApiEvent));
      } catch (error) {
        console.error("Error fetching events:", error);
      }
    };
    fetchEvents();
  }, []);

  const resetModalFields = () => {
    setSelectedEvent(null);
    setEventTitle("");
    setEventStartDate("");
    setEventEndDate("");
    setEventCategory("Primary");
    setEventType("");
    setEventDescription("");
  };

  const handleOpenModalForNew = (selectInfo?: DateSelectArg) => {
    resetModalFields();
    if (selectInfo) {
        setEventStartDate(selectInfo.startStr);
        setEventEndDate(selectInfo.endStr);
    }
    openModal();
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    resetModalFields();
    const { event } = clickInfo;
    const { extendedProps } = event;

    setSelectedEvent(event);
    setEventTitle(event.title);
    setEventStartDate(event.startStr.split("T")[0]);
    setEventEndDate(event.endStr?.split("T")[0] || "");
    setEventCategory(extendedProps.calendar);
    setEventType(extendedProps.eventType || "");
    setEventDescription(extendedProps.description || "");
    openModal();
  };
  
  const handleModalClose = () => {
      resetModalFields();
      closeModal();
  };

  const handleSubmitEvent = async () => {
    const eventData = {
      title: eventTitle,
      start: eventStartDate,
      end: eventEndDate || undefined, 
      category: eventCategory,
      eventType: eventType,
      description: eventDescription,
    };

    if (!eventTitle || !eventStartDate || !eventCategory) {
      alert("Please fill in the required fields: Title, Start Date, and Category.");
      return;
    }

    try {
      if (selectedEvent) {
        const response = await axios.put<ApiEvent>(`http://localhost:3001/event/${selectedEvent.id}`, eventData);
        setEvents(events.map(e => e.id === selectedEvent.id ? formatApiEvent(response.data) : e));
      } else {
        const response = await axios.post<ApiEvent>("http://localhost:3001/event", eventData);
        setEvents([...events, formatApiEvent(response.data)]);
      }
      handleModalClose();
    } catch (error) {
      console.error("Error saving event:", error);
    }
  };

  const handleDeleteEvent = async () => {
    if (selectedEvent) {
      if (confirm("Are you sure you want to delete this event?")) {
          try {
            await axios.delete(`http://localhost:3001/event/${selectedEvent.id}`);
            setEvents(events.filter(event => event.id !== selectedEvent.id));
            handleModalClose();
          } catch (error) {
            console.error("Error deleting event:", error);
          }
      }
    }
  };

  return (
    <>
      <PageMeta title="Calendar" description="Manage events and schedules" />

      {/* --- Global Styles for Calendar and Events --- */}
      <style>{`
        .fc-button {
            background-color: #f3f4f6;
            color: #374151;
            border: 1px solid #d1d5db;
            padding: 0.5rem 1rem;
            text-transform: capitalize;
            font-size: 0.875rem;
            font-weight: 500;
            transition: background-color 0.2s;
        }
        .fc-button:hover {
            background-color: #e5e7eb;
        }
        .fc-button.fc-button-primary {
            background-color: #3b82f6;
            color: white;
            border: none;
        }
        .fc-button.fc-button-primary:hover {
            background-color: #2563eb;
        }
        .fc-toolbar-title {
            color: #111827;
        }
        .fc-daygrid-day.fc-day-today {
            background-color: #eff6ff;
        }
        .dark .fc-button {
            background-color: #374151;
            color: #d1d5db;
            border-color: #4b5563;
        }
        .dark .fc-button:hover {
            background-color: #4b5563;
        }
        .dark .fc-button.fc-button-primary {
            background-color: #3b82f6;
        }
        .dark .fc-button.fc-button-primary:hover {
            background-color: #2563eb;
        }
        .dark .fc-toolbar-title {
            color: #f9fafb;
        }
        .dark .fc-daygrid-day.fc-day-today {
            background-color: rgba(59, 130, 246, 0.1);
        }
        .event-dot {
            width: 8px;
            height: 8px;
            border-radius: 9999px;
            margin-right: 8px;
            flex-shrink: 0;
        }
        /* Comprehensive event color styling */
        ${Object.entries(eventColors).map(([key, color]) => `
            .event-category-${key.toLowerCase()} {
                background-color: ${color};
                border-color: ${color};
                color: ${key === 'Warning' ? '#1f2937' : 'white'};
            }
            .event-category-${key.toLowerCase()} .event-dot {
                background-color: ${key === 'Warning' ? '#1f2937' : 'white'};
            }
            .dark .event-category-${key.toLowerCase()} {
                background-color: ${color};
                border-color: ${color};
                color: ${key === 'Warning' ? '#1f2937' : 'white'};
            }
            .dark .event-category-${key.toLowerCase()} .event-dot {
                background-color: ${key === 'Warning' ? '#1f2937' : 'white'};
            }
        `).join('')}
      `}</style>

      {/* --- Main Calendar Card --- */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Calendar</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage and schedule events for your team.</p>
            </div>
            <button
                onClick={() => handleOpenModalForNew()}
                className="mt-4 sm:mt-0 w-full sm:w-auto flex items-center justify-center text-white bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-500 dark:hover:bg-blue-600 focus:outline-none dark:focus:ring-blue-800"
            >
                Add Event
            </button>
        </div>

        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          events={events}
          selectable={true}
          select={handleOpenModalForNew}
          eventClick={handleEventClick}
          eventContent={renderEventContent}
          eventClassNames={(arg) => {
            const category = arg.event.extendedProps.calendar || "Primary";
            return [`event-category-${category.toLowerCase()}`];
          }}
        />
      </div>

      {/* --- Add/Edit Event Modal --- */}
      <Modal isOpen={isOpen} onClose={handleModalClose} className="max-w-lg">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-2xl font-bold mb-6 text-blue-700 dark:text-blue-300">
            {selectedEvent ? "Edit Event" : "Add New Event"}
          </h3>
          <form
            className="space-y-5"
            onSubmit={e => {
              e.preventDefault();
              handleSubmitEvent();
            }}
          >
            {/* Title */}
            <div>
              <label htmlFor="event-title" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="event-title"
                value={eventTitle}
                onChange={e => setEventTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
                placeholder="e.g., Weekly Sync"
                required
              />
            </div>
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category <span className="text-red-500">*</span>
              </label>
              <div className="flex flex-wrap gap-4">
                {["Primary", "Success", "Warning", "Danger"].map(key => (
                  <label key={key} htmlFor={`category-${key}`} className="flex items-center gap-2 cursor-pointer">
                    <input
                      id={`category-${key}`}
                      type="radio"
                      name="category"
                      value={key}
                      checked={eventCategory === key}
                      onChange={e => setEventCategory(e.target.value)}
                      className={`w-4 h-4 border-gray-300 focus:ring-2 ${categoryStyles[key]?.radio || ""}`}
                      required
                    />
                    <span className={`inline-block w-3 h-3 rounded-full ${categoryStyles[key]?.dot || ""}`}></span>
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-300">{key}</span>
                  </label>
                ))}
              </div>
            </div>
            {/* Event Type */}
            <div>
              <label htmlFor="event-type" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Event Type
              </label>
              <select
                id="event-type"
                value={eventType}
                onChange={e => setEventType(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select type</option>
                {["Audit", "Action", "Meeting", "Reminder"].map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
            {/* Start & End DateTime */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Start <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  id="start-date"
                  value={eventStartDate}
                  onChange={e => setEventStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
                  required
                />
              </div>
              <div>
                <label htmlFor="end-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  End
                </label>
                <input
                  type="datetime-local"
                  id="end-date"
                  value={eventEndDate}
                  onChange={e => setEventEndDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>
            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                id="description"
                rows={3}
                value={eventDescription}
                onChange={e => setEventDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
                placeholder="Provide a brief summary of the event..."
              />
            </div>
            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-600">
              <div>
                {selectedEvent && (
                  <button
                    onClick={handleDeleteEvent}
                    type="button"
                    className="text-red-600 inline-flex items-center hover:text-white border border-red-600 hover:bg-red-700 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"
                  >
                    Delete
                  </button>
                )}
              </div>
              <div className="flex gap-x-3">
                <button
                  onClick={handleModalClose}
                  type="button"
                  className="text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:bg-gray-600 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-semibold rounded-lg text-sm px-5 py-2.5 text-center shadow-md transition-all dark:from-blue-500 dark:to-cyan-500 dark:hover:from-blue-600 dark:hover:to-cyan-600 dark:focus:ring-blue-800"
                >
                  {selectedEvent ? "Save Changes" : "Create Event"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </Modal>
    </>
  );
};

// --- Custom Event Rendering Function ---
const renderEventContent = (eventInfo: { event: EventApi }) => {
  const category = eventInfo.event.extendedProps.calendar || "Primary";
  const color = eventInfo.event.backgroundColor || eventInfo.event.borderColor || '#3b82f6';
  
  return (
    <div className="flex items-center w-full overflow-hidden p-1">
      <div 
        className="event-dot" 
        style={{ backgroundColor: color === '#f59e0b' ? '#1f2937' : 'white' }}
      ></div>
      <div className="fc-event-title-container flex-grow">
        <div className="fc-event-title font-medium truncate">
          {eventInfo.event.title}
        </div>
      </div>
    </div>
  );
};

export default Calendar;