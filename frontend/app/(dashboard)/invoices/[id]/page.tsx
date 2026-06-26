import Link from "next/link";

import InvoiceHeader 
from "@/components/invoices/InvoiceHeader";


import InvoiceItems
from "@/components/invoices/InvoiceItems";



export default function InvoiceDetails(){


return (

<div

className="
space-y-8
"

>



<Link

href="/invoices"

className="
text-gray-500
"

>

← Back to Invoices

</Link>




<InvoiceHeader/>




<InvoiceItems/>




<div

className="
rounded-2xl
border
bg-white
p-8
"

>


<h2 className="font-semibold">

Client Information

</h2>



<div

className="
mt-4
text-gray-600
space-y-2
"

>


<p>

Pixel Studio

</p>


<p>

billing@pixelstudio.com

</p>


<p>

Project: Website Redesign

</p>



</div>



</div>




</div>

)

}