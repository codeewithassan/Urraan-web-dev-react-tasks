import React, { useEffect, useState } from 'react';

const StudentForm = ({ darkMode, setShowForm, students, setStudents, currentStudents, setCurrentStudents, setToast }) => {
  const [formData, setFormData] = useState({ name: '', age: '', email: '', course: 'CS' })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.age > 100 || formData.age < 5) {
      setToast({ message: 'Age must be between 5 and 100', type: 'error' })
      return;
    }
    const isEmailDuplicate = students.find((student) => {
      return formData.email === student.email && currentStudents?.id !== student.id
    })
    
    if (isEmailDuplicate) {
      setToast({ message: 'Email already exists!', type: 'error' })
      return;
    }
    if (currentStudents) {
      const updatedStudents = students.map((student) =>
        student.id === currentStudents.id ? { ...student, ...formData } : student
      )

      setStudents(updatedStudents)
      localStorage.setItem('students', JSON.stringify(updatedStudents))
      setToast({ message: 'Student Updated', type: 'success' })
      setCurrentStudents(null)

    } else {
      const newStudent = {
        id: Date.now(),
        ...formData
      }

      const updatedStudents = [...students, newStudent]
      setStudents(updatedStudents)
      localStorage.setItem("students", JSON.stringify(updatedStudents))
      setToast({ message: 'Student Created', type: 'success' })
      console.log(updatedStudents)
    }

    setShowForm(false)
  }

  useEffect(() => {
    if (currentStudents) {
      setFormData({
        name: currentStudents.name,
        age: currentStudents.age,
        course: currentStudents.course,
        email: currentStudents.email,
      })
    } else {
      setFormData({ name: '', age: '', email: '', course: 'CS' })
    }
  }, [currentStudents])

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className={`w-full max-w-md rounded-xl shadow-2xl p-6 transform transition-all ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
        <h3
          className="text-xl font-bold mb-4 border-b pb-2 dark:border-gray-700">
          {currentStudents ? 'Edit Student Details' : 'Add New Student'}
        </h3>
        <form
          onSubmit={handleSubmit}
          className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full Name</label>
            <input
              onChange={handleInput}
              value={formData.name}
              type="text" name="name" required
              className={`capitalize w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Age</label>
            <input
              onChange={handleInput}
              value={formData.age}
              type="number" name="age" required min="1"
              className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input
              onChange={handleInput}
              value={formData.email}
              type="email" name="email" required
              className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Course</label>
            <select
              onChange={handleInput}
              value={formData.course}
              name="course"
              className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
            >
              <option value="CS">Computer Science</option>
              <option value="Math">Mathematics</option>
              <option value="Physics">Physics</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t dark:border-gray-700">
            <button
              onClick={() => {
                setShowForm(false);
                setCurrentStudents(null);
              }}
              type="button"
              className={`px-4 py-2 rounded-lg text-sm font-medium border cursor-pointer ${darkMode ? 'border-gray-600 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-100'}`}
            >
              Cancel
            </button>
            <button
              type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow cursor-pointer">
              {currentStudents ? 'Update Student' : '+ Add Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default StudentForm