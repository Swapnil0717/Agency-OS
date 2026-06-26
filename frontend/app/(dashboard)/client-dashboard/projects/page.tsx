import ClientProjectCard from "@/components/client-portal/ClientProjectCard";


export default function ClientProjects(){


return (

<div className="space-y-8">


<h1 className="text-3xl font-bold">

Projects

</h1>



<div

className="
grid
md:grid-cols-2
gap-6
"

>


<ClientProjectCard

name="Website Redesign"

progress={75}

status="In Progress"

/>



<ClientProjectCard

name="Mobile App"

progress={40}

status="Development"

/>



</div>



</div>

)

}