import FileTable from "@/components/files/FileTable";

import UploadBox from "@/components/files/UploadBox";


export default function FilesPage(){


return (

<div

className="
space-y-8
"

>


<div>


<h1

className="
text-3xl
font-bold
"

>

Files

</h1>


<p

className="
mt-2
text-gray-500
"

>

Manage project documents and assets.

</p>


</div>



<UploadBox/>



<FileTable/>


</div>

)

}