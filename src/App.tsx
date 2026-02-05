import { Particles } from "../src/components/ui/particles"

const App = () => {
  const color = "#ffffff";
  return (
    <div className='bg-gray-900 min-h-screen'>
      <Particles
        quantity={150}
        ease={80}
        color={color}
        refresh
      />
      
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <h1 className="text-white text-4xl">Your Content Here</h1>
      </div>
    </div>
  )
}

export default App