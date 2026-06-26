import TaskForm from "@/components/tasks/TaskForm";


export default function CreateTask(){


return (

<div

className="
space-y-8
"

>


<div>


<h1

className="
text-3xl
font-bold
"

>

Create Task

</h1>


<p

className="
mt-2
text-gray-500
"

>

Create a new project task.

</p>


</div>



<TaskForm/>


</div>


)

}