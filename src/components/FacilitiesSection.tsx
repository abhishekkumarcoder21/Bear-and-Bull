import { Card, CardContent } from "@/components/ui/card";
import weightsArea from "@/assets/weights-area.jpg";
import cardioArea from "@/assets/cardio-area.jpg";

const FacilitiesSection = () => {
  const facilities = [
    {
      title: "Weight Training Zone",
      description: "Complete range of free weights, barbells, and strength machines for all fitness levels.",
      image: weightsArea,
      features: ["Olympic Barbells", "Dumbbells 5-120lbs", "Power Racks", "Cable Machines"]
    },
    {
      title: "Cardio Center",
      description: "State-of-the-art cardio equipment with entertainment systems and heart rate monitoring.",
      image: cardioArea,
      features: ["Treadmills", "Ellipticals", "Stationary Bikes", "Rowing Machines"]
    },
    {
      title: "Functional Training",
      description: "Open space for functional movements, HIIT workouts, and group training sessions.",
      image: weightsArea, // Using same image for demo
      features: ["Battle Ropes", "TRX Systems", "Kettlebells", "Medicine Balls"]
    },
    {
      title: "Recovery Zone",
      description: "Dedicated area for stretching, mobility work, and post-workout recovery.",
      image: cardioArea, // Using same image for demo
      features: ["Stretching Mats", "Foam Rollers", "Massage Tools", "Quiet Environment"]
    }
  ];

  return (
    <section id="facilities" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            World-Class <span className="text-primary">Facilities</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Every piece of equipment and every corner of our gym is designed to provide you with 
            the ultimate fitness experience. Explore our specialized training zones.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {facilities.map((facility, index) => (
            <Card key={index} className="overflow-hidden card-gradient border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-neon group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={facility.image} 
                  alt={facility.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{facility.title}</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {facility.description}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {facility.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">5000+</div>
              <div className="text-muted-foreground">Sq Ft Space</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Equipment</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">4</div>
              <div className="text-muted-foreground">Training Zones</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Access</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacilitiesSection;