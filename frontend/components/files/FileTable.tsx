import FileCard from "./FileCard";


const files=[


{
id:"1",
name:"homepage-design.fig",
type:"Design File",
size:"25 MB",
owner:"Sarah"
},


{
id:"2",
name:"project-report.pdf",
type:"PDF",
size:"5 MB",
owner:"John"
},


{
id:"3",
name:"source-code.zip",
type:"Archive",
size:"120 MB",
owner:"Developer"
}


];



export default function FileTable(){


return (

<div

className="
grid
md:grid-cols-2
xl:grid-cols-3
gap-6
"

>


{

files.map(file=>(


<FileCard

key={file.id}

{...file}

/>


))


}



</div>

)

}