import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export const EmployeeSalaryView = () => 
{
    const[employee, setEmployee] = useState(null);
        const{id} = useParams();
        console.log("API Id", id);

        useEffect(() => 
        {
            fetch(`http://localhost:8080/get/employee/salary/${id}`)
            .then((response) => response.json())
            .then((data) => 
            {
                console.log("data coming from backend---->", data)
                setEmployee(data)
            })
    },[id])
    if(!employee)
    {
        return<h2>Loading salary......</h2>
    }

    const handleDownload = async() =>
    {
        console.log("Download button clicked");
        try
        {
            const response = await fetch(`http://localhost:8080/salary/pdf/${id}`);
             if (!response.ok) 
                {
                        throw new Error("Failed to download PDF");
                }
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `salary_${id}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
             window.URL.revokeObjectURL(url);
        }   
        catch(error)
        {
            console.error("Error downloading PDF:", error);
        }
    }
    return(
        <div className="min-h-screen bg-gray-100 items-center p-5 ">
                <h2 className="font-bold text-gray-800 text-center mb-5">Pay Slip</h2>
          <div className="text-center grid grid-cols-3 gap-3 border border-5  rounded-lg shadow-lg ">
                <p><span className="font-bold">Name:</span>{employee.name}</p>
                <p><span className="font-bold">Month:</span>{employee.month}</p>
                <p><span className="font-bold">profile:</span>{employee.profile}</p>
                <p><span className="font-bold">basic:</span>{employee.basic}</p>
                <p><span className="font-bold">hra:</span>{employee.hra}</p>
                <p><span className="font-bold">allowance:</span>{employee.allowance}</p>
                <p><span className="font-bold">bonus:</span>{employee.bonus}</p>
                <p><span className="font-bold">medical:</span>{employee.medical}</p>
                <p><span className="font-bold">pf:</span>{employee.pf}</p>
                <p><span className="font-bold">tax:</span>{employee.tax}</p>
                <p><span className="font-bold">grossSalary:</span>{employee.grossSalary}</p>
                <p><span className="font-bold">netSalary:</span>{employee.netSalary}</p>
           </div>
            <button onClick={handleDownload} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded">Download Salary Pdf</button>
        </div>

       

    );
}

