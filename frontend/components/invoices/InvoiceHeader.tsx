import InvoiceStatus from "./InvoiceStatus";


export default function InvoiceHeader(){


return (

<div

className="
rounded-2xl
border
bg-white
p-8
"

>


<div

className="
flex
justify-between
items-start
"

>


<div>


<h1

className="
text-3xl
font-bold
"

>

Invoice #INV-001

</h1>


<p

className="
mt-2
text-gray-500
"

>

Pixel Studio

</p>


</div>




<InvoiceStatus status="Sent"/>



</div>



<div

className="
mt-8
flex
gap-4
"

>


<button

className="
bg-black
text-white
px-5
py-3
rounded-xl
"

>

Send Invoice

</button>




<button

className="
border
px-5
py-3
rounded-xl
"

>

Mark Paid

</button>



<button

className="
border
px-5
py-3
rounded-xl
"

>

Download PDF

</button>



</div>




</div>


)

}