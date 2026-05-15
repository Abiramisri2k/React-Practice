import { useState } from 'react'
import Progress from './Progress'

function App() {
  return (
    <>
      <div>
        <span> Progress Bar</span>
        <Progress value={25} />
      </div>
    </>
  )
}

export default App
