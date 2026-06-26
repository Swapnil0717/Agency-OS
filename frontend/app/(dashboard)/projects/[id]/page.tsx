import Link from "next/link";

import ProjectHeader from "@/components/projects/ProjectHeader";
import ProjectOverview from "@/components/projects/ProjectOverview";
import TeamMembers from "@/components/projects/TeamMembers";
import RecentTasks from "@/components/projects/RecentTasks";


export default function ProjectDetails(){


return (

<div

className="
space-y-8
"

>


<Link

href="/projects"

className="
text-sm
text-gray-500
hover:text-black
"

>

← Back to Projects

</Link>



<ProjectHeader/>



<div

className="
grid
lg:grid-cols-2
gap-6
"

>


<ProjectOverview/>

<TeamMembers/>


</div>



<RecentTasks/>



</div>


)

}