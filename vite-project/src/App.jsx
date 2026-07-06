import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  function increaseCount(){
    setCount((c) => c + 1)
  }
  function resetCount(){
    setCount(0)
  }
  function decreaseCount(){
    setCount((c) => c - 1)
  }
  return (
    <div className='d-flex align-items-center flex-column justify-content-center mt-5'>
      <h1 className='fw-bolder'>{count}</h1>
      <div className='d-flex align-items-center justify-content-between' style={{width: "250px"}}>
        <button className='btn btn-danger' onClick={decreaseCount}>Decrease</button>
        <button className='btn btn-primary' onClick={resetCount}>Reset</button>
        <button className='btn btn-success' onClick={increaseCount}>Increase</button>
      </div>
    </div>
  )
}

export default App
