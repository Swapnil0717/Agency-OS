import Link from "next/link";


export default function FileHeader(){


return (

<div

className="
rounded-2xl
border
bg-white
p-8
"

>


<h1

className="
text-3xl
font-bold
"

>

homepage-design.fig

</h1>



<p

className="
mt-2
text-gray-500
"

>

Website Redesign Project

</p>



<div

className="
mt-6
flex
gap-4
"

>


<button

className="
bg-black
text-white
px-5
py-3
rounded-xl
"

>

Download

</button>



<button

className="
border
px-5
py-3
rounded-xl
"

>

Delete

</button>



</div>



</div>

)

}