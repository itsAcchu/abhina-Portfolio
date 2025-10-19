import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import projectPlc from "@/assets/project-plc.jpg";
import projectRobot from "@/assets/project-robot.jpg";
import projectAccident from "@/assets/project-accident.jpg";

const projects = [
  {
    title: "Stepper Motor Control using PLC & HMI",
    description: "Developed a comprehensive system to control the direction and speed of a stepper motor with real-time monitoring. The HMI interface allows users to set specific motor positions for precise motion control.",
    image: projectPlc,
    duration: "Jan 2024 - Mar 2024",
    technologies: ["PLC", "HMI", "Stepper Motor", "Industrial Automation"],
    highlights: [
      "Real-time motor parameter monitoring",
      "Bidirectional speed control",
      "Precise position setting capability"
    ]
  },
  {
    title: "Obstacle Avoidance Robot",
    description: "Designed and built an autonomous robot capable of detecting and avoiding obstacles using ultrasonic sensors. Programmed the ATmega328 microcontroller to process sensor input and control motor movement intelligently.",
    image: projectRobot,
    duration: "Jan 2024 - Mar 2024",
    technologies: ["Arduino UNO", "HC-SR04", "L293D", "ATmega328"],
    highlights: [
      "Autonomous navigation system",
      "Real-time obstacle detection",
      "Intelligent path planning"
    ]
  },
  {
    title: "Vehicle Accident Detection & Alert System",
    description: "Implemented an IoT-based safety system that automatically detects vehicle accidents and sends instant location alerts to emergency contacts, reducing response time and potentially saving lives.",
    image: projectAccident,
    duration: "Jan 2025 - Mar 2025",
    technologies: ["Arduino UNO", "GPS NEO-6M", "GSM SIM800L", "Accelerometer"],
    highlights: [
      "Automatic collision detection",
      "GPS-based location tracking",
      "SMS alert system for emergencies"
    ]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 gradient-hero mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-world solutions combining electronics, IoT, and intelligent systems
          </p>
        </div>
        
        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className={`overflow-hidden shadow-card hover:shadow-hover transition-smooth ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } flex flex-col lg:flex`}
            >
              <div className="lg:w-1/2">
                <img 
                  src={project.image} 
                  alt={`${project.title} - Engineering Project`}
                  className="w-full h-64 lg:h-full object-cover"
                />
              </div>
              
              <div className="lg:w-1/2 p-8 flex flex-col justify-center">
                <div className="text-sm text-secondary font-medium mb-2">{project.duration}</div>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-foreground/70 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">Key Highlights</h4>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="text-primary mt-1">▸</span>
                        <span className="text-foreground/80">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
