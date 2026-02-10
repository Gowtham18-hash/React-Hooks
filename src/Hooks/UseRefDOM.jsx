/*
We can access the DOM elements using the useRef hooks.
*/

import { useRef } from "react"

function UseRefDOM(){

const inputElement =useRef()
const btnClicked=()=>{
    console.log(inputElement.current)

}

return(
    <>
    <input type="text" ref={inputElement} />

    <button onClick={btnClicked}>Click Here</button>
    </>
)
}
export default UseRefDOM