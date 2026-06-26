import Link from "next/link";

import FileHeader 
from "@/components/files/FileHeader";


export default function FileDetails(){


return (

<div

className="
space-y-8
"

>


<Link

href="/files"

className="
text-gray-500
"

>

← Back to Files

</Link>



<FileHeader/>




<div

className="
rounded-2xl
border
bg-white
p-8
"

>


<h2 className="font-semibold">

File Information

</h2>



<div

className="
mt-4
text-gray-600
space-y-2
"

>


<p>

Type: Design File

</p>


<p>

Size: 25 MB

</p>


<p>

Uploaded by: Sarah

</p>



</div>


</div>



</div>

)

}