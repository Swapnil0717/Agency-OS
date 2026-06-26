import * as React from "react";


export interface TextareaProps
extends React.TextareaHTMLAttributes<HTMLTextAreaElement>{}



const Textarea = React.forwardRef<
HTMLTextAreaElement,
TextareaProps
>(({className,...props},ref)=>{


return (

<textarea

ref={ref}

className={`
flex
min-h-[120px]
w-full
rounded-xl
border
bg-white
px-4
py-3
text-sm
outline-none
focus:ring-2
focus:ring-black

${className || ""}

`}

{...props}

/>

)

})


Textarea.displayName="Textarea";


export {Textarea};