
  export const userRegister = async(empDetails)=>
    {
        const requestOption = 
        {
            "method":"POST",
            headers:
            {
                "Content-type": "application/json"
            },
             body:JSON.stringify(empDetails)
        }
        const response = await fetch("http://localhost:8080/api/signUp", requestOption)
        const data = await response.text();
        return data;
    }   

    export  const userLoggedIn = async(loginDetails) =>
    {
        const requestOption = {
             "method":"POST",
                headers:
                {
                    "Content-type":"application/json"
                },
                body:JSON.stringify(loginDetails)
        }

        const response = await fetch("http://localhost:8080/api/login", requestOption)
        const data = await response.text();
        return data;
    }

    export const getAllEmployees = async() =>
    {
        const requestOption = 
        {
            "method":"GET",
            headers:
            {
                "Content-type":"application/json"
            }
        }
        const response = await fetch("http:/localhost:8080/api/employees", requestOption)
        const data = response.json();
        return data;
    }

    export const handleSalary = async(salaryDetails) =>
    {
        const requestOption = 
        {
            "method":"POST",
            headers:
            {
                "Content-type":"application/json"
            },
               body:JSON.stringify(salaryDetails)
        }
        
          const response = await fetch ("http://localhost:8080/api/saveSalary",  requestOption)
          const data = await response.text();
          return data;
    }

    export const handleEmp = async(empDetails)=>
    {
        const requestOption =
        {
            "method":"POST",
            "headers":
            {
                "Content-type":"application/json"
            },
               body:JSON.stringify(empDetails)
        }
            const response = await fetch("http://localhost:8080/api/employeeList", requestOption)
            const data = await response.text();
            return data;
    }

    export const handleRole =  async(roleData) =>
    {
        const requestOption =
        {
            "method":"POST",
            "headers":
            {
                "Content-type":"application/json"
            },
            body:JSON.stringify(roleData)
        }
            const response = await fetch("http://localhost:8080/role/save", requestOption)
            const data = response.json();
            return data;
    }

    export const handleUpdated = async(id, empDetails) =>
    {
        const requestOption = 
        {
            "method":"PUT",
            "headers":
            {
              "Content-type":"application/json"
            },
              body:JSON.stringify(empDetails)
        }
        const response = await fetch(`http://localhost:8080/update/employee/${id}`, requestOption)
        const data = response.json();
        return data;
    }

    export  const handleDelete = async(id) =>
    {
        const requestOption = {
            "method":"DELETE",
            "headers":
            {
                "Content-type":"application/json"
            }
        }

        const response = await fetch("http://localhost:8080/delete/employee/{id}", requestOption)
        const data = response.JSON();
        return data;
    }

    export const handlePdfDownload = async () =>
    {
        const requestOption = 
        {
            "method":"GET",
            "headers":
            {
                "Content-type":"application/pdf"
            },
            
        }
        const response = await fetch(`http://local:host:8080/salary/pdf/{id}`, requestOption)
        if(!response)
        {
            throw new error("failed to download PDF");                
        }
        const blob = response.blob();
    }