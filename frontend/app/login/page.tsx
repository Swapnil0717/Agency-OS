"use client";


import Link from "next/link";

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



const loginSchema = z.object({

  email: z
    .string()
    .email("Please enter a valid email address"),


  password: z
    .string()
    .min(6, "Password must be at least 6 characters")

});



type LoginFormData =
  z.infer<typeof loginSchema>;



export default function LoginPage(){


  const {


    register,

    handleSubmit,

    watch,

    setValue,

    formState:{
      errors,
      isSubmitting
    }


  } = useForm<LoginFormData>({


    resolver:
      zodResolver(loginSchema),


    defaultValues:{


      email:"",

      password:""


    }


  });




  async function onSubmit(
    data: LoginFormData
  ){


    try{


      console.log(
        "Login Data:",
        data
      );


      /*
        Later:

        await authService.login(data)

      */


    }
    catch(error){


      console.error(
        error
      );


    }


  }





  return (


    <AuthCard


      title="Welcome back"


      description="Login to your Agency OS workspace"



      footerText="Don't have an account?"


      footerLink="Create account"


      footerHref="/register"


    >



      <form


        onSubmit={
          handleSubmit(onSubmit)
        }


        className="
        space-y-5
        "


      >



        {/* Email */}


        <div>


          <input


            {...register("email")}


            type="email"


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
              mt-1
              text-sm
              text-red-500
              "
            >

              {
                errors.email.message
              }


            </p>

          }


        </div>






        {/* Password */}


        <div>


          <PasswordInput


            value={
              watch("password") || ""
            }


            onChange={
              (value)=>

                setValue(
                  "password",
                  value
                )

            }


            placeholder="Password"


          />



          {
            errors.password &&


            <p

              className="
              mt-1
              text-sm
              text-red-500
              "

            >

              {
                errors.password.message
              }


            </p>


          }


        </div>






        {/* Forgot password */}



        <div
          className="
          flex
          justify-end
          "
        >


          <Link


            href="/forgot-password"


            className="
            text-sm
            text-gray-500
            hover:text-black
            "

          >

            Forgot password?


          </Link>


        </div>






        {/* Login Button */}



        <button


          type="submit"


          disabled={
            isSubmitting
          }



          className="
          w-full
          rounded-xl
          bg-black
          py-3
          text-white
          hover:bg-gray-800
          disabled:opacity-50
          transition
          "


        >


          {
            isSubmitting
            ?
            "Logging in..."
            :
            "Login"
          }



        </button>






        {/* Divider */}


        <div

          className="
          flex
          items-center
          gap-3
          "

        >


          <div
            className="
            h-px
            flex-1
            bg-gray-200
            "
          />


          <span
            className="
            text-sm
            text-gray-400
            "
          >

            OR

          </span>



          <div
            className="
            h-px
            flex-1
            bg-gray-200
            "
          />



        </div>






        {/* Google Login */}



        <SocialLogin/>





      </form>



    </AuthCard>


  );


}