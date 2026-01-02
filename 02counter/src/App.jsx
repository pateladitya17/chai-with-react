import { useState } from 'react'

import './App.css'

function App() {
  
  let [counter, setCounter] = useState(15)

  const addValue = () => {
    if (counter < 22) {
      
      setCounter(precounter => precounter + 1)
      setCounter(precounter => precounter + 1)
      setCounter(precounter => precounter + 1)
      setCounter(precounter => precounter + 1)
      
    }
    else {
      setCounter(counter = 22)
    }
  }

  const removeValue = () => {
    if(counter  > 0) {

      setCounter(counter - 1)
    }
    else {
      setCounter(counter = 0)
    }
  }

  return (
    <>
      <h1>aadii with react</h1>
      <h2>Counter value: {counter}</h2>

      <button
      onClick={addValue}
      >Add value</button>
      <br />
      <button
      onClick={removeValue}
      >remove value</button>
    </>
  )
}

export default App
