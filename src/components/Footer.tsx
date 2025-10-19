import { Heart, Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gradient">Abhina A N</h3>
            <p className="text-foreground/70 leading-relaxed">
              Aspiring Software Engineer passionate about building innovative solutions that make a difference.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {["About", "Projects", "Skills", "Contact"].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`}
                    className="text-foreground/70 hover:text-primary transition-smooth"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Get In Touch</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="mailto:abhinareddyabhi@gmail.com"
                  className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-smooth"
                >
                  <Mail className="h-4 w-4" />
                  <span className="text-sm">abhinareddyabhi@gmail.com</span>
                </a>
              </li>
              <li>
                <a 
                  href="tel:+918147433641"
                  className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-smooth"
                >
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">+91 8147433641</span>
                </a>
              </li>
              <li>
                <a 
                  href="https://www.linkedin.com/in/abhina-reddy-159555367"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-smooth"
                >
                  <Linkedin className="h-4 w-4" />
                  <span className="text-sm">LinkedIn Profile</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-foreground/60 text-sm text-center md:text-left">
              © {currentYear} AcChU..! All rights reserved.
            </p>
            <p className="flex items-center gap-2 text-foreground/60 text-sm">
              Built with <Heart className="h-4 w-4 text-secondary fill-secondary" /> and passion for technology
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
