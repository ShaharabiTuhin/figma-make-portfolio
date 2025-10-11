import { Github, Linkedin, Mail, Twitter, Download, Code } from 'lucide-react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-8">
          <div className="relative w-40 h-40 mx-auto mb-8">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-accent to-primary opacity-75 blur-xl animate-pulse"></div>
            <ImageWithFallback
              src="https://ieeecsbdc.org/assets/Gazi%20Shaharabi%20Anwar%20Tuhin-412d2282.jpg"
              alt="Profile Picture"
              className="w-full h-full rounded-full object-cover border-4 border-primary/50 relative z-10 glow"
            />
          </div>

          <div className="space-y-2 mb-6">
            <p className="text-sm uppercase tracking-widest text-primary/80 font-medium">
              Assalamualikum
            </p>
            <h1 className="text-5xl md:text-5xl font-bold mb-4">
              <span className="glow-text" style={{ color: 'white' }}>
  Gazi Shaharabi Anwar Tuhin
</span>
            </h1>
          </div>

          <h2 className="text-xl md:text-3xl text-muted-foreground mb-8 font-light">
            I'm a <span className="text-primary font-medium">Software Engineer</span> |
          </h2>

          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
            Currently, I'm a Software Engineer at <span className="text-primary font-medium">@shaharabi.link</span>,
            focused on building innovative web applications and solving complex problems.
            I enjoy creating digital experiences that make a difference.
          </p>

          <div className="text-sm text-muted-foreground mb-8">
            🚀 I'm currently looking to join a <span className="text-primary">growth-focused team</span> where I can
            utilize my skills to build amazing products.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" className="cosmic-button group">
            <Download className="h-4 w-4 mr-2 group-hover:animate-bounce" />
            Download Resume
          </Button>
          <Button variant="outline" size="lg" className="border-primary/50 hover:bg-primary/10">
            <Code className="h-4 w-4 mr-2" />
            View My Work
          </Button>
        </div>

        <div className="flex justify-center space-x-8">
          <a
            href="https://github.com/ShaharabiTuhin"
            className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:glow"
            aria-label="GitHub"
          >
            <Github className="h-6 w-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/shaharabi/"
            className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:glow"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a
            href="https://x.com/ShaharabiTuhin"
            className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:glow"
            aria-label="Twitter"
          >
            <Twitter className="h-6 w-6" />
          </a>
          <a
            href="shaharabituhin@gmail.com"
            className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 hover:glow"
            aria-label="Email"
          >
            <Mail className="h-6 w-6" />
          </a>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-10 w-4 h-4 bg-primary rounded-full opacity-60 animate-bounce"></div>
      <div className="absolute top-1/3 right-20 w-2 h-2 bg-accent rounded-full opacity-80 animate-ping"></div>
      <div className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-primary/60 rounded-full opacity-50 animate-pulse"></div>
    </section>
  );
}