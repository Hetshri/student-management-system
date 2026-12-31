import { useState, useEffect } from 'react';

function StudentForm({ 
    students,
    addStudent, 
    editStudent, 
    updateStudent, 
    cancelEdit
}) {

    // Form field states
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [dob, setDob] = useState("");
    const [gender, setGender] = useState("");
    const [studentClass, setStudentClass] = useState("");
    const [address, setAddress] = useState("");
    const [status, setStatus] = useState("Active");
    const [errors, setErrors] = useState({});

    // Clear all form fields
    function clearForm() {
        setName("");
        setEmail("");
        setPhone("");
        setDob("");
        setGender("");
        setStudentClass("");
        setAddress("");
        setStatus("Active");
        setErrors({});
    }

    // Load existing student details while editing
    useEffect(() => {
        if (editStudent) {
            setName(editStudent.name);
            setEmail(editStudent.email);
            setPhone(editStudent.phone);
            setDob(editStudent.dob || "");
            setGender(editStudent.gender || "");
            setStudentClass(editStudent.studentClass);
            setAddress(editStudent.address || "");
            setStatus(editStudent.status);
        } else {
            clearForm();
        }
    }, [editStudent]);

    // Validate student name
    function validateName(value) {
        if(!value.trim()) {
            return "Student name is required";
        }

        if(!/^[A-Za-z]+(?:\s+[A-Za-z]+)*$/.test(value.trim())) {
            return "Name should contain only letters";
        }

        if(value.trim().length < 2) {
            return "Name must contain at least 2 characters";
        }

        return "";
    }

    // Validate student email
    function validateEmail(value) {
        if(!value.trim()) {
            return "Email is required";
        }

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return "Enter a valid email address";
        }

        return "";
    }

    // Validate duplicate email
    function validateDuplicateEmail(value) {
        const enteredEmail = value.trim().toLowerCase();

        if (!enteredEmail) {
            return "";
        }

        const emailExists = students.some(student =>
            student.email.trim().toLowerCase() === enteredEmail &&
            student.id !== editStudent?.id
        );

        return emailExists
            ? "This email is already registered"
            : "";
    }

    // Validate student phone number
    function validatePhone(value) {
        if(!value.trim()) {
            return "Phone number is required";
        }

        if(!/^[6-9]\d{9}$/.test(value)) {
            return "Enter a valid 10-digit phone number";
        }

        return "";
    } 

    // Validate student DOB
    function validateDOB(value) {
        if(!value) {
            return "Date of birth is required";
        }

        if(new Date(value) > new Date()) {
            return "Date of birth cannot be in the future";
        }

        return "";
    }

    // Validate student address
    function validateAddress(value) {
        if(!value.trim()) {
            return "Address is required";
        }

        if(value.trim().length < 5) {
            return "Address must contain at least 5 characters";
        }

        return "";
    }

    // Validate form
    function validateForm() {
        const newErrors = {
            name: validateName(name),
            email: validateEmail(email) || validateDuplicateEmail(email),
            phone: validatePhone(phone),
            dob: validateDOB(dob),
            gender: gender ? "" : "Please select gender",
            studentClass: studentClass ? "" : "Please select class",
            address: validateAddress(address)
        };

        setErrors(newErrors);

        return Object.values(newErrors).every(error => error === "");
    }

    // Handle form submission
    function handleSubmit(e) {
        e.preventDefault();

        if(!validateForm()) {
            return;
        }

        const studentData = {
            name,
            email,
            phone,
            dob,
            gender,
            studentClass,
            address,
            status
        };

        if (editStudent) {
            updateStudent(editStudent.id, studentData);
        } else {
            addStudent(studentData);
            clearForm();
        }
    }

    return (
        <div className="registration-container">

            {/* Form heading */}
            <div className="registration-heading">
                <h2>
                    {editStudent ? "Edit Student Details" : "Student Registration"}
                </h2>

                <p>
                    {editStudent
                        ? "Update the student's information below."
                        : "Enter the details to register a new student."}
                </p>
            </div>

            <form 
                className="registration-form" 
                onSubmit={handleSubmit} 
                noValidate
            >

                <div className="form-grid">

                    {/* Student Name */}
                    <div className="form-group">
                        <label>Student Name</label>
                        <input
                            type="text"
                            placeholder="Enter student name"
                            value={name}
                            onChange={e => {
                                setName(e.target.value);
                                setErrors(prev => ({
                                    ...prev,
                                    name: validateName(e.target.value)
                                }));
                            }}
                        />

                        {errors.name && (
                            <small className="error-message">
                                {errors.name}
                            </small>
                        )}
                    </div>

                    {/* Email */}
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter email address"
                            value={email}
                            onChange={e => {
                                const value = e.target.value;
                                setEmail(value);
                                setErrors(prev => ({
                                    ...prev,
                                    email: validateEmail(value) || validateDuplicateEmail(value)
                                }));
                            }}
                        />

                        {errors.email && (
                            <small className="error-message">{errors.email}</small>
                        )}
                    </div>

                    {/* Phone */}
                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            placeholder="Enter phone number"
                            value={phone}
                            onChange={e => {
                                setPhone(e.target.value);
                                setErrors(prev => ({
                                    ...prev,
                                    phone: validatePhone(e.target.value)
                                }));
                            }}
                        />
                        {errors.phone && (
                            <small className="error-message">{errors.phone}</small>
                        )}
                    </div>

                    {/* Date of Birth */}
                    <div className="form-group">
                        <label>Date of Birth</label>
                        <input
                            type="date"
                            value={dob}
                            max={new Date().toISOString().split("T")[0]}
                            onChange={e => {
                                setDob(e.target.value);
                                setErrors(prev => ({
                                    ...prev,
                                    dob: validateDOB(e.target.value)
                                }));
                            }}
                        />
                        {errors.dob && (
                            <small className="error-message">{errors.dob}</small>
                        )}
                    </div>

                    {/* Gender */}
                    <div className="form-group">
                        <label>Gender</label>
                        <select
                            value={gender}
                            onChange={e => {
                                setGender(e.target.value);
                                setErrors(prev => ({
                                    ...prev,
                                    gender: e.target.value ? "" : "Please select gender"
                                }));
                            }}
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>

                        {errors.gender && (
                            <small className="error-message">{errors.gender}</small>
                        )}
                    </div>

                    {/* Class */}
                    <div className="form-group">
                        <label>Class</label>
                        <select
                            value={studentClass}
                            onChange={e => {
                                setStudentClass(e.target.value);
                                setErrors(prev => ({
                                    ...prev,
                                    studentClass: e.target.value ? "" : "Please select class"
                                }));
                            }}
                        >
                            <option value="">Select Class</option>
                            <option value="B.Tech">B.Tech</option>
                            <option value="BCA">BCA</option>
                            <option value="MCA">MCA</option>
                            <option value="BBA">BBA</option>
                            <option value="MBA">MBA</option>
                        </select>

                        {errors.studentClass && (
                            <small className="error-message">{errors.studentClass}</small>
                        )}
                    </div>

                    {/* Address */}
                    <div className="form-group full-width">
                        <label>Address</label>
                        <textarea
                            placeholder="Enter student address"
                            value={address}
                            onChange={e => {
                                setAddress(e.target.value);
                                setErrors(prev => ({
                                    ...prev,
                                    address: validateAddress(e.target.value)
                                }));
                            }}
                            rows="3"
                        />

                        {errors.address && (
                            <small className="error-message">{errors.address}</small>
                        )}
                    </div>

                    {/* Student Status */}
                    <div className="form-group">
                        <label>Student Status</label>
                        <select
                            value={status}
                            onChange={e => setStatus(e.target.value)}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>
                    </div>

                </div>

                {/* Form buttons */}
                <div className="form-actions">
                    <button type="submit">
                        {editStudent ? "Update Student" : "Register Student"}
                    </button>

                    {editStudent && (
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={cancelEdit}
                        >
                            Cancel Editing
                        </button>
                    )}
                </div>

            </form>
        </div>
    );
}

export default StudentForm;