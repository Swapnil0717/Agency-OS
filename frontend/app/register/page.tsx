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

import PasswordInput from "@/components/auth/PasswordInput";

import SocialLogin from "@/components/auth/SocialLogin";



const schema = z.object({

agencyName:
z.string()
.min(2,"Agency name required"),


name:
z.string()
.min(2,"Name required"),


email:
z.string()
.email("Invalid email"),


password:
z.string()
.min(6,"Minimum 6 characters"),


confirmPassword:
z.string()

})
.refine(
(data)=>
data.password === data.confirmPassword,

{

message:"Passwords do not match",

path:["confirmPassword"]

}

);



type FormData =
z.infer<typeof schema>;



export default function Register(){


const {

register,

handleSubmit,

watch,

setValue,

formState:{
errors
}

}=useForm<FormData>({

resolver:zodResolver(schema)

});



function submit(data:FormData){

console.log(
"Register Data:",
data
);

}



return (


<AuthCard

title="Create your workspace"

description="Start managing your agency with Agency OS"

footerText="Already have an account?"

footerLink="Login"

footerHref="/login"

>



<form

onSubmit={
handleSubmit(submit)
}

className="
space-y-4
"

>



<input

{...register("agencyName")}

placeholder="Agency name"

className="
w-full
rounded-xl
border
px-4
py-3
"

/>


{
errors.agencyName &&
<p className="text-sm text-red-500">
{errors.agencyName.message}
</p>
}



<input

{...register("name")}

placeholder="Full name"

className="
w-full
rounded-xl
border
px-4
py-3
"

/>



{
errors.name &&
<p className="text-sm text-red-500">
{errors.name.message}
</p>
}



<input

{...register("email")}

placeholder="Email"

className="
w-full
rounded-xl
border
px-4
py-3
"

/>


{
errors.email &&
<p className="text-sm text-red-500">
{errors.email.message}
</p>
}




<PasswordInput


value={
watch("password") || ""
}


onChange={(value)=>


setValue(
"password",
value
)


}


placeholder="Password"

/>




<PasswordInput


value={
watch("confirmPassword") || ""
}


onChange={(value)=>


setValue(
"confirmPassword",
value
)


}


placeholder="Confirm password"

/>




{
errors.confirmPassword &&

<p className="text-sm text-red-500">

{errors.confirmPassword.message}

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
transition
"

>

Create Account

</button>




<SocialLogin/>


</form>



</AuthCard>


);

}