import ClientForm 
from "@/components/clients/ClientForm";



export default function CreateClient(){


return (

<div>


<h1

className="
text-3xl
font-bold
"

>

Create Client

</h1>


<p

className="
mt-2
text-gray-500
"

>

Add a new client to your agency.

</p>



<div

className="
mt-8
"

>

<ClientForm/>


</div>


</div>


);

}