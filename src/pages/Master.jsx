import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { leads, events, persons } from "../data/mockData";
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

function SortIcon({ col, sortKey, sortAsc }) {
  return (
    <span className="ml-1 text-gray-300">
      {sortKey === col ? (sortAsc ? "↑" : "↓") : "↕"}
    </span>
  );
}

const ITEMS_PER_PAGE = 8;

export default function Master() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [eventFilter, setEventFilter] = useState("All");
  const [personFilter, setPersonFilter] = useState("All");
  const [leadFilter, setLeadFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortKey, setSortKey] = useState("date");
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);

  const companyPersonIds = persons
    .filter((p) => p.companyId === user?.companyId)
    .map((p) => p.id);
  const companyLeads = leads.filter((l) =>
    companyPersonIds.includes(l.personId)
  );

  const companyEvents = [...new Set(companyLeads.map((l) => l.eventId))]
    .map((id) => events.find((e) => e.id === id))
    .filter(Boolean);
  const companyPersons = persons.filter((p) => p.companyId === user?.companyId);

  const getEventName = (id) =>
    events.find((e) => e.id === id)?.name || "Unknown";
  const getPersonName = (id) =>
    persons.find((p) => p.id === id)?.name || "Unknown";

  const handleSort = (key) => {
    if (sortKey === key) setSortAsc(!sortAsc);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const filtered = companyLeads
    .filter(
      (l) =>
        (l.name.toLowerCase().includes(search.toLowerCase()) ||
          l.company.toLowerCase().includes(search.toLowerCase()) ||
          l.email.toLowerCase().includes(search.toLowerCase())) &&
        (eventFilter === "All" || l.eventId === Number(eventFilter)) &&
        (personFilter === "All" || l.personId === Number(personFilter)) &&
        (leadFilter === "All" || l.leadStatus === leadFilter) &&
        (statusFilter === "All" || l.status === statusFilter)
    )
    .sort((a, b) => {
      const av = a[sortKey] || "";
      const bv = b[sortKey] || "";
      return sortAsc ? (av > bv ? 1 : -1) : av < bv ? 1 : -1;
    });

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Master</h1>
        <p className="text-sm text-gray-400 mt-1">
          All leads across all events and persons
        </p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Leads", value: companyLeads.length, color: "text-gray-800" },
          { label: "Hot Leads", value: companyLeads.filter((l) => l.leadStatus === "Hot").length, color: "text-red-500" },
          { label: "Converted", value: companyLeads.filter((l) => l.status === "Converted").length, color: "text-purple-500" },
          { label: "Events", value: companyEvents.length, color: "text-blue-500" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <p className="text-xs text-gray-400 mb-1">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-5 flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="Search name, company, email..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
        />
        <select
          value={eventFilter}
          onChange={(e) => { setEventFilter(e.target.value); setPage(1); }}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Events</option>
          {companyEvents.map((e) => (
            <option key={e.id} value={e.id}>{e.name}</option>
          ))}
        </select>
        <select
          value={personFilter}
          onChange={(e) => { setPersonFilter(e.target.value); setPage(1); }}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Persons</option>
          {companyPersons.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <select
          value={leadFilter}
          onChange={(e) => { setLeadFilter(e.target.value); setPage(1); }}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {["All", "Hot", "Warm", "Cold"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {["All", "Interested", "Follow Up", "Converted", "Not Interested"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        {(search || eventFilter !== "All" || personFilter !== "All" || leadFilter !== "All" || statusFilter !== "All") && (
          <button
            onClick={() => { setSearch(""); setEventFilter("All"); setPersonFilter("All"); setLeadFilter("All"); setStatusFilter("All"); setPage(1); }}
            className="flex items-center gap-1.5 text-xs text-red-500 border border-red-200 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
          >
            ✕ Clear Filters
          </button>
        )}
        <span className="ml-auto text-sm text-gray-400">{filtered.length} records</span>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {[
                  { key: "name", label: "Name" },
                  { key: "company", label: "Company" },
                  { key: "eventId", label: "Event" },
                  { key: "personId", label: "Collected by" },
                  { key: "leadStatus", label: "Lead" },
                  { key: "status", label: "Status" },
                ].map((col) => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="text-left px-4 py-3 text-xs text-gray-500 font-medium cursor-pointer hover:text-gray-700 select-none"
                  >
                    {col.label}
                    <SortIcon col={col.key} sortKey={sortKey} sortAsc={sortAsc} />
                  </th>
                ))}
                <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium">Collected</th>
                <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium">Contact</th>
                <th
                  className="text-left px-4 py-3 text-xs text-gray-500 font-medium cursor-pointer hover:text-gray-700 select-none"
                  onClick={() => handleSort("date")}
                >
                  Date
                  <SortIcon col="date" sortKey={sortKey} sortAsc={sortAsc} />
                </th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-12 text-gray-400">
                    No records found
                  </td>
                </tr>
              ) : (
                paginated.map((lead, i) => (
                  <tr
                    key={lead.id}
                    onClick={() => navigate(`/lead/${lead.id}`)}
                    className={`border-b border-gray-50 hover:bg-blue-50 transition-colors cursor-pointer ${i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div>
                          <p className="font-medium text-gray-800">{lead.name}</p>
                          <p className="text-xs text-gray-400">{lead.location}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{lead.company}</td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{getEventName(lead.eventId)}</td>
                    <td className="px-4 py-3 text-gray-600 text-xs">{getPersonName(lead.personId)}</td>
                    <td className="px-4 py-3"><Badge label={lead.leadStatus} /></td>
                    <td className="px-4 py-3"><Badge label={lead.status} /></td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        <CollectDot active={lead.hasCard} label="Card" />
                        <CollectDot active={lead.hasAudio} label="Audio" />
                        <CollectDot active={lead.hasVideo} label="Video" />
                        <CollectDot active={lead.hasBrochure} label="Brochure" />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs text-gray-500">{lead.phone}</span>
                        <span className="text-xs text-gray-400">{lead.email}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{lead.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t bg-gray-50">
          <p className="text-xs text-gray-400">
            Showing {Math.min((page - 1) * ITEMS_PER_PAGE + 1, filtered.length)}–{Math.min(page * ITEMS_PER_PAGE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 text-xs border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1 text-xs border rounded-lg ${page === i + 1 ? "bg-blue-600 text-white border-blue-600" : "hover:bg-gray-100"}`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-3 py-1 text-xs border rounded-lg disabled:opacity-40 hover:bg-gray-100"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}