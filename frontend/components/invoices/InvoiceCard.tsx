import Link from "next/link";

import InvoiceStatus from "./InvoiceStatus";


interface Props{

id:string;

client:string;

amount:string;

status:
"Draft"
|
"Sent"
|
"Paid"
|
"Overdue";

date:string;

}



export default function InvoiceCard({

id,
client,
amount,
status,
date

}:Props){


return (

<div

className="
rounded-2xl
border
bg-white
p-6
hover:shadow-md
"

>


<div className="
flex
justify-between
">

<div>

<h2 className="font-semibold">

{client}

</h2>


<p className="text-sm text-gray-500">

Invoice #{id}

</p>

</div>



<InvoiceStatus status={status}/>


</div>



<div className="mt-6">


<p className="text-2xl font-bold">

{amount}

</p>


<p className="text-sm text-gray-500">

Due {date}

</p>


</div>



<Link

href={`/invoices/${id}`}

className="
block
mt-5
text-sm
font-medium
"

>

View Invoice →

</Link>



</div>


)

}