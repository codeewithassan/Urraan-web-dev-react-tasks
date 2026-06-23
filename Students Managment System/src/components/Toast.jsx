import React, { useEffect } from 'react';

const Toast = ({ message, type, onClose }) => {

    useEffect(()=>{
        if (message) {
            const timer = setTimeout(()=>{
                onClose()
            }, 2000)
            return ()=> clearTimeout(timer)
        }
    }, [message, onClose]);

  if (!message) return null;

  const isSuccess = type === 'success';
  const bgColor = isSuccess ? 'bg-green-500' : 'bg-red-500';
  const icon = isSuccess ? (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
  ) : (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 toast-animation">
      <div className={`${bgColor} text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 min-w-[250px]`}>
        <div className="shrink-0">{icon}</div>
        <div className="flex-1 font-medium text-sm">{message}</div>
        <button 
            onClick={onClose} 
            className="shrink-0 text-white/80 hover:text-white transition cursor-pointer">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>
    </div>
  );
}

export default Toast;