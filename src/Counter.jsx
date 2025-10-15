import React,{useEffect, useState} from 'react'
import { Button } from 'react-bootstrap'


function Counter() {
  const [Counter,setCounter]=useState(0)
  const [running] = useState(+1)
    useEffect(() => {
    let interval
    if (running) {
      interval = setInterval(() => {
        setCounter(prev => prev + 1)
      }, 1000) 
    }
    return () => clearInterval(interval)
  }, [running])
  

  function increment(){
    setCounter(Counter+1)
  }

  function reset(){
    setCounter(0)
  }

  function decrement(){
    if(!Counter==0){
      setCounter(Counter-1)
    }
  }
  return (
    <>
    <div className="container border" style={{marginTop:'200px'}}>
        <div className='text-center'>
            <h1 className='text-danger'>Counter Application</h1>
            <h1 className='fw-bolder'>{Counter}</h1>

        </div>
        <div className='text-center p-4'>
      <Button variant="success"className='m-2' onClick={increment}>Increment</Button>
      <Button variant="warning" className='m-2' onClick={reset}>Reset</Button>
      <Button variant="danger" className='m-2' onClick={decrement}>decrement</Button>
        </div>
    </div>
      
    </>
  )
}

export default Counter
