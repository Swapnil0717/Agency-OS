import Link from "next/link";


interface Props{

id:string;

name:string;

type:string;

size:string;

owner:string;

}



export default function FileCard({

id,
name,
type,
size,
owner

}:Props){


return (

<div

className="
rounded-2xl
border
bg-white
p-6
hover:shadow-md
transition
"

>


<div

className="
flex
justify-between
"

>


<div>


<h2 className="font-semibold">

{name}

</h2>


<p className="text-sm text-gray-500">

{type}

</p>


</div>


<div

className="
h-10
w-10
rounded-xl
bg-gray-100
flex
items-center
justify-center
"

>

📄

</div>


</div>




<div

className="
mt-5
space-y-2
text-sm
text-gray-600
"

>


<p>

Size: {size}

</p>


<p>

Owner: {owner}

</p>


</div>




<div

className="
mt-5
flex
gap-3
"

>


<button

className="
border
rounded-xl
px-4
py-2
text-sm
"

>

Download

</button>



<button

className="
border
rounded-xl
px-4
py-2
text-sm
"

>

Delete

</button>



</div>



<Link

href={`/files/${id}`}

className="
block
mt-5
font-medium
text-sm
"

>

View Details →

</Link>



</div>

)

}