import Link from "next/link";

import RoleBadge from "./RoleBadge";


interface Props{

id:string;

name:string;

email:string;

role:
"Owner"
|
"Manager"
|
"Developer"
|
"Client";

}



export default function MemberCard({

id,
name,
email,
role

}:Props){


return (

<div

className="
rounded-2xl
border
bg-white
p-6
hover:shadow-md
transition
"

>


<div

className="
flex
items-center
gap-4
"

>


<div

className="
h-12
w-12
rounded-full
bg-black
text-white
flex
items-center
justify-center
"

>

{name[0]}

</div>



<div>


<h2 className="font-semibold">

{name}

</h2>


<p className="text-sm text-gray-500">

{email}

</p>


</div>


</div>



<div className="mt-5 flex justify-between items-center">


<RoleBadge role={role}/>



<Link

href={`/team/${id}`}

className="
text-sm
font-medium
"

>

View →

</Link>


</div>


</div>


)

}