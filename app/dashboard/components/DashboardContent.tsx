'use client';

import React, { useState, ChangeEvent } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";
import {
  consultations,
  previousConsultations,
  stackedChartData,
  flaggedStudentsChartData,
  flaggedStudentsTotal,
  type Consultation
} from "../../data/data"; // Make sure this path is correct
import { Search, Filter } from "lucide-react";


const DashboardContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("Upcoming Consultations");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showFilterDropdown, setShowFilterDropdown] = useState<boolean>(false);
  const [sessionTypeFilter, setSessionTypeFilter] = useState<string>("All");

  // Colors reordered to match the image: Purple (Injured), Teal (II)
  const PIE_COLORS = ["#a78bfa", "#2dd4bf", "#fb923c"]; // Purple, Teal, Orange

  // --- FILTERING LOGIC ---
  const upcomingConsultations: Consultation[] = consultations
    .filter((c) => {
      if (sessionTypeFilter === "All") return true;
      return c.type.toLowerCase() === sessionTypeFilter.toLowerCase();
    })
    .filter(
      (c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const filteredPreviousConsultations: Consultation[] = previousConsultations
    .filter((c) => {
      if (sessionTypeFilter === "All") return true;
      return c.type.toLowerCase() === sessionTypeFilter.toLowerCase();
    })
    .filter(
      (c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.email.toLowerCase().includes(searchQuery.toLowerCase())
    );


  // Badge styling updated to match image (Teal for Counseling, Purple for others)
  const renderSessionTypeBadge = (type: string) => {
    const isCounseling = type.toLowerCase() === "counseling";
    const bgColor = isCounseling ? "bg-teal-100" : "bg-purple-100";
    const textColor = isCounseling ? "text-teal-700" : "text-purple-700";
    return (
      <span
        className={`px-3 py-1 text-xs font-semibold rounded-full ${bgColor} ${textColor}`}
      >
        {type}
      </span>
    );
  };

  const filterOptions = ["All", "Counseling", "Routine Interview", "Meeting", "Event", "Consultation"];


  return (
    <div className="flex flex-col h-full space-y-8 text-gray-800">
      {/* Header */}
      <div>
        <p className="text-sm text-gray-500">Counselor / Dashboard</p>
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome, Sir John Doe!
        </h1>
      </div>

      {/* Bar and Donut charts now in a 2-column grid to match the image layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Bar Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Consultation Statistics
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stackedChartData}
                margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
              >
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#6B7280" }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: "#6B7280" }}
                />
                <Tooltip
                  cursor={{ fill: "rgba(239, 246, 255, 0.5)" }}
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.75rem",
                  }}
                />
                <Legend verticalAlign="bottom" height={36}/>
                {/* Changed fill color to dark purple to match image */}
                <Bar dataKey="Current Week" stackId="a" fill="#5b21b6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Last Week" stackId="a" fill="#2dd4bf" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Flagged Students Donut Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6">
            Flagged Students
          </h3>
          <div className="h-64 relative flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={flaggedStudentsChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  labelLine={false}
                >
                  {flaggedStudentsChartData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={PIE_COLORS[index % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Legend verticalAlign="bottom" height={36}/>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "0.75rem",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-4xl font-bold text-gray-800">{flaggedStudentsTotal}</span>
            </div>
          </div>
        </div>
  
      </div>

      {/* Consultations Table */}
      <div className="bg-white rounded-xl shadow-sm">
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <div className="flex items-center gap-4">
            <h3 className="font-bold text-lg">Consultations</h3>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setActiveTab("Upcoming Consultations")}
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-all ${
                  activeTab === "Upcoming Consultations"
                    ? "bg-white text-gray-800 shadow-sm"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                Upcoming Consultations
              </button>
              <button
                onClick={() => setActiveTab("Previous Consultations")}
                className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-all ${
                  activeTab === "Previous Consultations"
                    ? "bg-white text-gray-800 shadow-sm"
                    : "text-gray-600 hover:bg-gray-200"
                }`}
              >
                Previous Consultations
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  setSearchQuery(e.target.value)
                }
                placeholder="Search..."
                className="w-full max-w-xs pl-10 pr-4 py-2 bg-gray-100 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 text-gray-700"
              />
            </div>
            {/* --- FUNCTIONAL FILTER BUTTON & DROPDOWN --- */}
            <div className="relative">
              <button
                onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                className={`flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors ${
                  sessionTypeFilter !== 'All' ? 'text-teal-500' : 'text-gray-700'
                }`}
              >
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </button>
              {showFilterDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-10">
                  <ul className="py-1">
                    {filterOptions.map(option => (
                      <li key={option}>
                        <button
                          onClick={() => {
                            setSessionTypeFilter(option);
                            setShowFilterDropdown(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          {option}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                  Session Type
                </th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-left font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {(activeTab === "Upcoming Consultations"
                ? upcomingConsultations
                : filteredPreviousConsultations
              ).map((c, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                    {c.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {c.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {renderSessionTypeBadge(c.type)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {c.time}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                    {c.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;
