import { useState, useEffect } from 'react';
import Header from './components/Header';
//import StudentCard from './components/StudentCard';
import StudentForm from './components/StudentForm';
import Dashboard from './components/Dashboard';
import StudentTable from './components/StudentTable';

function App() {
    // Store all student records
    const [students, setStudents] = useState([
        {
            id: 1,
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            phone: "9876543210",
            studentClass: "B.Tech",
            status: "Active"
        },
        {
            id: 2,
            name: "Priya Patel",
            email: "priya@gmail.com",
            phone: "9876543211",
            studentClass: "BCA",
            status: "Inactive"
        },
        {
            id: 3,
            name: "Aarav Mehta",
            email: "aarav@gmail.com",
            phone: "9876543212",
            studentClass: "B.Tech",
            status: "Active"
        }
    ]);

    // Store the student selected for editing
    const [editStudent, setEditStudent] = useState(null);

    // Stores the success message
    const [message, setMessage] = useState("");

    // Stores the search info
    const [searchTerm, setSearchTerm] = useState("");
    const [classFilter, setClassFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    //Automatically hide the message after 3 seconds
    useEffect(() => {
        if(message) {
            const timer = setTimeout(() => {
                setMessage("");
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [message]);

    // Add a new student
    function addStudent(student) {
        const newId = students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1 : 1;
        
        setStudents(prev => [
            ...prev,
            { ...student, id: newId }
        ]);

        setMessage("Student added successfully");
    }

    // Select a student for editing
    function handleEdit(student) {
        setEditStudent(student);
    }

    // Update existing student details
    function updateStudent(id, updatedData) {
        const updatedStudents = students.map(student =>
            student.id === id
                ? { ...student, ...updatedData }
                : student
        );

        setStudents(updatedStudents);
        setEditStudent(null);
        setMessage("Student updated successfully!");
    }

    // Delete a student after confirmation
    function deleteStudent(id) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if(confirmDelete) {
            setStudents(
                students.filter(student => student.id !== id)
            );
            
            setMessage("Student deleted successfully!");
        }
    }

    // Update a student's status
    function updateStudentStatus(id, newStatus) {
        setStudents(prevStudents => 
            prevStudents.map(student =>
                student.id === id  
                    ? { ...student, status: newStatus } 
                    : student
            )
        );

        setMessage(`Student status changed to ${newStatus}!`);
    }

    // Cancel editing and return to Add Student mode
    function cancelEdit() {
        setEditStudent(null);
    }

    // For searching a student
    const filteredStudents = students.filter(student => {
        const matchesSearch =
            student.name.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()) ||
            String(student.id).includes(searchTerm);

        const matchesClass = 
            classFilter === "" || student.studentClass === classFilter;

        const matchStatus = 
            statusFilter === "" || student.status === statusFilter;
        
        return matchesSearch && matchesClass && matchStatus;
    });

    return (
        <div>
            {/* Application header */}
            <Header />

            {/* Dashboard statistics */}
            <Dashboard students={students} />

            {/* Success message */}
            {message && (
                <p className="success-message">
                    {message}
                </p>
            )}

            {/* Add or edit student form */}
            <StudentForm
                students={students}
                addStudent={addStudent}
                editStudent={editStudent}
                updateStudent={updateStudent}
                cancelEdit={cancelEdit}
            />

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search by student name or ID..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />

                <select
                    value={classFilter}
                    onChange={e => setClassFilter(e.target.value)}
                >
                    <option value="">All Classes</option>
                    <option value="B.Tech">B.Tech</option>
                    <option value="BCA">BCA</option>
                    <option value="MCA">MCA</option>
                    <option value="BBA">BBA</option>
                    <option value="MBA">MBA</option>
                </select>

                <select
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                >
                    <option value="">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                </select>

                <button
                    type="button"
                    className="clear-filers-button"
                    onClick={() => {
                        setSearchTerm("");
                        setClassFilter("");
                        setStatusFilter("");
                    }}
                >
                    Clear Filter
                </button>
            </div>

            {/* Student count */}
            <h2>Student Records</h2>
            <p>Total Students: {students.length}</p>

            {/* Display students or empty-state message */}
            {/* Display student records in a table */}
            {filteredStudents.length === 0 ? (
                <p className="empty-message">
                    No students available. Please add a student!
                </p>
            ) : (
                <StudentTable
                    students={filteredStudents}
                    handleEdit={handleEdit}
                    deleteStudent={deleteStudent}
                    updateStudentStatus={updateStudentStatus}
                />
            )}
        </div>
    );
}

export default App;