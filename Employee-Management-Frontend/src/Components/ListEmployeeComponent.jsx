// usestate-method employee-variable setEmployees-function or channel set the value inside employee
//[]-state variables

import { useEffect, useState } from "react";
import { listEmployees, deleteEmployee } from "../services/EmployeeService"; // Added deleteEmployee import
import { useNavigate } from "react-router-dom";

const ListEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const navigator = useNavigate();

  useEffect(() => {
    listEmployees()
      .then((response) => {
        setEmployees(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  function addNewEmployee() {
    navigator("/add-employee"); // Make sure this route exists in your Router
  }

  function updateEmployee(id) {
    navigator(`/update-employee/${id}`);
  }

  function deleteEmployeeHandler(id) {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      deleteEmployee(id)
        .then(() => {
          setEmployees(employees.filter((emp) => emp.id !== id));
        })
        .catch((error) => {
          console.error("Error deleting employee:", error);
        });
    }
  }

  return (
    <div className="container">
      <h1 className="my-4 text-center">List of Employees</h1>
      <button className="btn btn-primary mb-2" onClick={addNewEmployee}>
        Add Employee
      </button>
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Emp Code</th>
            <th>Emp First Name</th>
            <th>Emp Last Name</th>
            <th>Emp Email</th> {/* Fixed order to match data */}
            <th>Emp Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.empCode}</td>
              <td>{employee.firstName}</td>
              <td>{employee.lastName}</td>
              <td>{employee.email}</td>
              <td>{employee.department}</td>
              <td>
                <button
                  className="btn btn-warning me-2"
                  onClick={() => updateEmployee(employee.id)}
                >
                  Update
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => deleteEmployeeHandler(employee.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListEmployees;
