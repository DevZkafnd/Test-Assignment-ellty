import Modal from './components/Modal'
import Button from './components/Button'

function App() {
  return (
    <main className="min-h-screen bg-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-black mb-2">Test Assignment Ellty</h1>
          <p className="text-text-gray">Figma Design Implementation</p>
        </div>

        <div className="flex flex-col items-start gap-12">
          <section className="flex flex-col gap-4 w-full max-w-[380px]">
            <h2 className="text-lg font-semibold text-black mb-2">Buttons</h2>
            <div className="flex flex-col gap-4">
              <Button>Done</Button>
              <Button>Done</Button>
              <Button>Done</Button>
            </div>
          </section>

          <section className="w-full">
            <h2 className="text-lg font-semibold text-black mb-4">Modal with Checkboxes</h2>
            <Modal />
          </section>
        </div>
      </div>
    </main>
  )
}

export default App
