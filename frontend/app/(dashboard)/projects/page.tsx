import Link from "next/link";
import ProjectTable from "@/components/projects/ProjectTable";



export default function ProjectsPage(){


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


<h1

className="
text-3xl
font-bold
"

>

Projects

</h1>


<p

className="
text-gray-500
mt-2
"

>

Manage all agency projects.

</p>


</div>



<Link

href="/projects/create"

className="
bg-black
text-white
px-5
py-3
rounded-xl
"

>

+ New Project

</Link>


</div>




<div

className="
bg-white
border
rounded-2xl
p-6
"

>


<input

placeholder="Search projects..."

className="
w-full
border
rounded-xl
px-4
py-3
"

/>


</div>




<ProjectTable/>


</div>


)

}