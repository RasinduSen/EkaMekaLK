import Navbar from './components/layout/Navbar'
import Hero from './components/home/Hero'

function App() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <div className="mx-auto max-w-7xl px-6 py-8">
        <Hero />
      </div>
    </main>
  )
}

export default App