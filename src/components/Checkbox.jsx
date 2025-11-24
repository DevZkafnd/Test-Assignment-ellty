const Checkbox = ({ checked, onChange, label, id, isFirst = false }) => {
  return (
    <label
      htmlFor={id}
      className="flex flex-row justify-between items-center pl-[22px] pr-[15px] py-[8px] gap-[5px] w-[370px] h-[42px] bg-white cursor-pointer group"
    >
      {label && (
        <span
          className="text-[14px] leading-[130%] font-normal text-black flex items-center"
          style={{ fontFamily: 'Montserrat' }}
        >
          {label}
        </span>
      )}
      <div className="relative w-[35px] h-[35px]">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div
          className={`
            w-[35px] h-[35px] border rounded-md
            transition-all duration-200
            flex items-center justify-center
            relative
            ${
              checked
                ? 'bg-blue border-blue'
                : 'bg-white border-gray-main group-hover:border-blue opacity-60'
            }
            group-focus-within:ring-2 group-focus-within:ring-blue group-focus-within:ring-offset-1
          `}
          style={{ borderWidth: '1px', borderRadius: '6px' }}
        >
          {checked && (
            <svg
              className="text-white"
              style={{ 
                width: '12px', 
                height: '12px'
              }}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7"></path>
            </svg>
          )}
        </div>
      </div>
    </label>
  )
}

export default Checkbox

