import RolePermissionTable 
from "@/components/settings/RolePermissionTable";



export default function RolesPage(){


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

Roles & Permissions

</h1>


<p

className="
mt-2
text-gray-500
"

>

Manage access control for your agency.

</p>


</div>



<RolePermissionTable/>



</div>

)

}