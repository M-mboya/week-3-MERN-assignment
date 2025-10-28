import React from 'react';

const StaffCard = ({ staffMember }) => {
  const statusColors = {
    Present: 'bg-green-500',
    Absent: 'bg-red-500',
    Late: 'bg-yellow-500',
  };

  return (
    <div className="p-4 border rounded-lg shadow-sm bg-white dark:bg-gray-800">
      <h2 className="text-lg font-semibold">{staffMember.name}</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">{staffMember.role}</p>
      <span
        className={`inline-block mt-2 px-3 py-1 text-sm font-medium text-white rounded-full ${
          statusColors[staffMember.status] || 'bg-gray-500'
        }`}
      >
        {staffMember.status}
      </span>
    </div>
  );
};

export default StaffCard;