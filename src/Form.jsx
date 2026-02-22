import { useRef, useState } from "react";

function Form(){
    // const [email,setemail]=useState("");
    // const [password,setPassword]=useState("");
    let emailRef=useRef(null);
    let passwordref=useRef(null);
    console.log("Form Render")
    function handleSubmit(e){
        e.preventDefault();
        console.log(emailRef.current.value);
        console.log(passwordref.current.value);
    }
    return(
        <>
        <form onSubmit={handleSubmit}>
            {/* <input type="email" value={email} onChange={(e)=>setemail(e.target.value)}></input>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
            <button type="submit">Submit</button> */}
             <input type="email" ref={emailRef}></input>
            <input type="password" ref={passwordref}></input>
            <button type="submit">Submit</button>
        </form>
        </>
    )
}
export default Form