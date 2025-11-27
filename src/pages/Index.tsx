import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Award, Users, Leaf, ArrowRight, Star, Shield, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

const Index = () => {
  const benefits = [
    {
      icon: Shield,
      title: "Credible Certification",
      description: "Recognized industry-standard certification that builds trust with customers and partners."
    },
    {
      icon: Globe,
      title: "Global Recognition",
      description: "Join a worldwide network of environmentally responsible organizations."
    },
    {
      icon: Star,
      title: "Competitive Advantage",
      description: "Stand out from competitors with verified sustainability credentials."
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Apply Online",
      description: "Fill out our comprehensive application form with your organization details and environmental initiatives."
    },
    {
      step: "02", 
      title: "Assessment Review",
      description: "Our expert team reviews your application and supporting documentation within 5-7 business days."
    },
    {
      step: "03",
      title: "Get Certified",
      description: "Receive your certification badge and join thousands of organizations on our public wall."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      organization: "GreenTech Solutions",
      tier: "Gold",
      quote: "The Green Positive Certification has significantly enhanced our brand credibility. Our customers now trust us more knowing we're officially recognized for our environmental efforts.",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=64&h=64&fit=crop&crop=face"
    },
    {
      name: "Michael Chen",
      organization: "EcoManufacturing Corp",
      tier: "Platinum", 
      quote: "Achieving Platinum certification was a game-changer for our business. We've seen increased partnerships and customer loyalty since joining the Green Positive community.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&crop=face"
    },
    {
      name: "Emily Rodriguez",
      organization: "Sustainable Logistics",
      tier: "Silver",
      quote: "The certification process helped us identify areas for improvement in our sustainability practices. It's been an invaluable journey toward environmental excellence.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=64&h=64&fit=crop&crop=face"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-card via-card/80 to-background relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5"></div>
        <div className="absolute top-20 left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-60 h-60 bg-primary-glow/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Leaf className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary font-inter">Leading Environmental Certification</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold text-foreground mb-8 font-agenor leading-tight">
              About Green Positive 
              <span className="text-gradient-primary block">Certification</span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground font-inter leading-relaxed mb-8">
              We're the leading environmental certification body, helping organizations worldwide 
              demonstrate their commitment to sustainability. Our three-tier system recognizes 
              businesses at different stages of their environmental journey.
            </p>
            
            {/* Additional CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              
              
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="group card-hover shadow-eco hover:shadow-eco-glow text-center bg-gradient-to-br from-card to-card/80 border-2 border-transparent hover:border-primary/20 transition-all duration-500 hover:-translate-y-2">
                <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-500"></div>
                <CardHeader className="relative">
                  <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-eco">
                    <benefit.icon className="w-10 h-10 text-primary-foreground" />
                    <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardTitle className="text-2xl font-agenor group-hover:text-primary transition-colors duration-300">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground font-inter text-lg leading-relaxed group-hover:text-foreground transition-colors duration-300">
                    {benefit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certification Tiers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-foreground mb-6 font-agenor">
              Certification Tiers
            </h2>
            <p className="text-xl text-muted-foreground font-inter">
              Choose the certification level that matches your organization's environmental maturity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Silver Tier */}
            <Card className="card-hover shadow-eco">
              <CardHeader className="text-center pb-2">
                <div className="w-16 h-16 tier-silver rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-foreground" />
                </div>
                <CardTitle className="text-2xl font-agenor font-semibold">Silver</CardTitle>
                <CardDescription className="font-inter">Basic Environmental Compliance</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Environmental policy documentation
                  </li>
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Basic waste reduction measures
                  </li>
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Energy consumption monitoring
                  </li>
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Compliance with local regulations
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Gold Tier */}
            <Card className="card-hover shadow-eco border-2 border-primary/20">
              <CardHeader className="text-center pb-2">
                <div className="w-16 h-16 tier-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-foreground" />
                </div>
                <CardTitle className="text-2xl font-agenor font-semibold">Gold</CardTitle>
                <CardDescription className="font-inter">Advanced Sustainability Practices</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Renewable energy integration
                  </li>
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Comprehensive recycling programs
                  </li>
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Carbon footprint reduction plan
                  </li>
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Sustainable supply chain practices
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Platinum Tier */}
            <Card className="card-hover shadow-eco">
              <CardHeader className="text-center pb-2">
                <div className="w-16 h-16 tier-platinum rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-foreground" />
                </div>
                <CardTitle className="text-2xl font-agenor font-semibold">Platinum</CardTitle>
                <CardDescription className="font-inter">Industry-Leading Excellence</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Carbon neutral operations
                  </li>
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Innovative green technologies
                  </li>
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Community environmental impact
                  </li>
                  <li className="flex items-center text-sm font-inter">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    Industry leadership recognition
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-foreground mb-6 font-agenor">
              Steps to Get Certified
            </h2>
            <p className="text-xl text-muted-foreground font-inter">
              Our streamlined certification process makes it easy to get recognized
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-primary-foreground font-agenor">{step.step}</span>
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-4 font-agenor">{step.title}</h3>
                <p className="text-muted-foreground font-inter">{step.description}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-foreground mb-6 font-agenor">
              What Our Members Say
            </h2>
            <p className="text-xl text-muted-foreground font-inter">
              Hear from organizations that have transformed their environmental impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="card-hover shadow-eco">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full mr-4 object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-foreground font-agenor">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground font-inter">{testimonial.organization}</p>
                    </div>
                    <div className="ml-auto">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium font-agenor ${
                        testimonial.tier === 'Platinum' ? 'tier-platinum text-foreground' :
                        testimonial.tier === 'Gold' ? 'tier-gold text-foreground' :
                        'tier-silver text-foreground'
                      }`}>
                        {testimonial.tier}
                      </span>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic font-inter">"{testimonial.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-extrabold mb-6 font-agenor">
            Ready to Make a Positive Impact?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto font-inter">
            Join thousands of organizations leading the way in environmental sustainability. 
            Start your certification journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <a href="https://greenpositive.zohocreatorportal.in/" target="_blank" rel="noopener noreferrer">
                Apply for Certification
              </a>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
