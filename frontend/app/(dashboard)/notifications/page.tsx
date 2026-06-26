import NotificationList 
from "@/components/notifications/NotificationList";



export default function Notifications(){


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

Notifications

</h1>


<p

className="
mt-2
text-gray-500
"

>

Stay updated with workspace activity.

</p>


</div>



<NotificationList/>



</div>

)

}