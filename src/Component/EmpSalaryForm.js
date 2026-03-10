import { useEffect, useState } from "react"
import { Input } from "./Input";
import { handleSalary } from "./DataService";
import { useParams } from "react-router-dom";

export const EmpSalaryForm =()=>{
    const[email,setEmail] = useState("");
    const[month,setMonth] = useState("");
    const[profile,setProfile]=useState("");
    const[basic,setBasic]=useState("");
    const[hra,setHra]=useState(0);
    const[allowance,setAllowance] =useState(0);
    const[bonus,setBonus]=useState(0);
    const[medical,setMedical]=useState(0);
    const[pf,setPf]=useState(0);
    const[tax,setTax]=useState(0);
    const[grossSalary,setGrossSalary]=useState(0);
    const[netSalary,setNetSalary]=useState(0);

        const{id} = useParams();
        console.log("fetch id from URL...>", id)

    useEffect(() => 
    {
            const basicSalary  = Number(basic)||0;
            const hraAmount = Number(hra)||0;
            const bonusAmount = Number(bonus)||0;
            const medicalAmount  = Number(medical)||0;
            const allowanceAmount  = Number(allowance) || 0;
            
                const grossSalary = basicSalary+hraAmount+bonusAmount+medicalAmount+allowanceAmount;
                const monthlyPf = (basicSalary*12)/100;
                const annualGross = grossSalary*12;
                const annualPf = monthlyPf*12;
                const taxableIncome = annualGross - annualPf;

                let annualTax = 0;
                if(taxableIncome>1200000)
                {
                    annualTax =((taxableIncome-1200000)*15)/100
                }

                const monthlyTax = annualTax/12;
                const deduction = monthlyPf + monthlyTax
                const netSalary = grossSalary-deduction;

                setPf(monthlyPf);
                setGrossSalary(grossSalary);
                setNetSalary(netSalary);
                setTax(monthlyTax);
    }, [basic,hra,allowance,bonus,medical]);

    const handleSubmit = async(event)=>
    {
        event.preventDefault();
        const salaryDetails = {
                email,
                month,
                profile,
                basic,
                hra,
                allowance,
                bonus,
                medical,
                pf,
                tax };
                console.log("Salary details:", salaryDetails)

               const response = await handleSalary(salaryDetails)
               alert("Salary Saved Successfully")
    }
    return(
        <form onSubmit={handleSubmit}>
           <div className="border mx-auto max-w-2xl p-2 rounded-2xl shadow-xl  text-center">
             <h2 className="text-xl font-bold text-center  text-gray-600  mb-4">Create Salary Slip</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-2">
                    <Input label="Email"  value={email} onChange={setEmail}/>
                    <Input label="Salary Month" type="month" value={month} onChange={setMonth}/>
                    <Input label="Profile"  value={profile} onChange={setProfile} />
                    <Input label="Basic" type="number" value={basic} onChange={v => setBasic(Number(v))}/>
                    <Input label="Hra" type="number" value={hra} onChange={v =>setHra(Number(v))}/>
                    <Input label="Allowance" type="number" value={allowance} onChange={v=>setAllowance(Number(v))}/>
                    <Input label="Medical" type="number" value={medical} onChange={v=>setMedical(Number(v))}/>
                    <Input label="Bonus" type="number" value={bonus} onChange={v=>setBonus(Number(v))}/>
                    <Input label="Pf(12%)" type="number" value={pf}  readOnly/>
                    <Input label="Tax" type="number" value={tax} readOnly/>
                    <Input label="Gross Salary" type="number" value={grossSalary} readOnly/>
                    <Input label="Net Salary" type="number" value={netSalary} readOnly/>
               </div>

                <div className="justify-center">
                   <button className="text-sm hover:bg-red-300 bg-blue-400 text-white p-2 rounded-lg transition " type="submit">Save</button>
                </div>
           </div>
        </form>


    )
}