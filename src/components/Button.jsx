const Button = ({ children, onClick = () => {}, className = '' }) => {
  return (
    <button
      onClick={onClick}
      className="flex flex-row justify-center items-center px-[20px] py-[10px] gap-[10px] w-[340px] h-[40px] bg-orange rounded transition-all duration-200 hover:bg-yellow-light active:bg-yellow-light active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-orange focus:ring-offset-2"
      style={{ 
        borderRadius: '4px',
        fontFamily: 'Montserrat',
        fontSize: '14px',
        lineHeight: '130%',
        fontWeight: 400,
        color: '#1F2128'
      }}
    >
      {children}
    </button>
  )
}

export default Button

