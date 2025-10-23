'use client';

import React, { useState, ChangeEvent, useRef, useEffect } from "react";
import Image from "next/image";
import { students as initialStudents, type Student } from "../../data/data";
import { Filter, X } from "lucide-react";

const adminUser = {
  name: "John Doe",
  password: "pass123"
};

const obscureEmail = (email: string): string => {
  const [name, domain] = email.split('@');
  if (name.length <= 3) {
    return `${name}***@${domain}`;
  }
  return `${name.substring(0, 3)}***@${domain}`;
};

const StudentsContent: React.FC = () => {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [isFilterOpen, setIsFilterOpen] = useState<boolean>(false);
  const filterRef = useRef<HTMLDivElement>(null);

  const handleOpenPasswordModal = () => {
    if (isUnlocked) return;
    setIsPasswordModalOpen(true);
  };

  const handleClosePasswordModal = () => {
    setIsPasswordModalOpen(false);
    setPassword("");
    setPasswordError("");
  };

  const handlePasswordSubmit = () => {
    // Any password will unlock
    setIsUnlocked(true);
    handleClosePasswordModal();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredStudents = initialStudents.filter((student) => {
    if (statusFilter === "All") return true;
    return student.status === statusFilter;
  });

  const StudentCard: React.FC<{ student: Student; isUnlocked: boolean; }> = ({ student, isUnlocked }) => {
    // --- START: MODIFIED STYLES ---
    // Updated styles to match the image's vibrant colors
    const statusStyles: Record<string, { iconBg: string; text: string; }> = {
      Excelling:  { iconBg: "bg-cyan-500",    text: "text-green-600" },
      Thriving:   { iconBg: "bg-cyan-500",    text: "text-green-600" },
      Struggling: { iconBg: "bg-yellow-400",  text: "text-yellow-600" }, // Matched icon to text
      "In-crisis":{ iconBg: "bg-red-400",     text: "text-red-600" },    // Matched icon to text
    };
    // --- END: MODIFIED STYLES ---
    const style = statusStyles[student.status] || { iconBg: "bg-gray-400", text: "text-gray-500" };

    const handleSendEmail = () => {
      if (isUnlocked) {
        window.location.href = `mailto:${student.email}`;
      }
    };

    return (
      // --- START: MODIFIED CARD CONTAINER ---
      // Changed bg, rounding, and padding
      <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center h-96">
        {/* Icon Container - Increased size */}
        <div className={`w-40 h-40 rounded-full flex items-center justify-center mb-6 bg-deepPurple ${style.iconBg}`}>
          {/* Icon Image - Increased size */}
          <Image
            src="/images/StudentIcon.png" // This is assumed to be the white vector-like icon
            alt="Student Icon"
            width={200}
            height={200}
          />
        </div>
        {/* --- END: MODIFIED CARD CONTAINER --- */}

        {/* Student Info (Name/Course) - Show only if unlocked */}
        {isUnlocked ? (
          <>
            <p className="text-lg font-bold text-gray-800">{student.name}</p>
            <p className="text-sm text-gray-500 mb-1">{student.course}</p>
          </>
        ) : (
          // In the locked state, we show nothing here to match Figma/Image
          null
        )}

        {/* Email */}
        <p className="text-sm text-gray-600 mb-1">
          {isUnlocked ? student.email : obscureEmail(student.email)}
        </p>
        
        {/* Status */}
        <p className={`text-sm font-medium mb-4 ${style.text}`}>
          {student.status}
        </p>

        {/* Button - Increased vertical padding (py-3) */}
        <button
          onClick={isUnlocked ? handleSendEmail : handleOpenPasswordModal}
          className={`w-full mt-auto font-semibold py-3 px-4 rounded-full transition-colors ${ // Changed py-2 to py-3
            isUnlocked
              ? 'bg-cyan-500 text-white hover:bg-teal-600'
              : 'bg-cyan-500 text-white hover:bg-teal-600'
          }`}
        >
          {isUnlocked ? 'Send Email' : 'View'}
        </button>
      </div>
    );
  };

  const statusOptions = ["All", "Excelling", "Thriving", "Struggling", "In-crisis"];

  return (
    <>
      {/* --- START: MODIFIED PAGE CONTAINER --- */}
      {/* Changed bg-white to bg-gray-100 to make cards stand out */}
      <div className="p-8 bg-white-100 text-gray-800 min-h-screen">
      {/* --- END: MODIFIED PAGE CONTAINER --- */}
      
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-sm text-gray-600">Students / Classification</p>
            <h1 className="text-3xl font-bold text-cyan-500">Classification</h1>
          </div>

          {/* Filter */}
    <div className="relative" ref={filterRef}>
  <button
    onClick={() => setIsFilterOpen(!isFilterOpen)}
    className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-200 transition-colors shadow-sm border border-gray-200"
  >
    {/* Filter icon fully black */}
    <Filter className="w-5 h-5 text-black" />
    <span className="font-semibold">Filter</span>
  </button>
  {isFilterOpen && (
    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 z-10">
      <ul className="py-1">
        {statusOptions.map(option => (
          <li key={option}>
            <button
              onClick={() => {
                setStatusFilter(option);
                setIsFilterOpen(false);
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

        {/* Student Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} isUnlocked={isUnlocked} />
          ))}
        </div>
      </div>

      {/* Password Modal */}
      {isPasswordModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center relative">
            <button onClick={handleClosePasswordModal} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <X size={24}/>
            </button>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Password Required</h3>
            <p className="text-gray-500 mb-6">Please enter your admin password to proceed.</p>
            <div className="space-y-4">
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
                onKeyDown={(e) => e.key === 'Enter' && handlePasswordSubmit()}
                placeholder="Enter your password"
                className={`w-full border ${passwordError ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3 text-base focus:ring-2 focus:ring-cyan-400`}
              />
              {passwordError && <p className="text-red-500 text-sm text-left">{passwordError}</p>}
              <button
                onClick={handlePasswordSubmit}
                className="w-full px-5 py-3 bg-cyan-500 text-white font-bold text-lg rounded-lg hover:bg-cyan-600 transition-colors shadow-lg"
              >
                Log In
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentsContent;