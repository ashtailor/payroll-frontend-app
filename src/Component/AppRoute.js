import {Routes,Route} from "react-router-dom";
import { LoginPage } from "./LoginPage";
import { RegisterPage } from "./RegisterPage";
import { EmpSalaryForm } from "./EmpSalaryForm";
import { AddEmployee } from "./AddEmployee";
import { EmployeeList } from "./EmployeeList";
import { Role } from "./Role";
import { EmployeeSalaryView } from "./EmployeeSalaryView";
export const AppRoute = () => 
{
    return(
        <Routes>
            <Route path ="/signUp" element ={<RegisterPage/>}> </Route>
            <Route path ="/login" element={<LoginPage/>}></Route>
            <Route path ="/create/employees/" element={<AddEmployee/>}></Route>
            <Route path ="/create/employees/:id" element={<AddEmployee/>}></Route>
            <Route path ="/employee/salary/:id" element={<EmpSalaryForm/>}></Route>
            <Route path="/salary/view/:id" element={<EmployeeSalaryView/>}></Route>
            <Route path="/view/employee" element ={<EmployeeList/>}></Route>
            <Route path="/role" element={<Role/>}></Route>
        </Routes>
    );
}
    