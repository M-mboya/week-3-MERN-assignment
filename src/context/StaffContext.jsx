import React, { createContext, useContext, useState } from 'react';

const StaffContext = createContext();

export const StaffProvider = ({ children }) => {
  const [staff, setStaff] = useState([
    { id: 1, name: 'Mike Mboya', role: 'General Manager', status: 'Present' },
    { id: 2, name: 'Scolar Musyoki', role: 'Accountant', status: 'Absent' },
    { id: 3, name: 'Alice Kimani', role: 'HR', status: 'Present' },
    { id: 4, name: 'Oscar Omondi', role: 'Technician', status: 'Annual leave' },
    { id: 5, name: 'Linda Onsongo', role: 'Receptionist', status: 'Maternity leave' },

  ]);

  return (
    <StaffContext.Provider value={{ staff, setStaff }}>
      {children}
    </StaffContext.Provider>
  );
};

export const useStaff = () => useContext(StaffContext);