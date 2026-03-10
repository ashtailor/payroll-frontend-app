import { useEffect, useState } from "react";
import {Navigate, useNavigate } from "react-router-dom";

export const EmployeeList = () => 
{
    const[employees, setEmployees] = useState([]);
    const[edit, setEdit] = useState("");
    const navigate = useNavigate();

          useEffect(() => {
            const fetchEmployees = async () => {
              try {
                const response = await fetch("http://localhost:8080/api/employees");
                if (!response.ok) {
                  throw new Error("Failed to fetch");
                }
                const data = await response.json();
                setEmployees(data);
              } catch (error) {
                console.error("Error:", error);
              }
        };

        fetchEmployees();
      }, []);

      const handleDelete = (id) =>
      {
          try{
              setEmployees(employees.filter(emp => emp.id !== id))
            alert("Employee deleted succesfully!")
          }
          catch(error)
          {
            console.log("Delete error",error);
          }
      }

    return(
        <form className="min-h-screen bg-gray-100 flex justify-center items-start pt-10">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-lg p-6">
    
    <h2 className="text-2xl font-bold text-center text-gray-700 mb-6">
      Employee List
    </h2>

    {employees.map(employee => (
      <div
        key={employee.id}
        className="border border-gray-200 rounded-md p-4 mb-4 hover:shadow-md transition"
      >
        <h2 className="text-lg font-semibold text-gray-800">
          Name: <span className="font-normal">{employee.name}</span>
        </h2>

        <p className="text-gray-600">
          Email: {employee.email}
        </p>

        <p className="text-gray-600">
          Role: {employee.role?.name}
        </p>

        <p
          className={`font-semibold ${
            employee.active ? "text-green-600" : "text-red-600"
          }`}
        >
          Status: {employee.active ? "Active" : "Inactive"}
        </p>

      <button type="submit" className="bg-red-500 text-white rounded-lg  px-2 mr-5" onClick={() => navigate(`/create/employees/${employee.id}`) }>Edit</button>
      <button type="button"  className="bg-yellow-500 text-white rounded-lg px-2 mr-5" onClick={() => handleDelete(employee.id)}> Delete </button>
      <button type="button" className="bg-green-500 text-white rounded-lg px-2 mr-5" onClick={() => navigate(`/salary/view/${employee.id}`)}>View Salary</button>
      </div>
    ))}

      
  </div>
</form>

    );

}