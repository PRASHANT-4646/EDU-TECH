import React from "react";

interface Plan {
  title: string;
  price: string;
  period: string;
  button: string;
  features: string[];
  style: string;
  buttonStyle: string;
  highlight?: string;
}

const plans: Plan[] = [
  {
    title: "Free",
    price: "$0",
    period: "/monthly",
    button: "Get started for free",
    features: [
      "Up to 5 project members",
      "Unlimited tasks and projects",
      "2GB storage",
      "Integrations",
      "Basic support",
    ],
    style: "bg-white text-black",
    buttonStyle: "bg-black text-white",
  },
  {
    title: "Pro",
    price: "$9",
    period: "/monthly",
    button: "Sign up now",
    features: [
      "Up to 50 project members",
      "Unlimited tasks and projects",
      "50GB storage",
      "Integrations",
      "Priority support",
      "Advanced support",
      "Export support",
    ],
    highlight: "Most Popular",
    style: "bg-black text-white",
    buttonStyle: "bg-white text-black",
  },
  {
    title: "Business",
    price: "$19",
    period: "/monthly",
    button: "Sign up now",
    features: [
      "Up to 5 project members",
      "Unlimited tasks and projects",
      "200GB storage",
      "Integrations",
      "Dedicated account manager",
      "Custom fields",
      "Advanced analytics",
      "Export capabilities",
      "API access",
      "Advanced security features",
    ],
    style: "bg-white text-black",
    buttonStyle: "bg-black text-white",
  },
];

const PlanCard = ({ plan }: { plan: Plan }) => (
  <div
    className={`flex flex-col justify-between p-8 rounded-2xl shadow-md ${plan.style}`}
  >
    {/* Title + Highlight */}
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-lg font-semibold">{plan.title}</h3>

     
                                {plan.highlight && <span className="border-2 border-gray-600 rounded-[10px] px-2 py-1 bg-gradient-to-r from-[#DD7DFF] via-[#E1CD86] via-[#8BCB92] via-[#71C2EF] to-[#3BFFFF] bg-clip-text text-transparent font-medium">{plan.highlight}</span>}
      
    </div>

    {/* Price */}
    <div className="flex items-end mb-6">
      <span className="text-4xl font-bold">{plan.price}</span>
      <span className="ml-1 text-sm">{plan.period}</span>
    </div>

    {/* Button */}
    <a
      href="#"
      className={`block w-full py-2 mb-6 text-center font-medium rounded-md ${plan.buttonStyle}`}
    >
      {plan.button}
    </a>

    {/* Features */}
    <ul className="space-y-3 text-sm">
      {plan.features.map((f, i) => (
        <li key={i} className="flex items-center gap-2">
          <span className={plan.style.includes("black") ? "text-white" : "text-black"}>
            ✓
          </span>
          <span>{f}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Pricing = () => (
  <section className="bg-[#f9fafe] py-24 px-4">
    <div className="mb-16 text-center">
      <span className="inline-block px-3 py-1 mb-3 text-sm text-gray-800 bg-white border border-gray-300 rounded-full">
        Boost your productivity
      </span>
   <h2 className="mb-4 text-4xl font-bold">
  A more effective way <br />
  <span style={{ color: "#001354" }}>to track progress</span>
</h2>
<p
  className="max-w-xl mx-auto text-lg"
  style={{ color: "#010D3E", lineHeight: "1.6" }}
>
  Effortlessly turn your ideas into a fully functional, <br />
  responsive, no-code SaaS website in just minutes with <br />
  the set of free components for Framer.
</p>

    </div>

    <div className="grid max-w-6xl grid-cols-1 gap-8 mx-auto md:grid-cols-3 items-end">
      {plans.map((p, i) => (
        <PlanCard key={i} plan={p} />
      ))}
    </div>
  </section>
);

export default Pricing;
