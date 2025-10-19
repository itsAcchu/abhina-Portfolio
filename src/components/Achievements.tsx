import { Award, Mic, Cpu, Lightbulb } from "lucide-react";

const achievements = [
  {
    icon: Mic,
    title: "TED Talks Participation",
    organization: "IEEE, Vemana IT",
    description: "Attended inspiring TED Talks sessions gaining valuable insights into innovation, technology leadership, and creative problem-solving approaches.",
    color: "from-red-400 to-orange-500"
  },
  {
    icon: Cpu,
    title: "Certified Robotics Workshop",
    organization: "Vemana Institute of Technology",
    description: "Gained hands-on practical exposure to emerging robotics technologies, learning about autonomous systems and intelligent automation.",
    color: "from-blue-400 to-cyan-500"
  },
  {
    icon: Lightbulb,
    title: "IEEE Ideation Competition",
    organization: "IEEE, Vemana IT",
    description: "Participated in an ideation competition presenting an innovative solution to address real-world problems through creative and practical thinking.",
    color: "from-purple-400 to-pink-500"
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Achievements & <span className="text-gradient">Activities</span>
          </h2>
          <div className="w-24 h-1 gradient-hero mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Continuously learning and engaging with the tech community
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div 
              key={achievement.title}
              className="gradient-card rounded-2xl p-8 shadow-card hover:shadow-hover transition-smooth group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-smooth`}>
                <achievement.icon className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
              <p className="text-sm text-secondary font-medium mb-3">{achievement.organization}</p>
              <p className="text-foreground/70 leading-relaxed">{achievement.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 gradient-card rounded-full px-6 py-3 shadow-soft">
            <Award className="h-5 w-5 text-primary" />
            <span className="font-semibold">Always eager to learn and participate in tech events</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
