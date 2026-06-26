import React, {useId} from 'react'

function Select({
    options,
    label,
    className = '',
    ...props
}, ref) {
    const Id = useId()
    return (

        <div className={"w-fUll"}>
            {label && <label htmlFor={Id} className=''></label>}
            <select 
            id={Id} 
            {...props}
            ref = {ref}
            clasName={`border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}>
                {options?.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default React.forwardRef(Select)