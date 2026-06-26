import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle,
} from "lucide-react";


export default function Hero(){


return (

<section
className="
pt-40
pb-24
"
>


<div
className="
mx-auto
max-w-7xl
px-6
grid
lg:grid-cols-2
gap-12
items-center
"
>


{/* Left */}

<div>


<div
className="
inline-flex
items-center
gap-2
rounded-full
border
px-4
py-2
text-sm
text-gray-600
"
>

<CheckCircle size={16}/>

Built for modern agencies


</div>



<h1
className="
mt-8
text-5xl
font-bold
tracking-tight
leading-tight
md:text-6xl
"
>


The all-in-one OS
for modern digital agencies


</h1>



<p
className="
mt-6
text-lg
text-gray-600
max-w-xl
"
>

Manage clients, projects, tasks, invoices,
files and your team from one powerful workspace.
Replace messy tools and focus on growth.


</p>



<div
className="
mt-8
flex
gap-4
"
>


<Button
size="lg"
>

Get Started Free

<ArrowRight
className="ml-2"
size={18}
/>

</Button>



<Button
size="lg"
variant="outline"
>

View Demo

</Button>


</div>




<div
className="
mt-8
flex
gap-6
text-sm
text-gray-500
"
>

<span>
✓ No credit card
</span>


<span>
✓ 14 day trial
</span>


<span>
✓ Cancel anytime
</span>


</div>


</div>





{/* Dashboard Preview */}

<div
className="
relative
"
>


<div
className="
rounded-2xl
border
shadow-xl
overflow-hidden
bg-white
"
>


<div
className="
h-12
border-b
flex
items-center
px-5
gap-2
"
>


<div className="h-3 w-3 rounded-full bg-red-400"/>

<div className="h-3 w-3 rounded-full bg-yellow-400"/>

<div className="h-3 w-3 rounded-full bg-green-400"/>


</div>



<div
className="
p-6
space-y-5
"
>


<div
className="
grid
grid-cols-3
gap-4
"
>

{
[
"Revenue",
"Projects",
"Tasks"
].map(
(item)=>(
<div
key={item}
className="
rounded-xl
bg-gray-100
p-4
"
>

<p className="text-sm text-gray-500">
{item}
</p>

<p className="mt-2 text-xl font-bold">
124
</p>


</div>

)

)

}


</div>



<div
className="
h-40
rounded-xl
bg-gray-100
"
>


</div>



</div>


</div>


</div>


</div>


</section>


);


}