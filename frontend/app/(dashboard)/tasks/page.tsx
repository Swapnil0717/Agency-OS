import Link from "next/link";
import TaskBoard from "@/components/tasks/TaskBoard";



export default function TasksPage(){


return (

<div

className="
space-y-8
"

>



<div

className="
flex
justify-between
items-center
"

>


<div>


<h1 className="text-3xl font-bold">

Tasks

</h1>


<p className="mt-2 text-gray-500">

Manage project tasks and workflow.

</p>


</div>



<Link

href="/tasks/create"

className="
bg-black
text-white
px-5
py-3
rounded-xl
"

>

+ Create Task

</Link>



</div>




<TaskBoard/>



</div>

)

}