import React, { useState, useEffect } from 'react'
import H from './H'
const App = () => {
  const [Count, setCount] = useState(0)
  const [isTrue, setIsTrue] = useState(!true)
  const [Data, setData] = useState([])

  useEffect(() => {
    console.log("Hello From User")
  }, [])

  return (
    <div>
      {isTrue ? <H /> : ""}
      <hr />
      <h1>The Count{Count}</h1>
      <button onClick={() => {
        setCount(c => c + 1)

      }}>Click Me!</button>
      <button onClick={() => {
        setI(i => i + 1)
        setIsTrue(c => !c)
      }}>Click I</button>
    </div>
  )
}

export default App
