"use client";


import {useState} from "react";


export default function InvoiceForm(){


const [items,setItems]=useState([

{
name:"",
price:""
}

]);



return (

<form

className="
rounded-2xl
border
bg-white
p-8
space-y-6
"

>


<div>


<label>

Client

</label>


<input

placeholder="Client name"

className="
mt-2
w-full
border
rounded-xl
px-4
py-3
"

/>


</div>




<div>


<label>

Invoice Items

</label>



{

items.map((item,index)=>(


<div

key={index}

className="
grid
grid-cols-2
gap-4
mt-3
"

>


<input

placeholder="Service"

className="
border
rounded-xl
px-4
py-3
"

/>


<input

placeholder="Amount"

className="
border
rounded-xl
px-4
py-3
"

/>



</div>


))

}



</div>




<button

className="
bg-black
text-white
px-6
py-3
rounded-xl
"

>

Create Invoice

</button>



</form>


)

}