const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '29',
      description: 'Perfect for individuals and small teams getting started',
      features: [
        'Up to 5 team members',
        '10 GB storage',
        'Basic analytics',
        'Email support',
        'Core integrations',
        'Mobile app access',
      ],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Professional',
      price: '79',
      description: 'Best for growing teams that need advanced features',
      features: [
        'Up to 25 team members',
        '100 GB storage',
        'Advanced analytics & reporting',
        'Priority support',
        'All integrations',
        'Custom workflows',
        'API access',
        'Advanced security',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations with specific requirements',
      features: [
        'Unlimited team members',
        'Unlimited storage',
        'Enterprise analytics',
        'Dedicated account manager',
        'Custom integrations',
        'Advanced automation',
        'SSO & SAML',
        'SLA guarantee',
        'On-premise option',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your needs. All plans include a 14-day free trial.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? 'bg-primary-600 text-white shadow-2xl scale-105 md:scale-110 z-10'
                    : 'bg-white text-gray-900 border-2 border-gray-200 shadow-lg'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-0 right-0 mx-auto w-fit">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p
                    className={`text-sm mb-6 ${
                      plan.popular ? 'text-primary-100' : 'text-gray-600'
                    }`}
                  >
                    {plan.description}
                  </p>
                  <div className="mb-6">
                    {plan.price === 'Custom' ? (
                      <div className="text-4xl font-bold">Custom</div>
                    ) : (
                      <>
                        <span className="text-5xl font-bold">${plan.price}</span>
                        <span
                          className={`text-lg ${
                            plan.popular ? 'text-primary-100' : 'text-gray-600'
                          }`}
                        >
                          /month
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <svg
                        className={`w-6 h-6 mr-3 flex-shrink-0 ${
                          plan.popular ? 'text-white' : 'text-green-500'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span
                        className={
                          plan.popular ? 'text-primary-50' : 'text-gray-700'
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 ${
                    plan.popular
                      ? 'bg-white text-primary-600 hover:bg-gray-50 shadow-lg'
                      : 'bg-primary-600 text-white hover:bg-primary-700'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center text-gray-600">
            <p className="text-lg">
              All plans include a 14-day free trial. No credit card required.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
