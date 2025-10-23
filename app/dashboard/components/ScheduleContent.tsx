'use client';
import React, { useState, ChangeEvent } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Plus, Calendar as CalendarIcon, Clock, Check } from "lucide-react";
import { format } from 'date-fns';
import { agendas as initialAgendas, type AgendaData } from "../../data/data";

const ScheduleContent: React.FC = () => {
  const [events, setEvents] = useState<AgendaData[]>(initialAgendas);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState<AgendaData>({
    title: "",
    date: "",
    startTime: "",
    endTime: "",
    type: "Counseling",
    location: "Face to Face",
    description: "",
  });

  const agendaButtonTypes = ["Counseling", "Routine Interview", "Meeting", "Events"];

  const typeStyling: Record<string, { bgDot: string; border: string; text: string; }> = {
    Counseling: { bgDot: "bg-teal-500", border: "border-teal-500", text: "text-teal-700" },
    "Routine Interview": { bgDot: "bg-orange-500", border: "border-orange-500", text: "text-orange-700" },
    Meeting: { bgDot: "bg-indigo-700", border: "border-indigo-700", text: "text-indigo-700" }, 
    Events: { bgDot: "bg-rose-500", border: "border-rose-500", text: "text-rose-700" },
    Consultation: { bgDot: "bg-indigo-500", border: "border-indigo-500", text: "text-indigo-700" },
  };

  const getActiveButtonClass = (type: string) => {
    return formData.type === type ? "bg-teal-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300";
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOpenModal = () => {
    setFormData({
      title: "",
      date: format(new Date(), 'yyyy-MM-dd'),
      startTime: "09:00",
      endTime: "",
      type: "Counseling",
      location: "Face to Face",
      description: "",
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!formData.title || !formData.date || !formData.startTime || !formData.type) {
      alert("Please fill in all required fields.");
      return;
    }
    const newAgenda: AgendaData = {
        ...formData,
        endTime: formData.endTime || "00:00",
        location: formData.location || "Online",
        description: formData.description || "No description provided.",
    };

    setEvents((prev) => [...prev, newAgenda]);
    setIsModalOpen(false);
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const nextWeekDate = new Date(today);
  nextWeekDate.setDate(today.getDate() + 7);

  const eventsToday = events.filter(
    (e) => new Date(e.date).setHours(0, 0, 0, 0) === today.getTime()
  );

  const eventsUpcoming = events.filter((e) => {
    const eventDate = new Date(e.date);
    return eventDate > today && eventDate < nextWeekDate;
  });

  const eventsNextWeek = events.filter(
    (e) => new Date(e.date).setHours(0, 0, 0, 0) >= nextWeekDate.getTime()
  );

  const renderEventContent = (eventInfo: any) => {
    const eventType = eventInfo.event.extendedProps.type;
    const style = typeStyling[eventType] || typeStyling["Counseling"];
    return (
      <div className={`px-1 py-0.5 text-[8px] text-white font-bold break-words leading-tight w-full text-center ${style.bgDot}`}>
        {eventType}
      </div>
    );
  };

  const AgendaItem: React.FC<{ event: AgendaData }> = ({ event }) => {
    const style = typeStyling[event.type] || typeStyling["Counseling"];
    return (
      <li className={`bg-white shadow-sm rounded-lg border-l-4 ${style.border} flex items-center p-3 gap-4`}>
        <div className="text-center text-gray-500 text-sm font-semibold">
            {event.startTime.substring(0, 5)}
        </div>
        <div className="flex-grow">
            <p className={`font-semibold text-sm ${style.text}`}>{event.type}</p>
            <p className="text-xs text-gray-500">{event.title}</p>
        </div>
      </li>
    );
  };

  return (
    <>
      <style>{`
        .fc { border: none; }
        .fc .fc-toolbar-title { font-size: 1.5rem; font-weight: 700; color: #1f2937; }
        .fc .fc-col-header-cell-cushion, .fc .fc-daygrid-day-number { color: #4b5563; }

        .fc .fc-daygrid-day-top {
          flex-direction: row-reverse; 
          padding: 4px;
          height: auto;
        }

        .fc-daygrid-day-number {
          position: relative;
          margin: 0;
        }

        .fc-daygrid-event-harness {
          margin: 0 !important;
          padding: 0 !important;
          top: .5rem !important;
        }
        
        .fc .fc-event {
          margin-bottom: 1px;
          border-radius: 0;
          border: none;
        }
        
        .fc .fc-event-main {
          padding: 0;
        }

        .fc .fc-day-today {
          background-color: inherit !important;
        }
        .fc .fc-day-today .fc-daygrid-day-number {
          background-color: #03BFBF;
          color: white !important;
          border-radius: 9999px;
          font-weight: 600;
          width: 1.75rem;
          height: 1.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
          position: absolute;
          top: 4px;
          right: 4px;
          z-index: 10;
        }

        .fc .fc-button-primary { background-color: #f3f4f6 !important; border: none !important; color: #1f2937 !important; }
        .fc .fc-button-primary:hover { background-color: #e5e7eb !important; }
        .fc .fc-toolbar.fc-header-toolbar { margin-bottom: 2rem !important; }
        input[type="date"]::-webkit-calendar-picker-indicator,
        input[type="time"]::-webkit-calendar-picker-indicator {
            display: none;
            -webkit-appearance: none;
        }
      `}</style>

      <div className="p-1 text-gray-800 space-y-1">
        <div>
          <p className="text-sm text-gray-500">Admin / Calendar</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white shadow-md rounded-xl p-6">
            <FullCalendar
              plugins={[dayGridPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              events={events.map((e) => ({
                title: e.title,
                date: e.date,
                extendedProps: { type: e.type },
              }))}
              eventContent={renderEventContent}
              height="auto"
              headerToolbar={{
                left: "prev,next",
                center: "title",
                right: "today",
              }}
              dayHeaderFormat={{ weekday: "short" }}
            />
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold">Agendas</h3>
              <button onClick={handleOpenModal} className="text-gray-400 hover:text-teal-500">
                <Plus />
              </button>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
              {Object.entries(typeStyling).map(([key, { bgDot }]) => (
                <div key={key} className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${bgDot}`}></span>
                  <span>{key}</span>
                </div>
              ))}
            </div>
            <div className="space-y-4 h-[calc(100%-6rem)] overflow-y-auto pr-2">
              {eventsToday.length > 0 && (
                <div>
                  <p className="text-xs uppercase text-gray-500 font-semibold mb-2">Today</p>
                  <ul className="space-y-3">{eventsToday.map((event, idx) => (<AgendaItem key={idx} event={event} />))}</ul>
                </div>
              )}
              {eventsUpcoming.length > 0 && (
                 <div>
                   <p className="text-xs uppercase text-gray-500 font-semibold mb-2">Upcoming</p>
                   <ul className="space-y-3">{eventsUpcoming.map((event, idx) => (<AgendaItem key={idx} event={event} />))}</ul>
                 </div>
              )}
              {eventsNextWeek.length > 0 && (
                <div>
                  <p className="text-xs uppercase text-gray-500 font-semibold mb-2">Next Week</p>
                  <ul className="space-y-3">{eventsNextWeek.map((event, idx) => (<AgendaItem key={idx} event={event} />))}</ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {isModalOpen && (
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-sm flex justify-center items-center z-50 p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 text-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-2xl font-bold text-teal-500 mb-6">New Agenda</h3>
              <div className="space-y-5">
                <div>
                  <label htmlFor="agendaTitle" className="block text-sm font-semibold text-gray-600 mb-1">Agenda Title</label>
                  <input
                    type="text" id="agendaTitle" name="title"
                    value={formData.title} onChange={handleChange}
                    className="w-full bg-white border-gray-300 border rounded-lg p-3 text-base focus:ring-2 focus:ring-teal-400 placeholder:text-gray-400"
                    placeholder="Agenda Title/Description"
                  />
                </div>
                <div>
                  <label htmlFor="chooseDate" className="block text-sm font-semibold text-gray-600 mb-1">Choose a Date</label>
                  <div className="relative">
                    <input
                      type="date"
                      id="chooseDate"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full bg-white border-gray-300 border rounded-lg p-3 text-base pr-10 focus:ring-2 focus:ring-teal-400"
                    />
                    <CalendarIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div> 
                 <div>
                   <label htmlFor="scheduleTime" className="block text-sm font-semibold text-gray-600 mb-1">Schedule a Time</label>
                   <div className="relative">
                     <input
                       type="time"
                       id="scheduleTime"
                       name="startTime"
                       value={formData.startTime}
                       onChange={handleChange}
                       className="w-full bg-white border-gray-300 border rounded-lg p-3 text-base pr-10 focus:ring-2 focus:ring-teal-400"
                     />
                     <Clock className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                   </div>
                 </div>
                 <div>
                   <label className="block text-sm font-semibold text-gray-600 mb-3">What's your Agenda?</label>
                   <div className="grid grid-cols-2 gap-3">
                     {agendaButtonTypes.map((type) => (
                       <button
                         key={type}
                         onClick={() => setFormData((prev) => ({ ...prev, type }))}
                         className={`flex items-center justify-center px-4 py-3 rounded-lg font-medium transition-all duration-200 ${getActiveButtonClass(type)}`}
                       >
                         {type}
                         {formData.type === type && <Check className="ml-2 w-4 h-4" />}
                       </button>
                     ))}
                   </div>
                 </div>
               </div>
               <div className="flex justify-center mt-8">
                 <button
                   onClick={handleSave}
                   className="w-full px-5 py-3 bg-teal-500 text-white font-bold text-lg rounded-lg hover:bg-teal-600 transition-colors shadow-lg"
                 >
                   Create Agenda
                 </button>
               </div>
             </div>
           </div>
        )}
      </div>
    </>
  );
};

export default ScheduleContent;
