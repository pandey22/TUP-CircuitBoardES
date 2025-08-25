import { Code, Settings, Monitor, Shield, Zap, Activity, LayoutGrid } from "lucide-react";

const TechStackSection = () => {
const techStacks = [
  {
    icon: LayoutGrid, // Suggested: layout or design icon
    title: "PCB Design Tools",
    technologies: [
      "Altium Designer",
      "Mentor Xpedition",
      "Cadence Allegro"
    ]
  },
  {
    icon: Activity, // Suggested: activity or wave icon for simulation
    title: "Simulation",
    technologies: [
      "HyperLynx",
      "Ansys SIwave",
      "CST for EMI/EMC analysis"
    ]
  },
  {
    icon: Code, // Suggested: coding icon
    title: "Scripting & Automation",
    technologies: [
      "Python",
      "TCL for design automation"
    ]
  },
  {
    icon: Shield, // Suggested: shield or compliance icon
    title: "Standards",
    technologies: [
      "IPC-2221",
      "MIL-STD-461",
      "DO-254"
    ]
  }
];




  return (
    <section id="tech-stack" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Technology Stack & <span className="gradient-text">Tools</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techStacks.map((stack, index) => {
              const IconComponent = stack.icon;
              return (
                <div 
                  key={index}
                  className="aerospace-card p-6 hover-lift slide-up text-center h-full"
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  {/* Header */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold text-primary mb-2">{stack.title}</h3>
                  </div>

                  {/* Technologies List */}
                  <div className="space-y-3 text-sm">
                    {stack.technologies.map((tech, techIndex) => (
                      <div 
                        key={techIndex}
                        className="text-muted-foreground leading-relaxed"
                      >
                        {tech}
                      </div>
                    ))}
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

export default TechStackSection;