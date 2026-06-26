import Link from "next/link";

import MemberTable from "@/components/team/MemberTable";


export default function TeamPage(){


return (

<div

className="
space-y-8
"

>


<div

className="
flex
justify-between
items-center
"

>


<div>


<h1 className="text-3xl font-bold">

Team

</h1>


<p className="mt-2 text-gray-500">

Manage agency members and roles.

</p>


</div>




<Link

href="/team/invite"

className="
bg-black
text-white
px-5
py-3
rounded-xl
"

>

+ Invite Member

</Link>



</div>



<MemberTable/>


</div>


)

}