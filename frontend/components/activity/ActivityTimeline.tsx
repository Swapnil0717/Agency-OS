import ActivityItem 
from "./ActivityItem";



const activities=[


{
user:"John",
action:"created a new project",
time:"2 minutes ago"
},


{
user:"Sarah",
action:"uploaded a file",
time:"1 hour ago"
},


{
user:"Admin",
action:"marked invoice paid",
time:"Yesterday"
}


];



export default function ActivityTimeline(){


return (

<div

className="
rounded-2xl
border
bg-white
p-8
space-y-6
"

>


{

activities.map((activity,index)=>(


<ActivityItem

key={index}

{...activity}

/>


))


}



</div>

)

}