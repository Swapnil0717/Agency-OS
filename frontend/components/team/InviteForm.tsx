"use client";


import {
useState
} from "react";



export default function InviteForm(){


const [email,setEmail]=useState("");



function submit(){

console.log(email);

}



return (

<div

className="
rounded-2xl
border
bg-white
p-8
space-y-5
"

>


<div>


<label>

Email Address

</label>


<input

value={email}

onChange={
e=>setEmail(e.target.value)
}

placeholder="member@email.com"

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




<select

className="
w-full
border
rounded-xl
px-4
py-3
"

>

<option>

Developer

</option>


<option>

Manager

</option>


<option>

Client

</option>


</select>



<button

onClick={submit}

className="
bg-black
text-white
rounded-xl
px-6
py-3
"

>

Send Invite

</button>


</div>

)

}