import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Download, Linkedin } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Building creative solutions with code and curiosity";
  
  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    
    return () => clearInterval(interval);
  }, []);

  const handleDownloadResume = () => {
    window.open('https://drive.google.com/file/d/1-C2QDB6VyLUpmhTSDP0MvvQJt7hz6Fbx/view?usp=sharing', '_blank');
  };

  const handleLinkedIn = () => {
    window.open('https://www.linkedin.com/in/abhina-reddy-159555367', '_blank');
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero opacity-10"></div>
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 text-center lg:text-left animate-fade-in">
            <div className="inline-block mb-4 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              👋 Welcome to my portfolio
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Hi, I'm <span className="text-gradient">Abhina</span>
            </h1>
            
            <h2 className="text-2xl sm:text-3xl text-muted-foreground mb-6 font-medium">
              Aspiring Software Engineer
            </h2>
            
            <div className="h-16 mb-8">
              <p className="text-lg sm:text-xl text-foreground/80 min-h-[3rem]">
                {displayText}
                <span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse"></span>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                onClick={handleDownloadResume}
                size="lg"
                className="gradient-hero text-white hover:opacity-90 transition-smooth shadow-card group"
              >
                <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                Download Resume
              </Button>
              
              <Button 
                onClick={handleLinkedIn}
                size="lg"
                variant="outline"
                className="border-2 hover:bg-primary hover:text-primary-foreground transition-smooth shadow-soft"
              >
                <Linkedin className="mr-2 h-5 w-5" />
                Connect on LinkedIn
              </Button>
            </div>
            
            <div className="mt-12 flex gap-8 justify-center lg:justify-start text-sm text-muted-foreground">
              <div>
                <p className="text-2xl font-bold text-foreground">4+</p>
                <p>Projects</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">5+</p>
                <p>Technologies</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">3+</p>
                <p>Workshops</p>
              </div>
            </div>
          </div>
          
          <div className="flex-1 flex justify-center animate-scale-in">
            <div className="relative">
              <div className="absolute inset-0 gradient-hero rounded-full blur-3xl opacity-20 animate-float"></div>
              <img 
                src={profilePhoto} 
                alt="Abhina A N - Aspiring Software Engineer" 
                className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full object-cover shadow-hover border-4 border-background"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
