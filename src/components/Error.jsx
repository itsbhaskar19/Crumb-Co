import { useNavigate } from "react-router-dom";

function Error(){
  const navigate = useNavigate();
  const style ={
    width:"350px",
    height:"50px",
    padding:"20px",
    marginLeft:"35%",
    marginBottom:"50%",
    borderRadius:"10px",
    border:"2px solid black",
    fontSize:"15px",
    backgroundColor:"black",
    color:"white"
  }


  return(
    <>
    <h1>404 Error page not Found</h1>
    <button id="goback" style={style}  onClick={()=>{navigate("/")}} >Go Back</button>
    </>
  )
}
export default Error;