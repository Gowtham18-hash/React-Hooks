import React, { useEffect, useState } from 'react'
import { useRef } from 'react'
/*
    useRef hooks are used to create the constant variables or mutable variables which will not be rerender the component.

    here in this example ,we can use UseState hook to track the state of value ,but whenever the count component renders,the page will render again.
    So we can use the useRef to create a count variable which is mutable and it will not render again.

    using useState and useEffect => after rendering the count variable , the page will render again => whenver the page renders ..the useEffect will render
    so the counter variable will go to infinite.

    value render => count increase => useEffect render the page =>again count variable render => this will loop throuhg out the page.

    To solve this looping problem .we can use useRef to create a constant variable that can be rerendered only once
*/
function UseRef(){

    const [value,setValue]=useState(0)

    const count=useRef(0);

    useEffect(()=>{
        count.current+=1
})

    return (
        <>
        <button onClick={()=>{setValue(prev=>prev-1)}}>-1</button>
        <h1>{value}</h1>
        <button onClick={()=>{setValue(prev=>prev+1)}}>+1</button>
        <h1>Render count: {count.current}</h1>
        </>
    )
}
export default UseRef