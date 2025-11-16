import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import UpdateEmployeeComponent from "./Components/UpdateEmployeeComponent";
import ListEmployees from "./Components/ListEmployeeComponent"
// import ListEmployeeComponent from "./Components/ListEmployeeComponent";
// import EmployeeComponent from "./components/EmployeeComponent"; 
import EmployeeComponents from "./Components/EmployeeComponents";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ListEmployees />} />
          <Route path="/employee" element={<ListEmployees />} />
          <Route path="/add-employee" element={<EmployeeComponents />} />
          <Route path="/update-employee/:id" element={<UpdateEmployeeComponent />} />
        </Routes>
      </BrowserRouter>
    </>
  );
  
}

export default App;
