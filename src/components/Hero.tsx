import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Award, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBackground}
          alt="Eco-friendly certification background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-primary/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 hero-text-glow fade-in-up">
            Green Positive
            <span className="block text-4xl md:text-6xl font-light mt-2">
              Certification
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto font-inter slide-in-right">
            Join the movement towards sustainable business practices. Get certified and showcase your commitment to environmental excellence.
          </p>
{/* CTA Buttons */}
<div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 fade-in-up">
  <Button
    variant="outline"
    size="lg"
    className="text-lg px-8 py-4 h-auto bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
    asChild
  >
    <a
      href="https://greenpositive.zohocreatorportal.in/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Get Certified
    </a>
  </Button>
  <Button
    variant="outline"
    size="lg"
    className="text-lg px-8 py-4 h-auto bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
    asChild
  >
    <Link to="/pledge-wall">View Pledge Wall</Link>
  </Button>
</div>



          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto fade-in-up">
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 rounded-full bg-primary-foreground/10 backdrop-blur-sm">
                  <Users className="h-8 w-8 text-primary-foreground" />
                </div>
              </div>
              <div className="text-3xl font-bold text-primary-foreground mb-1">2,500+</div>
              <div className="text-primary-foreground/80 font-inter">Certified Organizations</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 rounded-full bg-primary-foreground/10 backdrop-blur-sm">
                  <Award className="h-8 w-8 text-primary-foreground" />
                </div>
              </div>
              <div className="text-3xl font-bold text-primary-foreground mb-1">3 Tiers</div>
              <div className="text-primary-foreground/80 font-inter">Silver, Gold, Platinum</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-3">
                <div className="p-3 rounded-full bg-primary-foreground/10 backdrop-blur-sm">
                  <CheckCircle className="h-8 w-8 text-primary-foreground" />
                </div>
              </div>
              <div className="text-3xl font-bold text-primary-foreground mb-1">95%</div>
              <div className="text-primary-foreground/80 font-inter">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <ArrowRight className="h-6 w-6 text-primary-foreground/60 rotate-90" />
        </div>
      </div>
    </section>
  );
};

export default Hero;