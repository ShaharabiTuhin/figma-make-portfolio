import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <div className="relative w-32 h-32 mx-auto mb-6">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1731951039706-0e793240bb32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NTczNDU0NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Profile Picture"
              className="w-full h-full rounded-full object-cover border-4 border-primary shadow-xl"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-accent/20"></div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              John Doe
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-muted-foreground mb-6">
            Full Stack Developer & Software Engineer
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Passionate computer science engineer with expertise in modern web technologies, 
            mobile development, and software architecture. I love creating innovative solutions 
            that make a difference in people's lives.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Download Resume
          </Button>
          <Button variant="outline" size="lg">
            View My Work
          </Button>
        </div>

        <div className="flex justify-center space-x-6">
          <a 
            href="https://github.com" 
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
            aria-label="GitHub"
          >
            <Github className="h-6 w-6" />
          </a>
          <a 
            href="https://linkedin.com" 
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a 
            href="https://twitter.com" 
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
            aria-label="Twitter"
          >
            <Twitter className="h-6 w-6" />
          </a>
          <a 
            href="mailto:john@example.com" 
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
            aria-label="Email"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>
    </section>
  );
}