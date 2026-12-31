function StudentCard({
    student,
    handleEdit,
    deleteStudent,
    updateStudentStatus
}) {
    return (
        <div className="student-card">
            {/* Student information */}
            <h3>{student.name}</h3>

            <p>Student ID: {student.id}</p>
            <p>Email: {student.email}</p>
            <p>Phone: {student.phone}</p>
            <p>Class: {student.studentClass}</p>

            {/* Click badge to change student status */}
            <button
                type="button"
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

            {/* Edit and Delete buttons */}
            <div className="action-buttons">
                <button onClick={() => handleEdit(student)}>
                    Edit
                </button>

                <button
                    onClick={() => deleteStudent(student.id)}
                    className="delete-button"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default StudentCard;