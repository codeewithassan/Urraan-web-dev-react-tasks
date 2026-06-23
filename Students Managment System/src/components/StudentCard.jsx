import React from 'react';

const StudentCard = ({ darkMode , student, openModal, handleDelete, handelEdit, confirmToDelete }) => {
  return (
    
    <tr
      onClick={()=> openModal(student.id)}
      className={`cursor-pointer transition-colors ${darkMode ? 'hover:bg-gray-700/70 border-gray-700' : 'hover:bg-gray-100 border-gray-100'}`}
    >
      <td className="p-4 font-medium">{student.name}</td>
      <td className="p-4">{student.age}</td>
      <td className="p-4">
        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${darkMode ? 'bg-blue-900/40 text-blue-300' : 'bg-blue-100 text-blue-800'}`}>
          {student.course}
        </span>
      </td>
      <td className="p-4 text-gray-500 dark:text-gray-400">{student.email}</td>
      <td className="p-4 flex justify-end items-center gap-1" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={()=> handelEdit(student.id)}
          className="text-blue-500 hover:text-blue-700 p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 transition cursor-pointer "
        >
          <svg
            className="w-4.5 h-4.5 inline"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            ></path>
          </svg>
        </button>
        <button
          onClick={()=> confirmToDelete(student.id)}
          className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 transition cursor-pointer"
        >
          <svg className="w-5 h-5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
          </svg>
        </button>

      </td>
    </tr>
  );
}
export default StudentCard