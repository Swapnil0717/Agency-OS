"use client";


import Link from "next/link";

import {
  LayoutDashboard,
  Users,
  FolderKanban,
  CheckSquare,
  FileText,
  Upload,
  Settings
} from "lucide-react";



const menu = [

{
name:"Dashboard",
href:"/dashboard",
icon:LayoutDashboard
},

{
name:"Clients",
href:"/clients",
icon:Users
},

{
name:"Projects",
href:"/projects",
icon:FolderKanban
},

{
name:"Tasks",
href:"/tasks",
icon:CheckSquare
},

{
name:"Invoices",
href:"/invoices",
icon:FileText
},

{
name:"Files",
href:"/files",
icon:Upload
},

{
name:"Settings",
href:"/settings",
icon:Settings
}

];



export default function Sidebar(){


return (

<aside

className="
hidden
lg:flex
w-64
border-r
bg-white
min-h-screen
flex-col
"


>



<div

className="
h-20
flex
items-center
px-6
border-b
font-bold
text-xl
"


>


<div

className="
h-9
w-9
rounded-xl
bg-black
text-white
flex
items-center
justify-center
mr-3
"

>

A

</div>


Agency OS


</div>





<nav

className="
flex-1
p-4
space-y-2
"

>


{

menu.map((item)=>{


const Icon=item.icon;


return (

<Link

key={item.name}

href={item.href}

className="
flex
items-center
gap-3
rounded-xl
px-4
py-3
text-gray-600
hover:bg-gray-100
hover:text-black
transition
"

>


<Icon size={20}/>


{item.name}


</Link>

)

})

}


</nav>




</aside>


);


}