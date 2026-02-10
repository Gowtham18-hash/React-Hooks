import { createContext } from "react";


export const appContext=createContext();

const contextProvider=(props)=>{
    const phNumber="9025748213"
    return(
        <appContext.Provider value={phNumber}>
            {props.children}
        </appContext.Provider>
    )
}
export default contextProvider