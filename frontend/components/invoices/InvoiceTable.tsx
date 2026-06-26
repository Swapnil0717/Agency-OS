import InvoiceCard from "./InvoiceCard";


const invoices=[


{
id:"INV-001",
client:"Pixel Studio",
amount:"$5000",
status:"Sent" as const,
date:"20 July"
},


{
id:"INV-002",
client:"Creative Labs",
amount:"$2500",
status:"Paid" as const,
date:"10 July"
},


{
id:"INV-003",
client:"Nova Agency",
amount:"$1000",
status:"Draft" as const,
date:"30 July"
}


];



export default function InvoiceTable(){


return (

<div

className="
grid
md:grid-cols-2
xl:grid-cols-3
gap-6
"

>


{

invoices.map(invoice=>(


<InvoiceCard

key={invoice.id}

{...invoice}

/>


))


}



</div>

)

}