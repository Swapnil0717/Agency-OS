"use client";


import {

useForm

} from "react-hook-form";



export default function ClientForm(){



const {

register,

handleSubmit

}=useForm();



function submit(data:any){


console.log(data);


}



return (

<form

onSubmit={
handleSubmit(submit)
}

className="
space-y-5
max-w-xl
"

>



<input

{...register("name")}

placeholder="Client name"

className="
w-full
border
rounded-xl
px-4
py-3
"

/>



<input

{...register("company")}

placeholder="Company name"

className="
w-full
border
rounded-xl
px-4
py-3
"

/>



<input

{...register("email")}

placeholder="Email"

className="
w-full
border
rounded-xl
px-4
py-3
"

/>




<button

className="
bg-black
text-white
rounded-xl
px-6
py-3
"

>

Create Client

</button>



</form>

);


}