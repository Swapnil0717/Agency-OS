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


import AuthCard from "@/components/auth/AuthCard";



const schema = z.object({

email:
z.string()
.email("Enter valid email")

});


type FormData =
z.infer<typeof schema>;



export default function ForgotPassword(){


const {

register,

handleSubmit,

formState:{
errors
}

}=useForm<FormData>({

resolver:zodResolver(schema)

});



function submit(data:FormData){

console.log(
"Reset request:",
data
);

}



return (

<AuthCard


title="Forgot password?"

description="Enter your email and we will send you a reset link."


footerText="Remember your password?"

footerLink="Login"

footerHref="/login"


>



<form

onSubmit={
handleSubmit(submit)
}

className="
space-y-5
"

>


<input


{...register("email")}


placeholder="Email address"


className="
w-full
rounded-xl
border
px-4
py-3
outline-none
focus:ring-2
focus:ring-black
"


/>



{
errors.email &&

<p
className="
text-sm
text-red-500
"
>

{errors.email.message}

</p>

}




<button

className="
w-full
rounded-xl
bg-black
py-3
text-white
hover:bg-gray-800
"

>

Send Reset Link

</button>



</form>



</AuthCard>

);

}