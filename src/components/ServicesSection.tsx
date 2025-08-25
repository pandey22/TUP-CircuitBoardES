import { Users, Settings, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What <span className="gradient-text">We Do</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
  {/* Contract Embedded Software Engineers On-Demand */}
{/* What We Do */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Users className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">Contract Circuit Board Engineers On-Demand</h3>
  </div>
  
  <div className="bg-muted p-6 rounded-lg mb-6">
    <p className="text-foreground leading-relaxed">
      Get immediate access to PCB design experts for your high-priority projects.
    </p>
  </div>
  <br />
  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">High-speed board design for avionics and radar systems</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">EMI/EMC-compliant layout for aerospace-grade performance</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Component selection and schematic capture for SWaP optimization</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Rapid turnaround for design modifications and re-spins</span>
    </div>
  </div>
</div>

{/* End-to-End PCB Design & Validation Services */}
<div className="aerospace-card p-8 hover-lift slide-up">
  <div className="flex items-center mb-6">
    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
      <Settings className="w-6 h-6 text-primary" />
    </div>
    <h3 className="text-2xl font-bold">End-to-End PCB Design & Validation Services</h3>
  </div>
  
  <div className="bg-muted p-6 rounded-lg mb-6">
    <p className="text-foreground leading-relaxed">
      Comprehensive solutions from concept through production release.
    </p>
  </div>
  <br />
  <div className="space-y-3">
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Multi-layer PCB design for high-density systems</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Thermal and mechanical stress analysis for space and defense boards</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">SI/PI simulation and validation for mission reliability</span>
    </div>
    <div className="flex items-center">
      <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
      <span className="text-muted-foreground">Manufacturing support including design for test (DFT) and design for manufacturability (DFM)</span>
    </div>
  </div>
</div>
</div>
</div>
</div>

    </section>
  );
};

export default ServicesSection;