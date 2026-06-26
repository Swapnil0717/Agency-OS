import TaskCard from "./TaskCard";


const tasks=[


{

id:"1",

title:"Create Homepage",

project:"Website Redesign",

priority:"High",

status:"In Progress" as const,

assignee:"John",

due:"20 July"

},



{

id:"2",

title:"Database Setup",

project:"CRM App",

priority:"Medium",

status:"Todo" as const,

assignee:"Mike",

due:"25 July"

},



{

id:"3",

title:"Testing",

project:"Mobile App",

priority:"Low",

status:"Completed" as const,

assignee:"Sarah",

due:"10 July"

}


];



export default function TaskBoard(){


return (

<div

className="
grid
md:grid-cols-2
xl:grid-cols-3
gap-6
"

>


{

tasks.map(task=>(


<TaskCard

key={task.id}

{...task}

/>


))

}



</div>

)

}