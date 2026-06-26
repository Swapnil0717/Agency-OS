import Link from "next/link";


interface Props {

id:string;

name:string;

email:string;

company:string;

projects:number;

status:string;

}


export default function ClientCard({

id,

name,

email,

company,

projects,

status

}:Props){


return (

<div

className="
group
rounded-2xl
border
bg-white
p-6
shadow-sm
hover:shadow-lg
transition
"

>


<div

className="
flex
items-center
justify-between
"

>


<div

className="
flex
items-center
gap-4
"

>


<div

className="
h-12
w-12
rounded-xl
bg-black
text-white
flex
items-center
justify-center
font-bold
"

>

{name[0]}

</div>


<div>


<h3

className="
font-semibold
"

>

{name}

</h3>


<p

className="
text-sm
text-gray-500
"

>

{company}

</p>


</div>


</div>



<span

className="
rounded-full
bg-green-100
px-3
py-1
text-xs
text-green-700
"

>

{status}

</span>


</div>




<div

className="
mt-6
space-y-2
text-sm
text-gray-600
"

>


<p>

📧 {email}

</p>


<p>

📁 {projects} Projects

</p>


</div>




<Link

href={`/clients/${id}`}

className="
mt-6
inline-block
text-sm
font-medium
hover:underline
"

>

View Client →

</Link>



</div>


);

}