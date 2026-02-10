/*
useState hooks uses state variable to track the state and lifecycle of a component.
using useState hooks we can render a particular component.
*/

import { useState } from 'react'
function App() {

  let [cars,setCars]=useState({
    name:'Ferrari',
    model:'Memo',
    year:'2023',
    color:'Green'
  })

  const changeColor=()=>{
    setCars(prevCars=>{
      return {...prevCars,color:'Pink'}
    })
  }

  var [count,setCount]=useState(0);

  const increaseCount=()=>{
    setCount(count+=4)
  }
  
  return (
  <>
  <div>
    <h1>My favorite car is {cars.name} of model {cars.model} which released in the year of {cars.year} 
        and the color is {cars.color}</h1>
    <button onClick={changeColor}>change Color</button>
  </div> 

  <div>
    <h3>Count : {count}</h3>
    <button onClick={increaseCount}>increase</button>

    </div>    
  </>
  )
}

export default App
