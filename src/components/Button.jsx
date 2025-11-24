const Button = ({ children, onClick = () => {}, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`
        bg-orange text-black font-medium
        rounded-lg px-6 py-3
        transition-all duration-200
        hover:bg-yellow-light
        active:bg-yellow-light active:scale-[0.98]
        focus:outline-none focus:ring-2 focus:ring-orange focus:ring-offset-2
        ${className}
      `}
    >
      {children}
    </button>
  )
}

export default Button

