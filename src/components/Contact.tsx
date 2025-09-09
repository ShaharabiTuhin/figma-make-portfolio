import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export function Contact() {
  const socialLinks = [
    { name: 'GitHub', icon: Github, url: 'https://github.com/johndoe' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/in/johndoe' },
    { name: 'Twitter', icon: Twitter, url: 'https://twitter.com/johndoe' },
    { name: 'Email', icon: Mail, url: 'mailto:john@example.com' }
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      {/* Central Glowing Orb */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-gradient-to-r from-primary/30 to-accent/30 blur-3xl"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 gradient-text">Contact</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            I'm currently looking to join a <span className="text-primary font-medium">cross-functional team</span> that values improving people's lives through accessible design. Feel free to reach out!
          </p>
        </div>

        {/* Social Media Icons */}
        <div className="flex justify-center space-x-8 mb-16">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 backdrop-blur-sm border border-primary/30 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 cosmic-card">
                <social.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </a>
          ))}
        </div>

        {/* Contact Card */}
        <Card className="cosmic-card max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-semibold mb-4">Let's Work Together!</h3>
            <p className="text-muted-foreground mb-6">
              Whether you have a project in mind or just want to connect, I'd love to hear from you.
            </p>
            <Button className="cosmic-button w-full" asChild>
              <a href="mailto:john@example.com">
                <Mail className="h-4 w-4 mr-2" />
                Send Message
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}