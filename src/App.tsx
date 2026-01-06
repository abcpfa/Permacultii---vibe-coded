import { useState } from 'react'
import { Button } from '@/components/ui/button'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">
            Permacultii
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            An online community that unites regenerative like-minded folks with the intent of sharing knowledge, experiences and surplus. Against greenwashing and pollution, oriented towards joy, well-being and thriving while helping the planet regenerate.
          </p>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-2">
            <Button onClick={() => setCount((count) => count + 1)}>
              Count is {count}
            </Button>
            <Button variant="outline" onClick={() => setCount(0)}>
              Reset
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
        </div>

        <div className="text-sm text-muted-foreground">
          <p>Built with Vite + React + TypeScript + Tailwind + shadcn-ui</p>
        </div>
      </div>
    </div>
  )
}

export default App
