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



const schema=z.object({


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

message:
"Passwords do not match",

path:[
"confirmPassword"
]

}

);



type FormData =
z.infer<typeof schema>;



export default function ResetPassword(){



const {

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
"New password:",
data
)

}




return (

<AuthCard


title="Reset password"

description="Create a new secure password"


footerText=""

footerLink=""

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



<PasswordInput


value={
watch("password") || ""
}


onChange={(v)=>

setValue(
"password",
v
)

}


placeholder="New password"


/>





<PasswordInput


value={
watch("confirmPassword") || ""
}


onChange={(v)=>

setValue(
"confirmPassword",
v
)

}


placeholder="Confirm password"


/>




{
errors.confirmPassword &&

<p
className="
text-sm
text-red-500
"
>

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
"

>

Update Password

</button>



</form>



</AuthCard>

);

}