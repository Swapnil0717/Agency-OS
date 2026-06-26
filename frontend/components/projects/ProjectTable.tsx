import ProjectCard from "./ProjectCard";


const projects=[


{
id:"1",
name:"Website Redesign",
client:"Pixel Studio",
progress:75,
status:"In Progress" as const,
dueDate:"20 July 2026"
},


{
id:"2",
name:"CRM Application",
client:"Creative Labs",
progress:40,
status:"Planning" as const,
dueDate:"15 August 2026"
},


{
id:"3",
name:"Mobile App",
client:"Nova Agency",
progress:100,
status:"Completed" as const,
dueDate:"10 June 2026"
}


];



export default function ProjectTable(){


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

projects.map(project=>(

<ProjectCard

key={project.id}

{...project}

/>

))

}


</div>


)

}