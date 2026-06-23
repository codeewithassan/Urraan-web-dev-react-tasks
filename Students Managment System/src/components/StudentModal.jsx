import React from 'react';

const StudentModal = ({darkMode , setViewStudent, student }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className={`w-full max-w-lg rounded-xl shadow-2xl p-6 transform transition-all ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
        <h3 className="text-xl font-bold mb-4 border-b pb-2 dark:border-gray-700">Student Details</h3>
        
        <div className="flex flex-col sm:flex-row items-center gap-6 py-4">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center shadow-inner ${darkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-400'}`}>
            <svg className="w-14 h-14" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path>
            </svg>
          </div>
          
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm flex-1 w-full">
            <div>
              <span className="text-xs text-gray-400 font-medium uppercase block">Full Name</span>
              <span className="text-base font-semibold">{student.name}</span>
            </div>
            <div>
              <span className="text-xs text-gray-400 font-medium uppercase block">Age</span>
              <span className="text-base font-semibold">{student.age}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-xs text-gray-400 font-medium uppercase block">Course</span>
              <span className="text-base font-semibold text-blue-500">{student.course}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-xs text-gray-400 font-medium uppercase block">Email</span>
              <span className="text-md font-semibold break-all">{student.email}</span>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t dark:border-gray-700 text-xs text-gray-400 flex justify-between items-center">
          <span></span>
          <button 
            onClick={()=> setViewStudent(null)}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium shadow transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentModal