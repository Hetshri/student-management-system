function Dashboard({ students }) {
    // Calculate dashboard statistics
    const totalStudents = students.length;

    const activeStudents = students.filter(
        student => student.status === "Active"
    ).length;

    const inactiveStudents = students.filter(
        student => student.status === "Inactive"
    ).length;

    const totalClass = new Set(
        students.map(student => student.studentClass)
    ).size;

    return(
        <div className="dashboard">
            <div className="dashboard-card">
                <h3>Total Students</h3>
                <p>{totalStudents}</p>
            </div>

            <div className="dashboard-card">
                <h3>Active Students</h3>
                <p>{activeStudents}</p>
            </div>

            <div className="dashboard-card">
                <h3>Inactive Students</h3>
                <p>{inactiveStudents}</p>
            </div>

            <div className="dashboard-card">
                <h3>Total Classes</h3>
                <p>{totalClass}</p>
            </div>
        </div>
    );
}

export default Dashboard;