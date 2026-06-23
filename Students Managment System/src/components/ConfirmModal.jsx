import React from 'react';

const ConfirmModal = ({ darkMode, isOpen, onCancel, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className={`w-full max-w-sm rounded-xl shadow-2xl p-6 transform transition-all ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
        
        <div className="flex flex-col items-center text-center">
          {/* Warning Icon */}
          <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-4 dark:bg-red-900/30 dark:text-red-400">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
          </div>
          
          <h3 className="text-xl font-bold mb-2">Are you sure?</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
            Do you really want to delete this student? This action cannot be undone.
          </p>

          <div className="flex justify-center gap-3 w-full">
            <button 
              onClick={onCancel}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium border w-full transition ${darkMode ? 'border-gray-600 hover:bg-gray-700 text-gray-300' : 'border-gray-300 hover:bg-gray-100 text-gray-700'}`}
            >
              No, Cancel
            </button>
            <button 
              onClick={onConfirm}
              className="px-5 py-2.5 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-700 text-white shadow transition w-full"
            >
              Yes, Delete
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ConfirmModal;