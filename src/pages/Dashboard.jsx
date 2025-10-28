import React from 'react';
import { useStaff } from '../context/StaffContext';
import StaffCard from '../components/StaffCard';

const Dashboard = () => {
  const { staff } = useStaff();

  return (
    <main className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {staff.map((member) => (
        <StaffCard key={member.id} staffMember={member} />
      ))}
    </main>
  );
};

export default Dashboard;