// src/App.js
import React, { useState, useEffect } from 'react';
import AdmissionForm from './components/AdmissionForm';
import StudentsTable from './components/StudentsTable';

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const storedStudents = JSON.parse(localStorage.getItem('students'));
    if (storedStudents) {
      setStudents(storedStudents);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  const handleAddStudent = (newStudent) => {
    setStudents((prevStudents) => [
      ...prevStudents,
      { id: Date.now(), ...newStudent }, 
    ]);
  };

  const handleEditStudent = (updatedStudent) => {
    setStudents((prevStudents) =>
      prevStudents.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student
      )
    );
  };

  const handleDeleteStudent = (id) => {
    setStudents((prevStudents) => prevStudents.filter((student) => student.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-blue-900 tracking-tight leading-tight">Student Admissions Portal</h1>
      </header>

      <main className="container mx-auto max-w-6xl">
        <AdmissionForm onAddStudent={handleAddStudent} />
        <StudentsTable
          students={students}
          onEditStudent={handleEditStudent}
          onDeleteStudent={handleDeleteStudent}
        />
      </main>
    </div>
  );
}

export default App;