"use client";


import {
useForm
} from "react-hook-form";


import {
z
} from "zod";


import {
zodResolver
} from "@hookform/resolvers/zod";


import {Textarea} from "@/components/ui/textarea";



const schema=z.object({

name:z.string().min(3),

client:z.string().min(2),

description:z.string().min(10),

startDate:z.string(),

dueDate:z.string(),

status:z.string(),

priority:z.string(),

budget:z.string()

});



type FormData=z.infer<typeof schema>;




export default function ProjectForm(){



const {

register,

handleSubmit,

formState:{errors}

}=useForm<FormData>({

resolver:zodResolver(schema)

});





function submit(data:FormData){


console.log(data);


}





return (

<form

onSubmit={handleSubmit(submit)}

className="
space-y-6
bg-white
border
rounded-2xl
p-8
"


>



<div>


<label className="text-sm font-medium">

Project Name

</label>


<input

{...register("name")}

placeholder="Website redesign"

className="
mt-2
w-full
rounded-xl
border
px-4
py-3
"

/>


</div>



<div>


<label>

Client

</label>


<select

{...register("client")}

className="
mt-2
w-full
rounded-xl
border
px-4
py-3
"


>


<option>

Select client

</option>

<option>

Pixel Studio

</option>

<option>

Creative Labs

</option>


</select>


</div>




<div>


<label>

Description

</label>


<Textarea

{...register("description")}

placeholder="Project details"

/>


</div>




<div className="
grid
md:grid-cols-2
gap-6
">


<div>


<label>

Start Date

</label>


<input

type="date"

{...register("startDate")}

className="
mt-2
w-full
border
rounded-xl
px-4
py-3
"

/>


</div>




<div>


<label>

Due Date

</label>


<input

type="date"

{...register("dueDate")}

className="
mt-2
w-full
border
rounded-xl
px-4
py-3
"

/>


</div>


</div>





<div className="
grid
md:grid-cols-3
gap-6
">


<select

{...register("status")}

className="
border
rounded-xl
px-4
py-3
"

>


<option>

Planning

</option>


<option>

In Progress

</option>


<option>

Completed

</option>


</select>



<select

{...register("priority")}

className="
border
rounded-xl
px-4
py-3
"

>

<option>

Low Priority

</option>


<option>

Medium Priority

</option>


<option>

High Priority

</option>


</select>



<input

{...register("budget")}

placeholder="Budget"

className="
border
rounded-xl
px-4
py-3
"

/>



</div>





<button

type="submit"

className="
rounded-xl
bg-black
px-6
py-3
text-white
"

>

Create Project

</button>



</form>

)

}