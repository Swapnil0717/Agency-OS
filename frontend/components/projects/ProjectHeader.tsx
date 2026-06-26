import Link from "next/link";
import StatusBadge from "./StatusBadge";


export default function ProjectHeader(){


return (

<div

className="
rounded-2xl
border
bg-white
p-8
"

>


<div

className="
flex
justify-between
items-start
"

>


<div>


<h1

className="
text-3xl
font-bold
"

>

Website Redesign

</h1>


<p

className="
mt-2
text-gray-500
"

>

Pixel Studio

</p>


</div>




<div

className="
space-y-3
text-right
"

>


<StatusBadge status="In Progress"/>



<Link

href="/projects/edit/1"

className="
block
rounded-xl
border
px-4
py-2
text-sm
hover:bg-gray-50
"

>

Edit Project

</Link>



</div>



</div>





<div className="mt-8">


<div

className="
flex
justify-between
text-sm
mb-2
"

>


<span>

Progress

</span>


<span>

75%

</span>


</div>




<div

className="
h-3
rounded-full
bg-gray-200
"

>


<div

className="
h-3
rounded-full
bg-black
"

style={{
width:"75%"
}}


/>


</div>


</div>



</div>


)

}