import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Code, Briefcase, GraduationCap, Award } from 'lucide-react';

export function About() {
  const skills = [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java',
    'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Git', 'Next.js'
  ];

  const achievements = [
    {
      title: 'Google Code-In Winner',
      description: 'Selected as one of the grand prize winners in Google Code-In competition',
      year: '2023'
    },
    {
      title: 'Hackathon Champion',
      description: 'Won first place in TechCrunch Disrupt Hackathon with innovative AI solution',
      year: '2023'
    },
    {
      title: 'Open Source Contributor',
      description: 'Active contributor to popular open source projects with 1000+ GitHub stars',
      year: '2022-Present'
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate software engineer with a strong foundation in computer science 
            and a love for creating innovative digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <Card className="cosmic-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">Bachelor of Technology in Computer Science</h3>
                  <p className="text-muted-foreground">Indian Institute of Technology</p>
                  <p className="text-sm text-muted-foreground">2020 - 2024 | CGPA: 8.9/10</p>
                </div>
                <div>
                  <h3 className="font-semibold">Relevant Coursework</h3>
                  <p className="text-muted-foreground">
                    Data Structures, Algorithms, Database Systems, Software Engineering, 
                    Machine Learning, Computer Networks
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="cosmic-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code className="h-5 w-5 text-primary" />
                Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary"
                    className="hover:bg-primary/20 hover:text-primary transition-all duration-300 cursor-pointer"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card id="achievements" className="cosmic-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Achievements & Recognition
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {achievements.map((achievement, index) => (
                <div key={index} className="p-4 rounded-lg bg-primary/10 border border-primary/30 hover:bg-primary/20 transition-all duration-300 group">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold group-hover:text-primary transition-colors">{achievement.title}</h3>
                    <Badge variant="outline" className="border-primary/50">{achievement.year}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}