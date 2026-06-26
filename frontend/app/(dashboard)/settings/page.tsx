import SettingsCard 
from "@/components/settings/SettingsCard";


export default function Settings(){


return (

<div

className="
space-y-8
"

>


<h1 className="text-3xl font-bold">

Settings

</h1>




<SettingsCard

title="Agency Settings"

description="Manage agency workspace details."

/>



<SettingsCard

title="Security"

description="Manage password and account security."

/>



</div>


)

}