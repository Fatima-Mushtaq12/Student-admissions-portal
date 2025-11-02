import React, { useState } from 'react';

const AdmissionForm = ({ onAddStudent }) => {
  const [student, setStudent] = useState({
    fullName: '',
    dateOfBirth: '',
    emailAddress: '',
    contactNumber: '',
    gradeLevel: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'fullName' && !/^[a-zA-Z\s]*$/.test(value)) {
      return; 
    }
    if (name === 'contactNumber' && !/^[0-9]*$/.test(value)) {
      return; 
    }

    setStudent((prevStudent) => ({
      ...prevStudent,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.emailAddress)) {
      alert('Please enter a valid email address.');
      return;
    }
    onAddStudent(student);
    setStudent({
      fullName: '',
      dateOfBirth: '',
      emailAddress: '',
      contactNumber: '',
      gradeLevel: '',
    });
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-xl mb-8 border border-blue-200">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-800">Student Admission Form</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700">Full Name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={student.fullName}
            onChange={handleChange}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
            placeholder="Enter full name "
            required
          />
        </div>
        <div>
          <label htmlFor="dateOfBirth" className="block text-sm font-semibold text-gray-700">Date of Birth</label>
          <input
            type="date"
            id="dateOfBirth"
            name="dateOfBirth"
            value={student.dateOfBirth}
            onChange={handleChange}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
            required
          />
        </div>
        <div>
          <label htmlFor="emailAddress" className="block text-sm font-semibold text-gray-700">Email Address</label>
          <input
            type="email"
            id="emailAddress"
            name="emailAddress"
            value={student.emailAddress}
            onChange={handleChange}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
            placeholder="e.g., example@domain.com"
            required
          />
        </div>
        <div>
          <label htmlFor="contactNumber" className="block text-sm font-semibold text-gray-700">Contact Number</label>
          <input
            type="tel"
            id="contactNumber"
            name="contactNumber"
            value={student.contactNumber}
            onChange={handleChange}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
            placeholder="Enter contact number"
            required
          />
        </div>
        <div>
          <label htmlFor="gradeLevel" className="block text-sm font-semibold text-gray-700">Grade Level Applying For</label>
          <select
            id="gradeLevel"
            name="gradeLevel"
            value={student.gradeLevel}
            onChange={handleChange}
            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out bg-white"
            required
          >
            <option value="">Select Grade Level</option>
            <option value="Undergraduate">Undergraduate</option>
            <option value="Masters">Masters</option>
            <option value="PhD">PhD</option>
            <option value="High School">High School</option>
            <option value="Middle School">Middle School</option>
            <option value="Elementary School">Elementary School</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
        >
          Submit Admission
        </button>
      </form>
    </div>
  );
};

export default AdmissionForm;