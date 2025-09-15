import { Card, CardContent } from "@/components/ui/card";
import { Target, Users, Award, Clock } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Target,
      title: "Certified Trainers",
      description: "Expert guidance from certified professionals to help you reach your fitness goals safely and effectively."
    },
    {
      icon: Users,
      title: "Strong Community",
      description: "Join a supportive community of fitness enthusiasts who motivate and inspire each other every day."
    },
    {
      icon: Award,
      title: "Modern Equipment",
      description: "State-of-the-art machines and free weights maintained to the highest standards for optimal performance."
    },
    {
      icon: Clock,
      title: "24/7 Access",
      description: "Work out on your schedule with round-the-clock access to our fully equipped facility."
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="text-primary">PowerFit?</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At PowerFit Gym, we're more than just a fitness center. We're a community dedicated to 
            helping you achieve your health and fitness goals through expert guidance, top-tier 
            equipment, and unwavering support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="card-gradient border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-neon group">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <IconComponent className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-8">
            Our <span className="text-primary">Mission</span>
          </h3>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            We believe fitness is not just about physical transformation—it's about building confidence, 
            discipline, and mental strength that carries over into every aspect of your life. Our mission 
            is to provide you with the tools, knowledge, and support you need to become the best version of yourself.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;