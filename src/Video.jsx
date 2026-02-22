import { useRef } from "react"

function Video(){
    let videoRef=useRef(null);
    function handleStart(){
        videoRef.current.play();
    }
    function handleStop(){
        videoRef.current.pause();
    }
    function handleReset(){
        videoRef.current.currentTime=0;
    }
    return(
        <>
        <video ref={videoRef} src="/Video_for_Controls.mp4" height="600" width="600" ></video>
        <button onClick={handleStart}>Start</button>
        <button onClick={handleStop}>Stop</button>
        <button onClick={handleReset}>Reset</button>
        </>
    )
}
export default Video