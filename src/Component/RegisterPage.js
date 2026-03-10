import { useState } from "react";
import { userRegister } from "./DataService";

export const RegisterPage = () =>
    {
        const[name,setName] = useState("");
        const[email,setEmail] = useState("");
        const[password,setPassword] = useState("");
        const[role,setRole] = useState("");
    
        const handleSubmit = (event) => 
        {
             event.preventDefault();
             const empDetails = {name:name,email:email,password:password}
             const response = userRegister(empDetails);
             alert("user registerd successfully!..")
        }
    return(
           <div >
                <div className="text-center mx-auto max-w-lg mt-5 border-black rounded-lg shadow-md" >
                    <h2 className="font-bold">SignUp Page</h2>
                     <form onSubmit={handleSubmit}>
                        <label className="block font-semibold text-gray-800" htmlFor="name">Name:</label>
                        <input className="text-center border-gray-900 rounded-lg" type="text" id="name" name="name" placeholder="employee name" onChange={(event)=>setName(event.target.value)} ></input>
            
                        <label className="block " htmlFor="email">Email:</label>
                        <input type="email text-center" id="email" name="email" placeholder="employee email" onChange={(event)=>setEmail(event.target.value)}></input>

                        <label className="block" htmlFor="password">Password:</label>
                        <input type="password" id="password" name="password" placeholder="enter a emp password" onChange={(event)=>setPassword(event.target.value)}></input>

                        <label className="block" htmlFor="Role">Role:</label>
                            <select className="border border-black" value={role} onChange={(event)=> setRole(event.target.value)}>
                                <option value=""></option>
                                <option value="ADMIN">Admin</option>
                                <option value="EMPLOYEE">Employee</option>
                            </select>

                            <div>
                                <button type="submit">Register</button>
                            </div>
                    </form>
                </div>
           </div>
    );


}