import { useState } from "react";
import { Building, Rocket, Shield, Plane, Radar, Zap, Satellite } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const ProjectsSection = () => {
const projects = [
  {
    icon: Radar, // Suggestion: use a radar or signal icon
    client: "Lockheed Martin",
    project: "PCB Design for Advanced Radar System Interface",
    description: "Delivered high-speed interface board meeting strict EMI/EMC and thermal requirements.",
    fullDetails: {
      problem: "Lockheed Martin needed a high-speed interface board for next-gen radar systems that could handle heavy signal loads while ensuring EMI/EMC compliance and rugged thermal performance.",
      solution: "Designed a multi-layer PCB with controlled impedance routing and advanced shielding for EMI reduction. Conducted SI/PI simulations and integrated power delivery optimization.",
      impact: "Achieved stable radar system performance with zero compliance issues during defense certifications.",
      tools: "Mentor Xpedition, HyperLynx, MIL-STD-461 compliance, Python-based simulation automation"
    }
  },
  {
    icon: Zap, // Suggestion: use a power or circuit icon
    client: "Raytheon",
    project: "Rugged Power Distribution PCB for Avionics Systems",
    description: "Engineered PCB for avionics with superior reliability under extreme vibration and temperature.",
    fullDetails: {
      problem: "Raytheon required a power distribution board designed for harsh avionics environments with tight SWaP constraints.",
      solution: "Implemented a 10-layer PCB with optimized copper pours for thermal management and redundant traces for fault tolerance. Used thermal analysis to ensure operational safety at high altitudes.",
      impact: "Delivered a robust power delivery platform that improved system reliability during extended flight operations.",
      tools: "Altium Designer, Ansys thermal simulation, IPC-2221, MIL-STD testing protocols"
    }
  },
  {
    icon: Satellite, // Suggestion: satellite or connection icon
    client: "GE Aerospace",
    project: "High-Density Backplane for Satellite Communication Systems",
    description: "Designed backplane for satellite payload supporting high-speed data transfer and redundancy.",
    fullDetails: {
      problem: "GE Aerospace needed a high-speed, fault-tolerant backplane for satellite communication systems with strict weight and power limitations.",
      solution: "Developed a 24-layer rigid-flex backplane with differential pair routing for signal integrity and redundant paths for fault tolerance. Conducted EMI simulations to validate compliance before manufacturing.",
      impact: "Enabled uninterrupted satellite data communication, ensuring mission-critical payload reliability.",
      tools: "Cadence Allegro, CST Studio Suite for EMI analysis, DO-254 compliance frameworks"
    }
  },
  {
    icon: Rocket, // Suggestion: rocket icon for NASA project
    client: "NASA",
    project: "Flight Control PCB for Space Vehicle Guidance Systems",
    description: "Delivered compact, high-reliability PCB for spacecraft control under strict SWaP and fault-tolerance requirements.",
    fullDetails: {
      problem: "NASA required a fault-tolerant flight control PCB capable of operating under extreme space conditions while meeting low-power and high-reliability standards.",
      solution: "Designed compact HDI PCB using rigid-flex architecture with redundant signal paths and radiation-tolerant components. Implemented thermal stress analysis for deep-space environment validation.",
      impact: "Enhanced spacecraft control reliability and extended mission duration with zero hardware failures in orbit.",
      tools: "Mentor Xpedition, HyperLynx SI/PI analysis, ECSS standards, advanced thermal modeling with Ansys"
    }
  }
];



  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Case Studies & <span className="gradient-text">Outcomes Delivered</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const IconComponent = project.icon;
              return (
                <div key={index} className="aerospace-card p-8 hover-lift slide-up">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-primary mb-2">{project.client}</h3>
                      <h4 className="text-lg font-semibold mb-3">{project.project}</h4>
                      <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                      
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            Read Full Case Study
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="text-2xl font-bold gradient-text">
                              {project.client} - {project.project}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="space-y-6 mt-6">
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Problem</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.problem}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Solution</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.solution}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Impact</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.impact}</p>
                            </div>
                            <div>
                              <h4 className="text-lg font-semibold text-primary mb-2">Tools & Technologies</h4>
                              <p className="text-muted-foreground leading-relaxed">{project.fullDetails.tools}</p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;