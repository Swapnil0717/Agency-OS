import StatsCard 
from "@/components/dashboard/StatsCard";


import RevenueOverview 
from "@/components/dashboard/RevenueOverview";


import ProjectStats 
from "@/components/dashboard/ProjectStats";


import QuickActions 
from "@/components/dashboard/QuickActions";


import UpcomingPayments 
from "@/components/dashboard/UpcomingPayments";



export default function Dashboard(){


return (

<div

className="
space-y-8
"

>


<div>


<h1 className="text-3xl font-bold">

Dashboard

</h1>


<p className="text-gray-500 mt-2">

Welcome back to Agency OS.

</p>


</div>




<div

className="
grid
md:grid-cols-3
gap-6
"

>


<StatsCard

title="Clients"

value="120"

/>


<StatsCard

title="Projects"

value="34"

/>


<StatsCard

title="Revenue"

value="$42K"

/>


</div>





<RevenueOverview/>




<div

className="
grid
lg:grid-cols-2
gap-6
"

>


<ProjectStats/>


<UpcomingPayments/>


</div>




<QuickActions/>



</div>

)

}