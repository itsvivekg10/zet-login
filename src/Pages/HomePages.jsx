import { useEffect, useState } from 'react';
import Header from '../Components/Header';

const HomePages = () => {
const[data,setData]=useState([])
const[load,setLoad]=useState(false)
const[error,setError]=useState("")
const[cart,setCart]=useState([])
    async function fetchApi (){
    try{
let data = await fetch("https://fakestoreapi.com/products")
let res = await data.json()
setLoad(true)
setData(res)
console.log(res)
    }catch(error){
        setError(error)
        console.log(error)
    }
}
useEffect(()=>{
fetchApi()
},[])
function addToCart(id){
let res = data.find((ele)=>ele.id==id)
setCart((prev)=>[...prev,res])

 localStorage.setItem("list",JSON.stringify(cart))
}
// console.log(cart)
    return (
        <div>
           
<h1>Products</h1>
<div  >
{data.map((ele,i)=>{return<div key={ele.id}><h4>{ele.title}</h4><img src={ele.image}/><button  onClick={()=>{addToCart(ele.id)}}>ADD</button>
<h6>{ele.price}</h6>

</div>})}

</div>
        </div>
    );
}

export default HomePages;
