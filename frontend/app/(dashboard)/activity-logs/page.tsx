import ActivityTimeline 
from "@/components/activity/ActivityTimeline";



export default function ActivityLogs(){


return (

<div

className="
space-y-8
"

>


<div>


<h1 className="text-3xl font-bold">

Activity Logs

</h1>


<p className="text-gray-500 mt-2">

Track workspace activities.

</p>


</div>




<ActivityTimeline/>



</div>

)

}