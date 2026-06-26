const plans = [
    {
      name: "Starter",
      price: "$99",
      description:
        "Perfect for freelancers and small agencies.",
      features: [
        "Client management",
        "Project management",
        "Task management",
        "Invoice system",
      ],
    },
  
    {
      name: "Professional",
      price: "$199",
      description:
        "For growing agencies and teams.",
      features: [
        "Everything in Starter",
        "Team management",
        "Client portal",
        "Reports dashboard",
      ],
      popular: true,
    },
  
    {
      name: "Enterprise",
      price: "$499",
      description:
        "For companies needing customization.",
      features: [
        "White label support",
        "Custom development",
        "Priority support",
      ],
    },
  ];
  
  
  export default function Pricing(){
  
  
  return (
  
  <section
  id="pricing"
  className="
  py-24
  bg-gray-50
  "
  >
  
  
  <div
  className="
  mx-auto
  max-w-7xl
  px-6
  "
  >
  
  
  <div
  className="
  text-center
  "
  >
  
  
  <h2
  className="
  text-4xl
  font-bold
  "
  >
  
  Simple pricing for agencies
  
  </h2>
  
  
  <p
  className="
  mt-4
  text-gray-600
  "
  >
  
  Own the code. Customize it. Build your business.
  
  </p>
  
  
  </div>
  
  
  
  <div
  className="
  mt-12
  grid
  md:grid-cols-3
  gap-6
  "
  >
  
  
  {
  plans.map((plan)=>(
  
  
  <div
  key={plan.name}
  className={`
  rounded-2xl
  border
  bg-white
  p-8
  ${plan.popular ? "border-black shadow-xl" : ""}
  `}
  >
  
  
  {
  plan.popular && (
  
  <div
  className="
  text-sm
  font-semibold
  mb-4
  "
  >
  
  Most Popular
  
  </div>
  
  )
  }
  
  
  
  <h3
  className="
  text-xl
  font-semibold
  "
  >
  
  {plan.name}
  
  </h3>
  
  
  
  <div
  className="
  mt-4
  text-4xl
  font-bold
  "
  >
  
  {plan.price}
  
  </div>
  
  
  
  <p
  className="
  mt-3
  text-gray-600
  "
  >
  
  {plan.description}
  
  </p>
  
  
  
  <ul
  className="
  mt-6
  space-y-3
  text-sm
  "
  >
  
  {
  plan.features.map(feature=>(
  
  <li
  key={feature}
  >
  
  ✓ {feature}
  
  </li>
  
  ))
  }
  
  </ul>
  
  
  
  <button
  className="
  mt-8
  w-full
  rounded-xl
  bg-black
  py-3
  text-white
  "
  >
  
  Get Agency OS
  
  </button>
  
  
  
  </div>
  
  
  ))
  }
  
  
  </div>
  
  
  </div>
  
  
  </section>
  
  );
  
  }