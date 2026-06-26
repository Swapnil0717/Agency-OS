import Link from "next/link";

import ClientTable from "@/components/clients/ClientTable";



export default function ClientsPage(){


return (

<div className="space-y-8">



<div

className="
flex
flex-col
md:flex-row
md:items-center
md:justify-between
gap-4
"

>


<div>


<h1

className="
text-3xl
font-bold
"

>

Clients

</h1>


<p

className="
mt-2
text-gray-500
"

>

Manage all your agency clients in one place.

</p>


</div>



<Link

href="/clients/create"

className="
rounded-xl
bg-black
px-5
py-3
text-white
hover:bg-gray-800
"

>

+ Add Client

</Link>



</div>





<div

className="
grid
md:grid-cols-3
gap-6
"

>


<div

className="
rounded-2xl
border
bg-white
p-6
"

>

<p className="text-gray-500">

Total Clients

</p>


<h2 className="text-3xl font-bold mt-2">

24

</h2>


</div>



<div

className="
rounded-2xl
border
bg-white
p-6
"

>

<p className="text-gray-500">

Active Projects

</p>


<h2 className="text-3xl font-bold mt-2">

48

</h2>


</div>




<div

className="
rounded-2xl
border
bg-white
p-6
"

>

<p className="text-gray-500">

Revenue

</p>


<h2 className="text-3xl font-bold mt-2">

$42k

</h2>


</div>



</div>





<div

className="
rounded-2xl
border
bg-white
p-6
"

>


<div

className="
mb-6
"

>


<input

placeholder="Search clients..."

className="
w-full
rounded-xl
border
px-4
py-3
outline-none
focus:ring-2
focus:ring-black
"

/>


</div>




<ClientTable/>



</div>




</div>


)

}