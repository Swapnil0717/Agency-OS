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


const schema = z.object({

title:
z.string().min(3),

project:
z.string().min(2),

description:
z.string().min(5),

assignee:
z.string().min(2),

priority:
z.string(),

status:
z.string(),

dueDate:
z.string()

});



type FormData = z.infer<typeof schema>;



export default function TaskForm(){



const {

register,

handleSubmit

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
rounded-2xl
border
bg-white
p-8
space-y-6
"

>


<div>

<label>

Task Title

</label>


<input

{...register("title")}

placeholder="Create homepage"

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

Project

</label>


<select

{...register("project")}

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

Select Project

</option>


<option>

Website Redesign

</option>


<option>

CRM Application

</option>


</select>


</div>




<div>

<label>

Description

</label>


<textarea

{...register("description")}

placeholder="Task details"

className="
mt-2
w-full
rounded-xl
border
px-4
py-3
h-32
"

/>


</div>





<div

className="
grid
md:grid-cols-2
gap-6
"

>


<div>

<label>

Assignee

</label>


<select

{...register("assignee")}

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

John Developer

</option>


<option>

Sarah Designer

</option>


</select>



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
rounded-xl
border
px-4
py-3
"

/>



</div>


</div>





<div

className="
grid
md:grid-cols-2
gap-6
"

>



<select

{...register("priority")}

className="
rounded-xl
border
px-4
py-3
"

>


<option>

Low

</option>


<option>

Medium

</option>


<option>

High

</option>



</select>




<select

{...register("status")}

className="
rounded-xl
border
px-4
py-3
"

>


<option>

Todo

</option>


<option>

In Progress

</option>


<option>

Review

</option>


<option>

Completed

</option>



</select>



</div>





<button

className="
bg-black
text-white
rounded-xl
px-6
py-3
"

>

Create Task

</button>



</form>


)

}