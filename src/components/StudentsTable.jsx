import React, { useState } from 'react';

const StudentsTable = ({ students, onEditStudent, onDeleteStudent }) => {
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [editedStudent, setEditedStudent] = useState({});

  const handleEditClick = (student) => {
    setEditingStudentId(student.id);
    setEditedStudent({ ...student });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'fullName' && !/^[a-zA-Z\s]*$/.test(value)) {
      return;
    }
    if (name === 'contactNumber' && !/^[0-9]*$/.test(value)) {
      return;
    }
    setEditedStudent((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveClick = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editedStudent.emailAddress)) {
      alert('Please enter a valid email address.');
      return;
    }
    onEditStudent(editedStudent);
    setEditingStudentId(null);
    setEditedStudent({});
  };

  const handleCancelEdit = () => {
    setEditingStudentId(null);
    setEditedStudent({});
  };

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-xl p-6 border border-blue-200">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-800">Applied Candidates</h2>
      {students.length === 0 ? (
        <p className="text-gray-600 text-center py-4">No students admitted yet. Fill the form above!</p>
      ) : (
        <table className="min-w-full divide-y divide-blue-200">
          <thead className="bg-blue-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">
                Full Name
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">
                Date of Birth
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">
                Email Address
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">
                Contact Number
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-blue-700 uppercase tracking-wider">
                Grade Level
              </th>
              <th scope="col" className="relative px-6 py-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-blue-50 transition duration-150 ease-in-out">
                {editingStudentId === student.id ? (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="text"
                        name="fullName"
                        value={editedStudent.fullName}
                        onChange={handleChange}
                        className="border rounded px-2 py-1 w-full focus:outline-none focus:ring-blue-300 focus:border-blue-300"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={editedStudent.dateOfBirth}
                        onChange={handleChange}
                        className="border rounded px-2 py-1 w-full focus:outline-none focus:ring-blue-300 focus:border-blue-300"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="email"
                        name="emailAddress"
                        value={editedStudent.emailAddress}
                        onChange={handleChange}
                        className="border rounded px-2 py-1 w-full focus:outline-none focus:ring-blue-300 focus:border-blue-300"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="tel"
                        name="contactNumber"
                        value={editedStudent.contactNumber}
                        onChange={handleChange}
                        className="border rounded px-2 py-1 w-full focus:outline-none focus:ring-blue-300 focus:border-blue-300"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        name="gradeLevel"
                        value={editedStudent.gradeLevel}
                        onChange={handleChange}
                        className="border rounded px-2 py-1 w-full focus:outline-none focus:ring-blue-300 focus:border-blue-300 bg-white"
                      >
                        <option value="Undergraduate">Undergraduate</option>
                        <option value="Masters">Masters</option>
                        <option value="PhD">PhD</option>
                        <option value="High School">High School</option>
                        <option value="Middle School">Middle School</option>
                        <option value="Elementary School">Elementary School</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={handleSaveClick}
                        className="text-green-600 hover:text-green-800 mr-3 transition duration-150 ease-in-out"
                      >
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="text-gray-600 hover:text-gray-900 transition duration-150 ease-in-out"
                      >
                        Cancel
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.fullName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.dateOfBirth}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.emailAddress}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.contactNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {student.gradeLevel}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleEditClick(student)}
                        className="text-blue-600 hover:text-blue-800 mr-3 transition duration-150 ease-in-out"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => onDeleteStudent(student.id)}
                        className="text-red-600 hover:text-red-800 transition duration-150 ease-in-out"
                      >
                        Delete
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentsTable;