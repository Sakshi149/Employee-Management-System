// import { useState } from "react"
// import { useNavigate } from "react-router-dom";

// const EmployeeComponents = () =>{
//     const [empCode, setEmpCode] = useState("");
//     const [firstName, setFirstname] = useState("");
//     const [lastName, setLastName] = useState("");
//     const [email, setEmail] = useState("");
//     const [department, setDepartment] = useState("");
//     const [username, setUsername] = useState("");
//     const [password, setPassword] = useState("");
//     const [salary, setSalary] = useState("");

// const navigator = useNavigate();

//     function saveEmployee(e){
//         e.preventDefault();

//     const employee = {empCode,firstName,lastName,email,department,username,password,salary}
    
//    createEmployee(employee).then((response) => {
//     console.log(response.data);
//     navigator('/employee')
//    })
//     }
//     return(
//         <div className="container">
//             <div className="row">
//                 <div className="card col-md-8 offset-md-3 offset-md-3">
//                     <div className="card-body">
//                         <form></form>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// } 
// export default EmployeeComponents;   
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEmployee } from "../services/EmployeeService";

const EmployeeComponents = () => {
    const [empCode, setEmpCode] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [salary, setSalary] = useState("");

    const navigator = useNavigate();

    function saveEmployee(e) {
        e.preventDefault();
        const employee = { empCode, firstName, lastName, email, department, username, password, salary };
        
        createEmployee(employee).then((response) => {
            console.log(response.data);
            navigator('/employee');
        }).catch(error => {
            console.error("Error creating employee:", error);
        });
    }

    return (
        <div className="container">
            <div className="row">
                <div className="card col-md-8 offset-md-2">
                    <h2 className="text-center">Add Employee</h2>
                    <div className="card-body">
                        <form onSubmit={saveEmployee}>
                            {/* Emp Code */}
                            <div className="form-group mb-3">
                                <label>Employee Code:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={empCode}
                                    onChange={(e) => setEmpCode(e.target.value)}
                                    required
                                />
                            </div>

                            {/* First Name */}
                            <div className="form-group mb-3">
                                <label>First Name:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Last Name */}
                            <div className="form-group mb-3">
                                <label>Last Name:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div className="form-group mb-3">
                                <label>Email:</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Department */}
                            <div className="form-group mb-3">
                                <label>Department:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={department}
                                    onChange={(e) => setDepartment(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Username */}
                            <div className="form-group mb-3">
                                <label>Username:</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div className="form-group mb-3">
                                <label>Password:</label>
                                <input
                                    type="password"
                                    className="form-control"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            {/* Salary */}
                            <div className="form-group mb-3">
                                <label>Salary:</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={salary}
                                    onChange={(e) => setSalary(e.target.value)}
                                    required
                                />
                            </div>

                            <button type="submit" className="btn btn-primary">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeComponents;