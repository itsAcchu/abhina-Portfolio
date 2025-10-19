import { GraduationCap, Calendar } from "lucide-react";

const education = [
  {
    degree: "B.E in Electronics and Communication Engineering",
    institution: "Vemana Institute of Technology",
    duration: "December 2022 - June 2026",
    grade: "CGPA: 7.0",
    status: "ongoing"
  },
  {
    degree: "Diploma in Electronics and Communication Engineering",
    institution: "BGS Polytechnic College",
    duration: "June 2020 - March 2022",
    grade: "89%",
    status: "completed"
  },
  {
    degree: "10th Standard, ICSE",
    institution: "GHS Achaganapalli High School",
    duration: "June 2018 - March 2020",
    grade: "72%",
    status: "completed"
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Educational <span className="text-gradient">Journey</span>
          </h2>
          <div className="w-24 h-1 gradient-hero mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Building a strong foundation in electronics and communication engineering
          </p>
        </div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary"></div>
          
          <div className="space-y-12">
            {education.map((edu, index) => (
              <div 
                key={edu.institution}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background transform -translate-x-1/2 z-10"></div>
                
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'} pl-20 md:pl-0`}>
                  <div className="gradient-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-smooth">
                    {edu.status === 'ongoing' && (
                      <span className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-bold mb-4">
                        Current
                      </span>
                    )}
                    
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center flex-shrink-0">
                        <GraduationCap className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                        <p className="text-muted-foreground font-medium">{edu.institution}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <Calendar className="h-4 w-4" />
                      <span>{edu.duration}</span>
                    </div>
                    
                    <div className="inline-block px-4 py-2 rounded-lg bg-primary/10 text-primary font-semibold">
                      {edu.grade}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
