import { useState } from "react";
import { handleRole } from "./DataService";

export const Role = () => 
{
    const[roleName, setRoleName] = useState("");
    const handleSubmit = (event) => 
    {
        event.preventDefault();
        const roleData =
        {
            name:roleName
        }
           const response = handleRole(roleData)
           alert("Role Saved Succesfully!")
           console.log("role..", roleData)
    }


    return(
        <div>
            <h2>Create Role</h2>
            <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="role" >Role Name:</label>
                <input type="text" id="role" value={roleName} onChange={(event) => setRoleName(event.target.value)}  placeholder="role name"></input>
                <button type="submit">Save Role</button>
        </div>
        </form>
        </div>
     
    );
}