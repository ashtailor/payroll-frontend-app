
export const Input = ({label, value,type="text",onChange,readOnly=false}) =>
{
    return(
        <div className="flex flex-col gap-1 mb-1">
            <label className="flex text-center w-fit font-semibold text-gray-800 ">{label}</label>
            <input className="border border-spacing-1 rounded-md px-1 text-center text-sm text-gray-700 font-medium focus:outline-none focus:ring-1 focus:ring-blue-400
            " type={type} value={value} readOnly={readOnly} onChange={onChange?(event)=> onChange(event.target.value): undefined} ></input>
        </div>
    )

}