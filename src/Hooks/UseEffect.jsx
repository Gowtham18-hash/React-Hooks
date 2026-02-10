/*
It is used to perform the side effects of a component.
Eg:
    --fetching data from api.
    --directly updating the dom elements.
    --timers like setTimeout,setInterval
*/

import { useEffect,useState } from "react";

//Syntax:
//useEffect(callback,[])
/*
parameters in useState hooks.
    --not passing any dependency as parameter. ==> Whenever the function in hook is executed ,the page renders.
    eg:
    useEffect(
    ()=>{
        setTimeout(()=>{
            setCount(count=>count+1)
            },2000)
        }
    )       --we are not passing any parameters .
            the useEffect will run as per the function.
    --passing empty array as dependency ==>it renders the page only once.
    eg:
    useEffect(
    ()=>{
        setTimeout(()=>{
            setCount(count=>count+1)
            },2000)
        }
    ,[]) 
            --passing an empty array tends to render the page only once.

    --passing a state variable in dependency array ==>it will render the page whenever the state changes.
    const [count,setCount]=useState(0)
    eg:
    useEffect(
    ()=>{
        setTimeout(()=>{
            setCount(count=>count+1)
            },2000)
        }
    ,[count])
            --passing a state variable tends to render the application whenever the changes occurs on the state variable.
*/

 function UseEffect(){
    const [count,setCount]=useState(0)
useEffect(()=>{
    setTimeout(()=>{
        setCount(count=>count+1)
    },2000)
},[count])
    return (
        <h1>I have rendered {count} times...</h1>
    )
}

export default UseEffect