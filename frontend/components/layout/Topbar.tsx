"use client";


import {
Bell
} from "lucide-react";



export default function Topbar(){


return (

<header

className="
h-20
border-b
bg-white
flex
items-center
justify-between
px-6
"


>


<div>


<h2

className="
font-semibold
text-lg
"

>

Good morning 👋

</h2>


<p

className="
text-sm
text-gray-500
"

>

Welcome back to Agency OS

</p>


</div>





<div

className="
flex
items-center
gap-5
"

>


<button>


<Bell size={20}/>


</button>



<div

className="
h-10
w-10
rounded-full
bg-black
text-white
flex
items-center
justify-center
font-semibold
"

>

M

</div>



</div>


</header>


);


}