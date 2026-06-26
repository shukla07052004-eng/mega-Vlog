import React, {useId} from 'react'

const Input = React.forwardRef( function Input({
    label,
    type = 'text',
    className = '',
    ...props 

}, ref) {
    const Id = useId()
    return (
        <div className={`w-full`}>
         {label && <label 
            className="text-sm font-medium text-gray-700"
            htmlFor={Id}>
                {label}
            </label>
         }
         <input
            type={type}
            className={`border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
            ref={ref}
            {...props}
         />
         </div>

    )
})

export default Input