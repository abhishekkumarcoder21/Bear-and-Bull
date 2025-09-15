import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star } from "lucide-react";

const MembershipSection = () => {
  const plans = [
    {
      name: "Monthly",
      price: "₹2,999",
      period: "/month",
      description: "Perfect for getting started",
      features: [
        "Full gym access",
        "Basic equipment usage",
        "Locker facilities",
        "Fitness assessment",
        "Access to group classes"
      ],
      popular: false,
      ctaText: "Get Started"
    },
    {
      name: "Quarterly",
      price: "₹7,999",
      period: "/3 months",
      originalPrice: "₹8,997",
      description: "Great value for commitment",
      features: [
        "Everything in Monthly",
        "1 personal training session",
        "Nutrition consultation",
        "Priority class booking",
        "Guest pass (2/month)",
        "Progress tracking"
      ],
      popular: true,
      ctaText: "Most Popular"
    },
    {
      name: "Yearly",
      price: "₹24,999",
      period: "/year",
      originalPrice: "₹35,988",
      description: "Best value for serious fitness",
      features: [
        "Everything in Quarterly",
        "4 personal training sessions",
        "Custom workout plans",
        "Monthly body composition analysis",
        "Unlimited guest passes",
        "Supplement discounts",
        "Priority trainer access"
      ],
      popular: false,
      ctaText: "Best Value"
    }
  ];

  const handleJoinPlan = (planName: string) => {
    // This would typically integrate with a payment system
    alert(`Join ${planName} plan - Payment integration coming soon!`);
  };

  return (
    <section id="membership" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your <span className="text-primary">Membership</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Flexible membership options designed to fit your lifestyle and fitness goals. 
            Start your transformation journey today with no joining fees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-neon group ${
                plan.popular 
                  ? 'border-primary shadow-neon scale-105' 
                  : 'card-gradient border-border/50 hover:border-primary/30'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-2 text-sm font-semibold">
                  <Star className="w-4 h-4 inline mr-1" />
                  MOST POPULAR
                </div>
              )}
              
              <CardHeader className={`text-center ${plan.popular ? 'pt-12' : 'pt-6'}`}>
                <CardTitle className="text-2xl font-bold text-foreground">
                  {plan.name}
                </CardTitle>
                <div className="mt-4">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl md:text-5xl font-black text-primary">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground ml-1">
                      {plan.period}
                    </span>
                  </div>
                  {plan.originalPrice && (
                    <div className="mt-2">
                      <span className="text-sm text-muted-foreground line-through">
                        {plan.originalPrice}
                      </span>
                      <Badge variant="secondary" className="ml-2 text-xs">
                        Save {Math.round((1 - parseInt(plan.price.replace(/[^\d]/g, '')) / parseInt(plan.originalPrice.replace(/[^\d]/g, ''))) * 100)}%
                      </Badge>
                    </div>
                  )}
                </div>
                <p className="text-muted-foreground mt-4">{plan.description}</p>
              </CardHeader>

              <CardContent className="px-6 pb-8">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={plan.popular ? "hero" : "membership"}
                  size="lg"
                  className="w-full"
                  onClick={() => handleJoinPlan(plan.name)}
                >
                  {plan.ctaText}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-8">
            All Memberships <span className="text-primary">Include</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <div className="font-semibold text-foreground">No Joining Fee</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <div className="font-semibold text-foreground">24/7 Access</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <div className="font-semibold text-foreground">Free Parking</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <div className="font-semibold text-foreground">Clean Facilities</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MembershipSection;