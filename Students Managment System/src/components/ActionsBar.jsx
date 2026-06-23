import React from 'react';

const ActionsBar = ({ darkMode, setShowForm, searchQuery, setSearchQuery, filterCourse, setFilterCourse, dataToExport, setToast}) => {

  
  const downloadCSV = () =>{
    if (dataToExport.length === 0) {
      setToast({message: 'No data to export!', type: 'error'})
    } else {
      
      let CSV = "Name, Age, Course, Email\n"
      dataToExport.map((e)=>{
        CSV += `${e.name}, ${e.age}, ${e.course}, ${e.email}\n;`
      })
      
      const url = new Blob([CSV], {type: 'text/charset=utf-8;'})
      
      const a =document.createElement("a")
      a.href = URL.createObjectURL(url)
      a.download = "Student Data.csv"
      a.click()
      
      setToast({message: 'CSV File Downloaded', type: 'success'})
    }
  }

  return (
    <div className={`p-4 rounded-xl shadow-sm mb-6 flex flex-col md:flex-row gap-4 justify-between items-center transition-colors duration-300 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-1">
        {/* Search Input */}
        <input
          value={searchQuery}
          onChange={(e)=> setSearchQuery(e.target.value)}
          type="text"
          placeholder="Search by Name or Email..."
          className={`px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64 ${darkMode
            ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-blue-500'
            : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
            }`}
        />
        {/* Filter Dropdown */}
        <select
          onChange={(e)=>
            setFilterCourse(e.target.value)
          }
          value={filterCourse}
          className={`px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'}`}
        >
          <option value="All" >All Courses</option>
          <option value="CS">CS</option>
          <option value="Math">Math</option>
          <option value="Physics">Physics</option>
        </select>
      </div>

      <div className="flex gap-3 w-full sm:w-auto justify-end">
        <button
          onClick={()=>setShowForm(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium shadow transition flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer"
        >
          <span>+</span> Add Student
        </button>
        <button
          onClick={downloadCSV}
          className={`px-5 py-2 rounded-lg font-medium shadow border transition w-full sm:w-auto text-center cursor-pointer ${darkMode ? 'border-gray-600 bg-gray-700 hover:bg-gray-600 text-white' : 'border-gray-300 bg-white hover:bg-gray-50'}`}
        >
          Export to CSV
        </button>
      </div>
    </div>
  );
}

export default ActionsBar