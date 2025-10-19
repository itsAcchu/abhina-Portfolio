import { Code, Database, FileSpreadsheet, Cpu, Brain, Terminal } from "lucide-react";

const skills = [
  { name: "HTML & CSS", icon: Code, level: 85, color: "from-orange-400 to-pink-500" },
  { name: "Python", icon: Terminal, level: 80, color: "from-blue-400 to-cyan-500" },
  { name: "LabVIEW", icon: Cpu, level: 75, color: "from-purple-400 to-indigo-500" },
  { name: "MATLAB", icon: Brain, level: 70, color: "from-red-400 to-orange-500" },
  { name: "MySQL", icon: Database, level: 75, color: "from-green-400 to-emerald-500" },
  { name: "Excel", icon: FileSpreadsheet, level: 80, color: "from-teal-400 to-cyan-500" },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 gradient-hero mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            A diverse toolkit combining programming, data analysis, and engineering software
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <div 
              key={skill.name}
              className="gradient-card rounded-2xl p-6 shadow-card hover:shadow-hover transition-smooth group cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center transform group-hover:scale-110 transition-smooth`}>
                  <skill.icon className="h-7 w-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{skill.name}</h3>
                  <p className="text-sm text-muted-foreground">{skill.level}% Proficiency</p>
                </div>
              </div>
              
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="gradient-card rounded-2xl p-8 shadow-card inline-block">
            <h3 className="text-xl font-bold mb-3">Core Competencies</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {["Fast Learner", "Problem-Solving", "Communication", "Team Player", "Analytical Thinking"].map((competency) => (
                <span 
                  key={competency}
                  className="px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default"
                >
                  {competency}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
