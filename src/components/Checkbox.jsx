const Checkbox = ({ checked, onChange, label, id }) => {
  return (
    <label
      htmlFor={id}
      className="flex items-center gap-3 cursor-pointer group"
    >
      <div className="relative">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          className="sr-only"
        />
        <div
          className={`
            w-5 h-5 border-2 rounded
            transition-all duration-200
            flex items-center justify-center
            ${
              checked
                ? 'bg-blue border-blue'
                : 'bg-white border-gray-main group-hover:border-blue'
            }
            group-focus-within:ring-2 group-focus-within:ring-blue group-focus-within:ring-offset-1
          `}
        >
          {checked && (
            <svg
              className="w-3 h-3 text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M5 13l4 4L19 7"></path>
            </svg>
          )}
        </div>
      </div>
      {label && (
        <span
          className={`
            text-base leading-normal
            transition-colors duration-200
            ${checked ? 'text-black' : 'text-text-gray'}
          `}
        >
          {label}
        </span>
      )}
    </label>
  )
}

export default Checkbox

