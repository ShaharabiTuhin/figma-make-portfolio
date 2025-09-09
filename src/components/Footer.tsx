import { Heart, Code } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>© {currentYear} John Doe. Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>and</span>
            <Code className="h-4 w-4 text-primary" />
          </div>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">
              About
            </a>
            <a href="#portfolio" className="hover:text-primary transition-colors">
              Work
            </a>
            <a href="#contact" className="hover:text-primary transition-colors">
              Contact
            </a>
            <a href="/resume.pdf" className="hover:text-primary transition-colors">
              Resume
            </a>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border/50 text-center text-xs text-muted-foreground">
          <p>
            Built with React, TypeScript, and Tailwind CSS. 
            Hosted on the cloud with love for clean code and great design.
          </p>
        </div>
      </div>
    </footer>
  );
}