import { Code2, Lightbulb, Users } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 gradient-hero mx-auto rounded-full"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <p className="text-lg leading-relaxed text-foreground/80">
              I'm a passionate B.Tech student in <span className="font-semibold text-primary">Electronics and Communication Engineering</span> at Vemana Institute of Technology, with a deep fascination for software development and innovation.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/80">
              My journey in technology is driven by <span className="font-semibold text-primary">curiosity and a love for problem-solving</span>. From building IoT-based safety systems to programming intelligent robots, I thrive on turning ideas into real-world solutions that make a difference.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/80">
              What excites me most is the intersection of <span className="font-semibold text-primary">electronics and software</span> — where hardware meets code to create intelligent systems. I'm constantly learning, experimenting, and pushing myself to build projects that combine creativity with technical excellence.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/80">
              I believe in the power of <span className="font-semibold text-primary">teamwork and continuous learning</span>, and I'm eager to collaborate on impactful projects that challenge me to grow as an engineer.
            </p>
          </div>
          
          <div className="grid gap-6">
            <div className="gradient-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-smooth">
              <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center mb-4">
                <Code2 className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Technical Excellence</h3>
              <p className="text-foreground/70">
                Proficient in programming languages like Python, HTML, CSS, and tools like LabVIEW, MATLAB, and MySQL
              </p>
            </div>
            
            <div className="gradient-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-smooth">
              <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center mb-4">
                <Lightbulb className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Innovation Mindset</h3>
              <p className="text-foreground/70">
                Always exploring new technologies and creative approaches to solve complex engineering challenges
              </p>
            </div>
            
            <div className="gradient-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-smooth">
              <div className="w-12 h-12 rounded-full gradient-hero flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Team Collaboration</h3>
              <p className="text-foreground/70">
                Strong communication skills and a team player who values diverse perspectives and collaborative success
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
