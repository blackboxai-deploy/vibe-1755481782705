import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { portfolioConfig } from "@/lib/projects";

export function About() {
  return (
    <section id="about" className="container py-16 md:py-24">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tight">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Learn more about my background, skills, and experience in software development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Skills */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Skills & Technologies</h3>
            <p className="text-muted-foreground">
              I work with modern technologies to build scalable and efficient applications.
              Here are some of the tools and frameworks I&apos;m proficient with:
            </p>
            <div className="flex flex-wrap gap-2">
              {portfolioConfig.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-sm px-3 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Experience</h3>
            <div className="space-y-4">
              {portfolioConfig.experience.map((exp, index) => (
                <Card key={index}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{exp.position}</CardTitle>
                    <CardDescription className="flex items-center justify-between">
                      <span>{exp.company}</span>
                      <span className="text-sm">{exp.period}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div id="contact" className="text-center space-y-6 py-12 border-t">
          <h3 className="text-2xl font-semibold">Let&apos;s Work Together</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I&apos;m always interested in new opportunities and exciting projects. 
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`mailto:${portfolioConfig.personal.email}`}
              className="text-primary hover:underline font-medium"
            >
              {portfolioConfig.personal.email}
            </a>
            <span className="hidden sm:block text-muted-foreground">•</span>
            <span className="text-muted-foreground">
              {portfolioConfig.personal.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}