import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEmployeeById, updateEmployee } from "../services/EmployeeService";

const UpdateEmployeeComponent = () => {
   const [empCode, setEmpCode] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [department, setDepartment] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [salary, setSalary] = useState("");

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    getEmployeeById(id)
      .then((response) => {
        const emp = response.data;
        setEmpCode(emp.empCode);
        setFirstName(emp.firstName);
        setLastName(emp.lastName);
        setDepartment(emp.department);
        setEmail(emp.email);
        setUsername(emp.username);
        setPassword(emp.password);
        setSalary(emp.salary);
      })
      .catch((error) => {
        console.error("Error fetching employee:", error);
      });
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();

    const employee = {
      empCode,
      firstName,
      lastName,
      department,
      email,
      username,
      password,
      salary,
    };

    updateEmployee(id, employee)
      .then(() => {
        navigate("/employee");
      })
      .catch((error) => {
        console.error("Error updating employee:", error);
      });
  };

  return (
    <div className="container">
      <div className="row">
        <div className="card col-md-8 offset-md-3 offset-md-3">
          <div className="card-body">
            <form onSubmit={handleUpdate}>
              
              {/* Emp Code - Full Width */}
              <div className="row mb-3">
                <label className="form-label">Emp Code</label>
                <input
                  type="text"
                  placeholder="Enter EmpCode"
                  name="empCode"
                  value={empCode}
                  className="form-control"
                  onChange={(e) => setEmpCode(e.target.value)}
                  required
                />
              </div>

              {/* First Name + Last Name */}
              <div className="row mb-3">
                <div className="col">
                  <label className="form-label">First Name</label>
                  <input
                    type="text"
                    placeholder="Enter First Name"
                    name="firstName"
                    value={firstName}
                    className="form-control"
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
                <div className="col">
                  <label className="form-label">Last Name</label>
                  <input
                    type="text"
                    placeholder="Enter Last Name"
                    name="lastName"
                    value={lastName}
                    className="form-control"
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Department + Email */}
              <div className="row mb-3">
                <div className="col">
                  <label className="form-label">Department</label>
                  <input
                    type="text"
                    placeholder="Enter Department"
                    name="department"
                    value={department}
                    className="form-control"
                    onChange={(e) => setDepartment(e.target.value)}
                    required
                  />
                </div>
                <div className="col">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    placeholder="Enter Email"
                    name="email"
                    value={email}
                    className="form-control"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Username + Password */}
              <div className="row mb-3">
                <div className="col">
                  <label className="form-label">Username</label>
                  <input
                    type="text"
                    placeholder="Enter Username"
                    name="username"
                    value={username}
                    className="form-control"
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
                <div className="col">
                  <label className="form-label">Password</label>
                  <input
                    type="text"
                    placeholder="Enter Password"
                    name="password"
                    value={password}
                    className="form-control"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Salary - Full Width */}
              <div className="row mb-3">
                <label className="form-label">Salary</label>
                <input
                  type="number"
                  placeholder="Enter Salary"
                  name="salary"
                  value={salary}
                  className="form-control"
                  onChange={(e) => setSalary(e.target.value)}
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button type="submit" className="btn btn-warning">
                  Update Employee
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateEmployeeComponent;
