import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import trainerMale from "@/assets/trainer-male.jpg";
import trainerFemale from "@/assets/trainer-female.jpg";

const TrainersSection = () => {
  const trainers = [
    {
      name: "Mike Johnson",
      title: "Head Strength Coach",
      image: trainerMale,
      specializations: ["Strength Training", "Powerlifting", "Sports Performance"],
      experience: "8+ Years",
      certifications: ["NASM-CPT", "CSCS"],
      bio: "Former competitive powerlifter with expertise in strength development and athletic performance enhancement."
    },
    {
      name: "Sarah Williams",
      title: "Fitness & Nutrition Specialist",
      image: trainerFemale,
      specializations: ["Weight Loss", "Nutrition", "Functional Training"],
      experience: "6+ Years",
      certifications: ["ACE-CPT", "Precision Nutrition"],
      bio: "Passionate about helping clients achieve sustainable lifestyle changes through proper nutrition and exercise."
    },
    {
      name: "Alex Rodriguez",
      title: "HIIT & Cardio Specialist",
      image: trainerMale,
      specializations: ["HIIT", "Cardio", "Group Fitness"],
      experience: "5+ Years",
      certifications: ["ACSM-CPT", "TRX Certified"],
      bio: "High-energy trainer specializing in metabolic conditioning and cardiovascular fitness improvement."
    }
  ];

  return (
    <section id="trainers" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Meet Our <span className="text-primary">Expert Trainers</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our certified trainers are passionate about fitness and dedicated to helping you 
            achieve your goals with personalized guidance and proven expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => (
            <Card key={index} className="overflow-hidden card-gradient border-border/50 hover:border-primary/30 transition-all duration-300 hover:shadow-neon group">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={trainer.image} 
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-1">{trainer.name}</h3>
                  <p className="text-primary font-semibold">{trainer.title}</p>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-muted-foreground">Experience</span>
                    <span className="text-sm font-semibold text-primary">{trainer.experience}</span>
                  </div>
                  <div className="mb-3">
                    <span className="text-sm font-medium text-muted-foreground mb-2 block">Specializations</span>
                    <div className="flex flex-wrap gap-1">
                      {trainer.specializations.map((spec, specIndex) => (
                        <Badge key={specIndex} variant="secondary" className="text-xs">
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="mb-3">
                    <span className="text-sm font-medium text-muted-foreground mb-2 block">Certifications</span>
                    <div className="flex flex-wrap gap-1">
                      {trainer.certifications.map((cert, certIndex) => (
                        <Badge key={certIndex} variant="outline" className="text-xs border-primary/30">
                          {cert}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {trainer.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground mb-8">
            Want to work with one of our trainers? Personal training sessions available upon request.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">1-on-1 Training</div>
              <div className="text-muted-foreground">Personalized workout plans</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">Group Sessions</div>
              <div className="text-muted-foreground">Small group training available</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary mb-2">Nutrition Guidance</div>
              <div className="text-muted-foreground">Meal planning & diet advice</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrainersSection;