import ClientHeader from "@/components/client-portal/ClientHeader";


export default function ClientDashboard(){


return (

<div

className="
space-y-8
"

>


<ClientHeader/>




<div

className="
grid
md:grid-cols-3
gap-6
"

>


<div className="
rounded-2xl
border
bg-white
p-6
"

>

<h2 className="font-semibold">

Active Projects

</h2>


<p className="text-3xl mt-4 font-bold">

3

</p>


</div>



<div className="
rounded-2xl
border
bg-white
p-6
"

>

<h2 className="font-semibold">

Pending Invoices

</h2>


<p className="text-3xl mt-4 font-bold">

2

</p>


</div>



<div className="
rounded-2xl
border
bg-white
p-6
"

>

<h2 className="font-semibold">

Files

</h2>


<p className="text-3xl mt-4 font-bold">

12

</p>


</div>


</div>



</div>

)

}