import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import ActionsBar from './components/ActionsBar'
import StudentList from './components/StudentList'
import StudentForm from './components/StudentForm'
import StudentModal from './components/StudentModal'
import { jsxs } from 'react/jsx-runtime'
import Toast from './components/Toast'
import ConfirmModal from './components/COnfirmModal'

const App = () => {
  // DARK MODE
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem("darkMode");
    return savedMode ? JSON.parse(savedMode) : false;
  });

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode))
  }, [darkMode])

  const [showForm, setShowForm] = useState(false)
  const [viewStudent, setViewStudent] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCourse, setFilterCourse] = useState('All')
  const [currentStudents, setCurrentStudents] = useState(null)
  const [studentToDelete, setStudentToDelete] = useState(null)
  const [toast, setToast] = useState({message: '', type: ''})


  const [students, setStudents] = useState(()=>{
    const savedStudents = localStorage.getItem('students');
    return savedStudents ? JSON.parse(savedStudents) : []
  })
  
  const openModal = (id) =>{
    const studentToOpenModal = students.find((student)=>{
      return student.id === id
    })
    setViewStudent(studentToOpenModal)
  }

  const filteredStudents = students.filter((student)=>{
    const query = searchQuery.toLowerCase();

    const machedStudents = student.name.toLowerCase().includes(query) || student.email.toLowerCase().includes(query);
    const matchedCourses = filterCourse === 'All' || student.course === filterCourse

    return machedStudents && matchedCourses
  })

  const handleDelete = (id) =>{
    const updatedStudents = students.filter((student)=>{
      return student.id !== id
    })

    setStudents(updatedStudents)
    setToast({message: 'Student Deleted', type: 'success'})
    localStorage.setItem('students', JSON.stringify(updatedStudents))
  }

  const handelEdit = (id)=>{
    const studentToEdit = students.find((student)=>{
      return student.id === id
    })

    setCurrentStudents(studentToEdit)
    setShowForm(true)
  }

const confirmToDelete = (id) =>{
  setStudentToDelete(id)
}

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`}>
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      <main className='max-w-6xl m-auto p-6'>
        <ActionsBar
          darkMode={darkMode}
          setShowForm={setShowForm}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterCourse={filterCourse}
          setFilterCourse={setFilterCourse}
          dataToExport={filteredStudents}
          setToast={setToast}
        />

        <StudentList
          darkMode={darkMode}
          students={filteredStudents}
          openModal={openModal}
          handelEdit={handelEdit}
          confirmToDelete={confirmToDelete}
        />

        {showForm && <StudentForm 
          darkMode={darkMode}
          setShowForm={setShowForm}
          students={students}
          setStudents={setStudents}
          currentStudents={currentStudents}
          setCurrentStudents={setCurrentStudents}
          setToast={setToast}
        />}
        {viewStudent && <StudentModal 
        darkMode={darkMode}
        student={viewStudent}
        setViewStudent={setViewStudent}
        
         />}
          <ConfirmModal 
            darkMode={darkMode}
            isOpen={studentToDelete !== null}
            onCancel={()=> setStudentToDelete(null)}
            onConfirm={()=>{
              handleDelete(studentToDelete)
              setStudentToDelete(null)
            }}
          />

         <Toast 
          message={toast.message}
          type={toast.type}
          onClose={()=> setToast({message: '', type: ''})}
         />
      </main>
    </div>
  )
}

export default App