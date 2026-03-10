import { useEffect, useState } from "react";
import { handleEmp, handleUpdated } from "./DataService";
import {data, Navigate, useNavigate, useParams} from "react-router-dom";

export const AddEmployee = () =>
{
    const[name,setName] = useState("");
    const[email,setEmail] = useState("");
    const[roles,setRoles] = useState([]);
    const[roleId, setRoleId] = useState("");
    const[status,setStatus] = useState(true);
    const[edit,setEdit] = useState("");
    
    const navigate = useNavigate();
    const {id} = useParams();
    console.log("URL ID...>", id);

         useEffect(() => 
         {
             if(id)
             {
                 fetch(`http://localhost:8080/api/employee/${id}`)
                .then((response) => response.json())
                .then((data) =>
                 { 
                    console.log("Fetched data from backend:", data);
                    setName(data.name);
                    setEmail(data.email);
                    setRoleId(data.role.roleId);
                 })
                  .catch((error)=>
                {
                    console.log("Error fetching employee:", error)
                })}
         }, [id]);

         useEffect(() =>
        {
             fetch("http://localhost:8080/get/role")
            .then((response) => response.json())
            .then((data) => 
                       {
                            console.log("role data come from backend...", data)
                            setRoles(data)
                        })
        },[])
         
    const handleSubmit = async(event) =>
    {
        event.preventDefault();
        const empDetails = 
        {
            name:name,
            email:email,
            active:status,
            role:
            {
                roleId:roleId
            }
        }
        if(id!=null)
        {
            await handleUpdated(id,empDetails)
            console.log("ID TYPE:", typeof id);
            console.log("ID VALUE:", id);
            alert("Employee Updated Successfully ✅");
        }
        else
        {
            await handleEmp(empDetails)
            alert("Employee Saved Successfully ✅");
        }
            navigate("/view/employee")
    }

    return(
        <form onSubmit={handleSubmit}>
            <div className="border-4 flex p-5 rounded-sm shadow-sm">
               <div className="mx-auto max-w-md text-center items-center justify-center">
                <h2 className="text-center font-bold text-black mb-3">List of Employees</h2>
                <label className="block font-bold text-gray-600 text-center" htmlFor="name">Name:</label>
                <input className="block border text-center rounded-lg shadow-sm" onChange ={(event)=>setName(event.target.value)} type="text" name="name" id="name" placeholder="name"/>

                <label className="block text-center font-bold text-gray-600 " htmlFor="email">Email:</label>
                <input className="block border text-center rounded-lg shadow-sm" onChange ={(event)=>setEmail(event.target.value)} type="email" name="email" id="email" placeholder="email"/>

                 <label className="block font-bold text-gray-600" htmlFor="role">Role:</label>
                   <select 
                        value={roleId} 
                        onChange={(event)=>setRoleId(event.target.value)} 
                         className="w-full border text-center rounded-lg"
                    >
                        <option value="">Select Role</option>

                        {roles.map((role) =>(
                                <option key={role.roleId} value={role.roleId}>
                                    {role.name}
                                </option>
                             ))}
                   </select>
                <label className="block font-bold text-gray-600" htmlFor="active">Status:</label>
                <select id ="active" name="active" value={status.toString()} 
                    onChange={(event) => setStatus(event.target.value === "true")}
                    className={`w-full border font-bold mb-5 px-1 py-1 mt-1 rounded-lg text-center 
                        ${status 
                                ? "bg-green-100 text-green-800 border-green-400" 
                                : "bg-red-100 text-red-800 border-red-400"}
                            `}>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                </select>

                 <div className="justify-center bg-blue-300 hover:bg-red-400 rounded-lg px-2 py-1">
                     <button type="submit">Save</button>
                 </div>

               </div>
                
            </div>
        </form>

    );


}