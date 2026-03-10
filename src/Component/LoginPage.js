import { useState } from "react";
import { userLoggedIn } from "./DataService";

export const LoginPage = ()=> 
{
    const[email,setEmail] = useState();
    const[password,setPassword] = useState();

    const handleSubmit = async(event) => {
        event.preventDefault();
        const loginDetails = 
        {
            email:email,
            password:password
        }

        const response = await userLoggedIn(loginDetails)
        alert(" User logged In Succesfully...! ");
    }
    return(
        <form onSubmit={handleSubmit}>
            <h2>Login Page</h2>
            <label htmlFor="email">Email:</label>
            <input type="email" name="email" id="email" placeholder="enter emp email"></input>
            <label htmlFor="password">Password:</label>
            <input type="password" name="password" id="password" placeholder="enter emp password"></input>
              <button type="submit">Log In</button>
        </form>
    );
}