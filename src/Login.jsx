import React, { useState } from 'react';

const Login = () => {
const [email,setUserEmail]=useState("")
const [password,setUserPass]=useState("")
// const  [message,setMessage]=useState("")
const [usertoken,setUserToken]=useState("")
console.log(email,password)
async function loginBtn(){
    if(!email&&!password)
        return 
   try{
let fetchAPi = await fetch("https://dbioz2ek0e.execute-api.ap-south-1.amazonaws.com/mockapi/login",{
    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify({email,password})
})
let data =await fetchAPi.json()
console.group(data.token)
let token =  data.token
localStorage.setItem("token",token)
setUserToken(token)
}catch(err){
    console.log(err)
   }
}

    return (
        <div>
            <h1>login page</h1>
          
                <input placeholder='enter your mail' onChange={(e)=>setUserEmail(e.target.value)}/>
                <input placeholder='enter your password' onChange={(e)=>setUserPass(e.target.value)}/>
        <button onClick={loginBtn}>submit</button>
        <p>Message :{usertoken?usertoken:"please enter your credentials"}</p>
        </div>
    );
}

export default Login;
