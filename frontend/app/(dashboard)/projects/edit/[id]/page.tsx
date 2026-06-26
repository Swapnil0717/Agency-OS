import ProjectForm from "@/components/projects/ProjectForm";


export default function EditProject(){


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

Edit Project

</h1>


<p

className="
mt-2
text-gray-500
"

>

Update project information.

</p>


</div>



<ProjectForm/>




</div>


)

}