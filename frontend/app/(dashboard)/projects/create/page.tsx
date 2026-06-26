import ProjectForm from "@/components/projects/ProjectForm";


export default function CreateProject(){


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

Create Project

</h1>


<p

className="
text-gray-500
mt-2
"

>

Create and manage a new agency project.

</p>


</div>




<ProjectForm/>


</div>


)

}