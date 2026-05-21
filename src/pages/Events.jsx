import { useState } from "react";
// import { useNavigate } from "react-router-dom";
import { events, leads, persons } from "../data/mockData";
import { useAuth } from "../context/AuthContext";
import Badge from "../components/Badge";
import Avatar from "../components/Avatar";

const CollectDot = ({ active, label }) => (
  <span
    className={`text-xs px-2 py-0.5 rounded-full border ${active ? "bg-blue-50 border-blue-200 text-blue-600" : "bg-gray-50 border-gray-200 text-gray-300"}`}
  >
    {label}
  </span>
);

export default function Events() {
  const { user } = useAuth();
  //   const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [search, setSearch] = useState("");
  const [leadFilter, setLeadFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const companyEvents = events.filter((e) => e.companyId === user?.companyId);

  const eventLeads = selectedEvent
    ? leads.filter((l) => l.eventId === selectedEvent.id)
    : [];

  const filtered = eventLeads.filter(
    (l) =>
      (l.name.toLowerCase().includes(search.toLowerCase()) ||
        l.company.toLowerCase().includes(search.toLowerCase())) &&
      (leadFilter === "All" || l.leadStatus === leadFilter) &&
      (statusFilter === "All" || l.status === statusFilter),
  );

  const getPersonName = (personId) =>
    persons.find((p) => p.id === personId)?.name || "Unknown";

  if (selectedEvent) {
    return (
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setSelectedEvent(null);
                setSearch("");
                setLeadFilter("All");
                setStatusFilter("All");
              }}
              className="text-sm text-gray-500 hover:text-gray-700 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors"
            >
              ← Events
            </button>
            <div>
              <h1 className="text-xl font-bold text-gray-800">
                {selectedEvent.name}
              </h1>
              <p className="text-xs text-gray-400">
                {selectedEvent.date} · {selectedEvent.location}
              </p>
            </div>
          </div>
          
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-5 flex flex-wrap gap-3 items-center">
             
          <input
            type="text"
            placeholder="Search by name or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 mt-5"
          />
         
          <div  className="flex flex-col">

             <label className="text-xs font-medium text-gray-500 mb-1">
              Lead
            </label>
      <select
            value={leadFilter}
            onChange={(e) => setLeadFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {["All", "Hot", "Warm", "Cold"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          </div>
         
          <div className="flex flex-col">
            <label className="text-xs font-medium text-gray-500 mb-1">
             Status
            </label>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {[
                "All",
                "Interested",
                "Follow Up",
                "Converted",
                "Not Interested",
              ].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* Clear Filters */}
          {(search || leadFilter !== "All" || statusFilter !== "All") && (
            <button
              onClick={() => {
                setSearch("");
                setLeadFilter("All");
                setStatusFilter("All");
              }}
              className="flex items-center gap-1.5 text-xs text-red-500 border border-red-200 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors mt-5"
            >
              ✕ Clear Filters
            </button>
          )}
          <span className="ml-auto text-sm text-gray-400">
            {filtered.length} leads
          </span>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  {[
                    "Name",
                    "Company",
                    "Attended By",
                    "Contact",
                    "Lead",
                    "Status",
                    "Collected",
                    "Date",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left px-4 py-3 text-xs text-gray-500 font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-10 text-gray-400">
                      No leads found
                    </td>
                  </tr>
                ) : (
                  filtered.map((lead, i) => (
                    <tr
                      key={lead.id}
                      className={`border-b border-gray-50 hover:bg-blue-50 transition-colors ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-800">
                            {lead.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {lead.company}
                      </td>
                      <td className="px-4 py-3 text-gray-600">
                        {getPersonName(lead.personId)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-xs text-gray-500">
                            {lead.phone}
                          </span>
                          <span className="text-xs text-gray-400">
                            {lead.email}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge label={lead.leadStatus} />
                      </td>
                      <td className="px-4 py-3">
                        <Badge label={lead.status} />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          <CollectDot active={lead.hasCard} label="Card" />
                          <CollectDot active={lead.hasAudio} label="Audio" />
                          <CollectDot active={lead.hasVideo} label="Video" />
                          <CollectDot
                            active={lead.hasBrochure}
                            label="Brochure"
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-400 text-xs">
                        {lead.date}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Events</h1>
        <p className="text-sm text-gray-400 mt-1">
          Click an event to view its leads
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {companyEvents.length === 0 ? (
          <p className="text-gray-400 text-sm col-span-3">
            No events found for your company.
          </p>
        ) : (
          companyEvents.map((event) => {
            const eventLeadCount = leads.filter(
              (l) => l.eventId === event.id,
            ).length;

            return (
              <div
                key={event.id}
                onClick={() => setSelectedEvent(event)}
                className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 cursor-pointer hover:shadow-md hover:border-blue-200 transition-all group"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-semibold text-gray-800">{event.name}</h3>
                  <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">
                    {event.date}
                  </span>
                </div>

                {/* Location */}
                <p className="text-xs text-gray-400 mb-4">
                  📍 {event.location}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                  <div className="text-center">
                    <p className="text-lg font-bold text-gray-800">
                      {eventLeadCount}
                    </p>
                    <p className="text-xs text-gray-400">Total Leads</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
