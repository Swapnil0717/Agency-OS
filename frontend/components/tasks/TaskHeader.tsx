import TaskStatus from "./TaskStatus";


export default function TaskHeader(){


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
"

>


<div>


<h1

className="
text-3xl
font-bold
"

>

Create Homepage

</h1>


<p

className="
mt-2
text-gray-500
"

>

Website Redesign

</p>


</div>



<TaskStatus status="In Progress"/>


</div>




<div className="mt-6 text-sm text-gray-600">


<p>

Assigned: John Developer

</p>


<p>

Priority: High

</p>


<p>

Due: 20 July 2026

</p>



</div>



</div>


)

}