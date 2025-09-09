import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      title: 'CIB on the Mobile',
      company: 'Senior Frontend Developer',
      location: 'San Francisco, CA',
      duration: 'Jan 2024 - Present',
      type: 'Full-time',
      description: [
        'Led development of responsive web applications using React and TypeScript',
        'Improved application performance by 40% through code optimization and lazy loading',
        'Mentored junior developers and conducted code reviews',
        'Collaborated with design team to implement pixel-perfect UI components'
      ],
      technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'GraphQL'],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      title: 'CIB on the Mobile',
      company: 'Full Stack Developer',
      location: 'Remote',
      duration: 'Jun 2023 - Dec 2023',
      type: 'Full-time',
      description: [
        'Built and maintained full-stack applications using MERN stack',
        'Implemented RESTful APIs and integrated third-party services',
        'Deployed applications on AWS with CI/CD pipelines',
        'Reduced server response time by 60% through database optimization'
      ],
      technologies: ['Node.js', 'React', 'MongoDB', 'Express.js', 'AWS', 'Docker'],
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      title: 'CIB on the Mobile',
      company: 'Software Engineering Intern',
      location: 'Mountain View, CA',
      duration: 'May 2022 - Aug 2022',
      type: 'Internship',
      description: [
        'Developed internal tools for developer productivity using Python and Go',
        'Contributed to open-source projects and improved documentation',
        'Participated in code reviews and followed engineering practices',
        'Collaborated with teams across different time zones'
      ],
      technologies: ['Python', 'Go', 'Kubernetes', 'gRPC', 'BigQuery'],
      gradient: 'from-green-500 to-blue-500'
    },
    {
      title: 'CIB on the Mobile',
      company: 'Junior Developer',
      location: 'New York, NY',
      duration: 'Jan 2022 - May 2022',
      type: 'Contract',
      description: [
        'Developed mobile applications using React Native',
        'Integrated payment systems and user authentication',
        'Optimized app performance and user experience',
        'Collaborated with cross-functional teams'
      ],
      technologies: ['React Native', 'JavaScript', 'Firebase', 'Redux'],
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">Work Experience</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            My journey in software development, from internships to senior roles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="experience-card group">
              <div className="absolute top-4 right-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${exp.gradient} flex items-center justify-center`}>
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
              </div>
              
              <CardHeader className="pb-4">
                <div className="space-y-2">
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {exp.title}
                  </CardTitle>
                  <h3 className="text-sm text-muted-foreground">{exp.company}</h3>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {exp.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-3">
                  <Badge 
                    variant={exp.type === 'Internship' ? 'outline' : 'secondary'}
                    className="text-xs"
                  >
                    {exp.type}
                  </Badge>
                  
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {exp.description.slice(0, 2).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-1 pt-2">
                    {exp.technologies.slice(0, 3).map((tech, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs px-2 py-1">
                        {tech}
                      </Badge>
                    ))}
                    {exp.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs px-2 py-1">
                        +{exp.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}