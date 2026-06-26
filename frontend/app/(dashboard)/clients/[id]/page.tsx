import ClientHeader from "@/components/clients/ClientHeader";

import ClientStats from "@/components/clients/ClientStats";

import ClientProjects from "@/components/clients/ClientProjects";

import ActivityTimeline from "@/components/clients/ActivityTimeline";



export default function ClientDetails(){


return (

<div

className="
space-y-8
"

>


<ClientHeader/>


<ClientStats/>




<div

className="
grid
lg:grid-cols-2
gap-6
"

>


<ClientProjects/>


<ActivityTimeline/>


</div>



</div>

)


}