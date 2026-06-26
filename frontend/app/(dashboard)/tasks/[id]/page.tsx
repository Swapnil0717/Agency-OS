import Link from "next/link";

import TaskHeader from "@/components/tasks/TaskHeader";



export default function TaskDetails(){


return (

<div

className="
space-y-8
"

>



<Link

href="/tasks"

className="
text-gray-500
"

>

← Back to Tasks

</Link>



<TaskHeader/>




<div

className="
rounded-2xl
border
bg-white
p-8
"

>


<h2 className="font-semibold text-lg">

Description

</h2>


<p

className="
mt-4
text-gray-600
"

>

Build the homepage section and connect API data.

</p>


</div>




</div>


)

}