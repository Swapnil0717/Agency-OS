import ClientInvoiceCard 
from "@/components/client-portal/ClientInvoiceCard";


export default function ClientInvoices(){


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

Invoices

</h1>


<p

className="
mt-2
text-gray-500
"

>

View and manage your billing.

</p>


</div>




<div

className="
grid
md:grid-cols-2
xl:grid-cols-3
gap-6
"

>


<ClientInvoiceCard

id="INV-001"

amount="$5000"

status="Pending Payment"

/>



<ClientInvoiceCard

id="INV-002"

amount="$2500"

status="Paid"

/>



</div>



</div>


)

}