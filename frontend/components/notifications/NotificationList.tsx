import NotificationItem 
from "./NotificationItem";



const notifications=[


{

title:"New Project Created",

message:"Website redesign project created",

type:"project",

time:"5 minutes ago",

read:false

},


{

title:"Invoice Paid",

message:"Invoice #INV-001 was paid",

type:"invoice",

time:"1 hour ago",

read:true

},


{

title:"File Uploaded",

message:"New design file uploaded",

type:"file",

time:"Yesterday",

read:false

}


];



export default function NotificationList(){


return (

<div

className="
space-y-5
"

>


{

notifications.map((item,index)=>(


<NotificationItem

key={index}

{...item}

/>


))


}


</div>

)

}