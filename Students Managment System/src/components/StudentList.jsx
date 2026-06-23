import React from 'react';
import StudentCard from './StudentCard';

const StudentList = ({ darkMode, students, openModal, handleDelete, handelEdit, confirmToDelete}) => {
  if (students.length === 0) {
    return (
      <div className={`p-12 text-center rounded-xl shadow-sm border border-dashed flex flex-col items-center justify-center transition-colors duration-300 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-300'}`}>
        <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
        </svg>
        <p className="text-xl font-semibold text-gray-500">No Students Found.</p>
      </div>
    );
  }

  return (
    <div className={`overflow-scroll md:max-h-100 max-h-150  rounded-xl shadow-md scrollbar-none transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <table className="w-full text-left border-collapse">
        <thead className='sticky top-0'>
          <tr className={`border-b text-sm font-semibold tracking-wider ${darkMode ? 'bg-gray-700/50 border-gray-700 text-gray-300 backdrop-blur-2xl' : 'bg-gray-100 border-gray-200 text-gray-600'}`}>
            <th className="p-4">Name</th>
            <th className="p-4">Age</th>
            <th className="p-4">Course</th>
            <th className="p-4">Email</th>
            <th className="p-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody 
        className="divide-y divide-gray-200 dark:divide-gray-700">
          {students.map((student)=>{
            return(
              <StudentCard 
              darkMode={darkMode}
              student={student}
              key={student.id}
              openModal={openModal}
              handleDelete={handleDelete}
              handelEdit={handelEdit}
              confirmToDelete={confirmToDelete}
              />
            )
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList