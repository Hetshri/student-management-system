function StudentTable({
    students,
    handleEdit,
    deleteStudent,
    updateStudentStatus
}) {
    return (
        <div className="table-container">
            <table className="student-table">
                <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Class</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.length === 0 ? (
                        <tr>
                            <td colSpan="7">
                                No student records available.
                            </td>
                        </tr>
                    ) : (
                        students.map(student => (
                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.email}</td>
                                <td>{student.phone}</td>
                                <td>{student.studentClass}</td>
                                <td>
                                    <button
                                        className={`status-badge ${student.status.toLowerCase()}`}
                                        onClick={() =>
                                            updateStudentStatus(
                                                student.id,
                                                student.status === "Active" ? "Inactive" : "Active"
                                            )
                                        }
                                    >
                                        {student.status}
                                    </button>
                                </td>
                                <td>
                                    <button 
                                        className="edit-button"
                                        onClick={() => handleEdit(student)}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className="delete-button"
                                        onClick={() => deleteStudent(student.id)}
                                    >
                                            Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default StudentTable;