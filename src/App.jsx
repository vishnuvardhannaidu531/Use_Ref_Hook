import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useState, useRef } from 'react'


function App() {
  const [time,setTime] = useState(0);
  let intervalidRef=useRef(null);
  //Stop watch:Start,stop,resume
  function handleStart(){
    if(intervalidRef.current!=null)return ;
    intervalidRef.current=setInterval(()=>{
      setTime(time=>time+1);
    },1000)
  }
  function handlestop(){
    clearInterval(intervalidRef.current);
    intervalidRef.current=null;
  }
  function handleReset(){
    clearInterval(intervalidRef.current);
    intervalidRef.current=0;
    setTime(0);
  }
  console.log("App render")
  return (
    <>
    <h1>Timer:{time}</h1>
    <button onClick={handleStart}>Start</button>
    <button onClick={handlestop}>Stop</button>
    <button onClick={handleReset}>Reset</button>   
    </>
  )
}

export default App
