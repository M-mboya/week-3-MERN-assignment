import React from "react";
import { useStaff } from "../context/StaffContext";

const StaffTable = () => {
  const { staff, toggleAttendance } = useStaff();

  return (
    <div className="overflow-x-auto mt-8">
      <table className="min-w-full bg-gray-800 border border-gray-700 rounded-lg shadow-lg">
        <thead>
          <tr className="bg-gray-700 text-gray-200 uppercase text-sm">
            <th className="py-3 px-4 text-left">Name</th>
            <th className="py-3 px-4 text-left">Department</th>
            <th className="py-3 px-4 text-center">Status</th>
          </tr>
        </thead>
        <tbody>
          {staff.map((member) => (
            <tr key={member.id} className="border-t border-gray-700">
              <td className="py-3 px-4">{member.name}</td>
              <td className="py-3 px-4">{member.department}</td>
              <td className="py-3 px-4 text-center">
                <button
                  onClick={() => toggleAttendance(member.id)}
                  className={`px-4 py-2 rounded-md text-white ${
                    member.present ? "bg-green-600" : "bg-red-600"
                  }`}
                >
                  {member.present ? "Present" : "Absent"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StaffTable;