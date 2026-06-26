import Link from "next/link";
import TaskStatus from "./TaskStatus";


interface Props{

id:string;

title:string;

project:string;

priority:string;

status:
"Todo"
|
"In Progress"
|
"Review"
|
"Completed";

assignee:string;

due:string;

}



export default function TaskCard({

id,
title,
project,
priority,
status,
assignee,
due

}:Props){


return (

<div

className="
rounded-2xl
border
bg-white
p-5
hover:shadow-md
transition
"

>


<div

className="
flex
justify-between
"

>


<h2 className="font-semibold">

{title}

</h2>


<TaskStatus status={status}/>


</div>




<p

className="
mt-2
text-sm
text-gray-500
"

>

{project}

</p>



<div

className="
mt-5
space-y-2
text-sm
"

>


<p>

Priority: {priority}

</p>


<p>

Assigned: {assignee}

</p>


<p>

Due: {due}

</p>



</div>



<Link

href={`/tasks/${id}`}

className="
block
mt-5
text-sm
font-medium
"

>

View Task →

</Link>



</div>

)

}