import Link from "next/link";


export default function ClientHeader(){


return (

<div

className="
rounded-2xl
border
bg-white
p-8
flex
flex-col
md:flex-row
md:items-center
md:justify-between
gap-6
"

>


<div

className="
flex
items-center
gap-5
"

>


<div

className="
h-16
w-16
rounded-2xl
bg-black
text-white
flex
items-center
justify-center
text-xl
font-bold
"

>

J

</div>



<div>


<h1

className="
text-2xl
font-bold
"

>

John Smith

</h1>


<p

className="
text-gray-500
"

>

Pixel Studio

</p>


<p

className="
text-sm
mt-1
"

>

john@email.com

</p>



</div>



</div>




<Link

href="/clients"

className="
rounded-xl
border
px-5
py-3
hover:bg-gray-50
"

>

Edit Client

</Link>



</div>

)

}