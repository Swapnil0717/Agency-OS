import Link from "next/link";


const actions=[

{
name:"Create Client",
link:"/clients/create"
},

{
name:"Create Project",
link:"/projects/create"
},

{
name:"Create Invoice",
link:"/invoices/create"
}

];



export default function QuickActions(){


return (

<div

className="
rounded-2xl
border
bg-white
p-8
"

>


<h2 className="text-xl font-semibold">

Quick Actions

</h2>



<div

className="
mt-5
space-y-3
"

>


{

actions.map(action=>(


<Link

key={action.name}

href={action.link}

className="
block
border
rounded-xl
px-5
py-3
hover:bg-gray-50
"

>

+ {action.name}

</Link>


))


}


</div>



</div>

)

}