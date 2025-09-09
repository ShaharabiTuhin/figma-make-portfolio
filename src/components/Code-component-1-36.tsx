import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: 'Senior Frontend Developer',
      company: 'TechCorp Solutions',
      location: 'San Francisco, CA',
      duration: 'Jan 2024 - Present',
      type: 'Full-time',
      description: [
        'Led development of responsive web applications using React and TypeScript',
        'Improved application performance by 40% through code optimization and lazy loading',
        'Mentored junior developers and conducted code reviews',
        'Collaborated with design team to implement pixel-perfect UI components'
      ],
      technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'GraphQL']
    },
    {
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      location: 'Remote',
      duration: 'Jun 2023 - Dec 2023',
      type: 'Full-time',
      description: [
        'Built and maintained full-stack applications using MERN stack',
        'Implemented RESTful APIs and integrated third-party services',
        'Deployed applications on AWS with CI/CD pipelines',
        'Reduced server response time by 60% through database optimization'
      ],
      technologies: ['Node.js', 'React', 'MongoDB', 'Express.js', 'AWS', 'Docker']
    },
    {
      title: 'Software Engineering Intern',
      company: 'Google',
      location: 'Mountain View, CA',
      duration: 'May 2022 - Aug 2022',
      type: 'Internship',
      description: [
        'Developed internal tools for developer productivity using Python and Go',
        'Contributed to open-source projects and improved documentation',
        'Participated in code reviews and followed Google\'s engineering practices',
        'Collaborated with teams across different time zones'
      ],
      technologies: ['Python', 'Go', 'Kubernetes', 'gRPC', 'BigQuery']
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Experience</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My journey in software development, from internships to senior roles
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="relative overflow-hidden">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Briefcase className="h-5 w-5 text-primary" />
                      {exp.title}
                    </CardTitle>
                    <h3 className="text-lg font-semibold text-primary mt-1">{exp.company}</h3>
                  </div>
                  <div className="flex flex-col sm:items-end gap-2">
                    <Badge variant={exp.type === 'Internship' ? 'outline' : 'secondary'}>
                      {exp.type}
                    </Badge>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {exp.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {exp.location}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-4">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}