import React from 'react'

function Button({ 
    onClick, 
    children,
    type = 'button',
    bgColor = 'bg-blue-500',
    hoverColor = 'hover:bg-blue-600',
    textColor = 'text-white',
    rounded = 'rounded',
    className = '',
    ...props
}) {
  return (
    <button onClick={onClick} className={`px-4 py-2 inline-block ${bgColor} ${hoverColor} ${textColor} ${rounded} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button