import NotificationBadge 
from "./NotificationBadge";


interface Props{

title:string;

message:string;

type:string;

time:string;

read:boolean;

}



export default function NotificationItem({

title,
message,
type,
time,
read

}:Props){


return (

<div

className={`
rounded-2xl
border
bg-white
p-6
flex
justify-between
${read ? "" : "border-black"}
`

}

>


<div>


<div

className="
flex
items-center
gap-3
"

>


<h2 className="font-semibold">

{title}

</h2>


<NotificationBadge type={type}/>


</div>



<p

className="
mt-2
text-gray-600
"

>

{message}

</p>



<p

className="
mt-3
text-sm
text-gray-400
"

>

{time}

</p>


</div>



<button

className="
border
rounded-xl
px-4
py-2
text-sm
"

>

Mark Read

</button>



</div>

)

}