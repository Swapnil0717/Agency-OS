interface Props {
    status:
      | "Planning"
      | "In Progress"
      | "Completed"
      | "On Hold";
  }
  
  
  const styles = {
  
    Planning:
      "bg-blue-100 text-blue-700",
  
    "In Progress":
      "bg-yellow-100 text-yellow-700",
  
    Completed:
      "bg-green-100 text-green-700",
  
    "On Hold":
      "bg-red-100 text-red-700",
  
  };
  
  
  
  export default function StatusBadge({
    status
  }:Props){
  
  
  return (
  
  <span
  
  className={`
  px-3
  py-1
  rounded-full
  text-xs
  font-medium
  ${styles[status]}
  `}
  
  >
  
  {status}
  
  </span>
  
  )
  
  }