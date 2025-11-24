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
    <div className="bg-white rounded-lg border border-gray-lighter w-full max-w-[578px] min-h-[794px] p-6 flex flex-col">
      <div className="flex flex-col gap-4 flex-grow">
        {pages.map((page) => (
          <Checkbox
            key={page.id}
            id={page.id}
            label={page.label}
            checked={selectedPages[page.id]}
            onChange={() => handleCheckboxChange(page.id)}
          />
        ))}
      </div>
      <div className="flex justify-end mt-auto pt-6">
        <Button>Done</Button>
      </div>
    </div>
  )
}

export default Modal

