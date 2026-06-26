"use client";


import {useState} from "react";
import {Eye,EyeOff} from "lucide-react";


interface Props {

value:string;

onChange:(value:string)=>void;

placeholder?:string;

}



export default function PasswordInput({
value,
onChange,
placeholder="Password"

}:Props){


const [show,setShow]=useState(false);


return (

<div
className="
relative
"
>


<input

type={show ? "text":"password"}

value={value}

onChange={(e)=>onChange(e.target.value)}

placeholder={placeholder}

className="
w-full
rounded-xl
border
px-4
py-3
pr-12
outline-none
focus:ring-2
focus:ring-black
"

/>


<button

type="button"

onClick={()=>setShow(!show)}

className="
absolute
right-4
top-3
text-gray-500
"

>

{
show ?

<EyeOff size={20}/>

:

<Eye size={20}/>

}

</button>


</div>


)

}