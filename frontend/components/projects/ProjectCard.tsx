import Link from "next/link";
import StatusBadge from "./StatusBadge";


interface Props{

id:string;

name:string;

client:string;

progress:number;

status:
"Planning"
|
"In Progress"
|
"Completed"
|
"On Hold";

dueDate:string;

}



export default function ProjectCard({

id,
name,
client,
progress,
status,
dueDate

}:Props){


return (

<div

className="
rounded-2xl
border
bg-white
p-6
shadow-sm
hover:shadow-md
transition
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

<h2

className="
font-semibold
text-lg
"

>

{name}

</h2>


<p

className="
text-sm
text-gray-500
"

>

{client}

</p>


</div>


<StatusBadge status={status}/>


</div>




<div className="mt-6">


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

{progress}%

</span>


</div>



<div

className="
h-2
bg-gray-200
rounded-full
"

>


<div

className="
h-2
bg-black
rounded-full
"

style={{
width:`${progress}%`
}}


/>


</div>


</div>




<div

className="
mt-6
flex
justify-between
text-sm
text-gray-500
"

>


<span>

Due {dueDate}

</span>


<Link

href={`/projects/${id}`}

className="
font-medium
text-black
"

>

View →

</Link>


</div>



</div>

)

}