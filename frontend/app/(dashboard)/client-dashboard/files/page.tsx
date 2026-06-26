import ClientFileCard 
from "@/components/client-portal/ClientFileCard";



export default function ClientFiles(){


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

Files

</h1>


<p

className="
mt-2
text-gray-500
"

>

Access project documents and assets.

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


<ClientFileCard

name="Project Proposal.pdf"

type="PDF Document"

/>



<ClientFileCard

name="Design Assets.zip"

type="Archive"

/>



<ClientFileCard

name="Final Website.fig"

type="Design File"

/>



</div>



</div>


)

}