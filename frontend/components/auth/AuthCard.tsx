import Link from "next/link";


interface Props {

children: React.ReactNode;

title:string;

description:string;

footerText:string;

footerLink:string;

footerHref:string;

}


export default function AuthCard({
children,
title,
description,
footerText,
footerLink,
footerHref

}:Props){


return (

<div
className="
min-h-screen
flex
items-center
justify-center
bg-gray-50
px-6
"
>


<div
className="
w-full
max-w-md
rounded-2xl
border
bg-white
p-8
shadow-sm
"
>


<div
className="
text-center
"
>

<div
className="
mx-auto
flex
h-12
w-12
items-center
justify-center
rounded-xl
bg-black
text-white
font-bold
"
>

A

</div>


<h1
className="
mt-6
text-3xl
font-bold
"
>

{title}

</h1>


<p
className="
mt-2
text-gray-500
"
>

{description}

</p>


</div>



<div className="mt-8">

{children}

</div>



<p
className="
mt-8
text-center
text-sm
text-gray-500
"
>

{footerText}{" "}

<Link
href={footerHref}
className="
font-medium
text-black
"
>

{footerLink}

</Link>


</p>



</div>


</div>

);

}