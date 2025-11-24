import { useState } from 'react'
import Checkbox from './Checkbox'
import Button from './Button'

const Modal = () => {
  const [selectedPages, setSelectedPages] = useState({
    'all-pages': false,
    'page-1': false,
    'page-2': false,
    'page-3': false,
    'page-4': false,
  })

  const handleCheckboxChange = (pageId) => {
    setSelectedPages((prev) => ({
      ...prev,
      [pageId]: !prev[pageId],
    }))
  }

  const pages = [
    { id: 'all-pages', label: 'All pages' },
    { id: 'page-1', label: 'Page 1' },
    { id: 'page-2', label: 'Page 2' },
    { id: 'page-3', label: 'Page 3' },
    { id: 'page-4', label: 'Page 4' },
  ]

  return (
    <div className="bg-white w-[370px] bg-white border border-gray-active rounded-md shadow-[0px_0px_4px_rgba(20,20,20,0.1),0px_8px_15px_rgba(20,20,20,0.12)] flex flex-col py-[10px]">
      {pages.map((page, index) => (
        <Checkbox
          key={page.id}
          id={page.id}
          label={page.label}
          checked={selectedPages[page.id]}
          onChange={() => handleCheckboxChange(page.id)}
          isFirst={index === 0}
        />
      ))}
      <div className="flex flex-row items-start px-[15px] py-[10px] gap-[10px] w-[370px] h-[20px]">
        <div className="w-[340px] h-0 border-[0.7px] border-gray-main"></div>
      </div>
      <div className="flex flex-col items-start px-[15px] py-[10px] gap-[10px] w-[370px] h-[60px]">
        <Button>Done</Button>
      </div>
    </div>
  )
}

export default Modal

