import Link from "next/link";

import InvoiceTable from "@/components/invoices/InvoiceTable";



export default function InvoicePage(){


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

Invoices

</h1>


<p className="text-gray-500 mt-2">

Manage billing and payments.

</p>


</div>



<Link

href="/invoices/create"

className="
bg-black
text-white
px-5
py-3
rounded-xl
"

>

+ Create Invoice

</Link>


</div>




<InvoiceTable/>


</div>

)

}