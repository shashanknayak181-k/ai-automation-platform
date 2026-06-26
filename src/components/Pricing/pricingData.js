const pricingPlans = [
  {
    id: 1,
    name: "Starter",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "Perfect for individuals getting started with AI automation.",
    popular: false,
    features: [
      "2 AI Agents",
      "10 Workflow Automations",
      "500 AI Requests / month",
      "Community Support",
      "Basic Analytics",
    ],
    button: "Start Free",
  },

  {
    id: 2,
    name: "Pro",
    monthlyPrice: 29,
    yearlyPrice: 290,
    description: "Best for startups and growing businesses.",
    popular: true,
    features: [
      "Unlimited AI Agents",
      "Unlimited Workflows",
      "50,000 AI Requests",
      "Priority Support",
      "Advanced Analytics",
      "API Access",
      "Team Collaboration",
    ],
    button: "Get Started",
  },

  {
    id: 3,
    name: "Enterprise",
    monthlyPrice: 99,
    yearlyPrice: 990,
    description: "For organizations requiring enterprise-grade automation.",
    popular: false,
    features: [
      "Unlimited Everything",
      "Dedicated AI Infrastructure",
      "Custom Integrations",
      "24/7 Premium Support",
      "SSO & Security",
      "Dedicated Success Manager",
      "Unlimited Team Members",
    ],
    button: "Contact Sales",
  },
];

export default pricingPlans;