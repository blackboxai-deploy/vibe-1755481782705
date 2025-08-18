import { notFound } from "next/navigation";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getProjectBySlug, getAllProjectSlugs, projects } from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate static params for all projects
export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({
    slug,
  }));
}

// Generate metadata for each project
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const primaryImage = project.images.find(img => img.isPrimary) || project.images[0];

  return {
    title: `${project.title} - Alex Rodriguez Portfolio`,
    description: project.description,
    keywords: [...project.technologies, project.category, "portfolio", "project"],
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: primaryImage ? [
        {
          url: primaryImage.url,
          width: 1200,
          height: 630,
          alt: primaryImage.alt,
        }
      ] : [],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const primaryImage = project.images.find(img => img.isPrimary) || project.images[0];
  const otherImages = project.images.filter(img => !img.isPrimary);

  const getLinkIcon = (type: string) => {
    switch (type) {
      case 'demo':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        );
      case 'github':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        );
      case 'design':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        );
    }
  };

  return (
    <div className="container py-16 md:py-24">
      {/* Breadcrumb */}
      <nav className="mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          <li>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </li>
          <li>
            <Link href="/projects" className="hover:text-primary transition-colors">
              Projects
            </Link>
          </li>
          <li>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </li>
          <li className="text-foreground">{project.title}</li>
        </ol>
      </nav>

      <div className="space-y-12">
        {/* Project Header */}
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="text-sm">
                {project.category.replace('-', ' ')}
              </Badge>
              <Badge 
                variant={project.status === 'completed' ? 'default' : 'secondary'}
                className="capitalize text-sm"
              >
                {project.status}
              </Badge>
              {project.featured && (
                <Badge variant="secondary" className="bg-primary/10 text-primary">
                  Featured
                </Badge>
              )}
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              {project.title}
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl">
              {project.description}
            </p>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Completed: {new Date(project.completedAt).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Project Links */}
          <div className="flex flex-wrap gap-3">
            {project.links.map((link, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                asChild
                className="gap-2"
              >
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (opens in new tab)`}
                >
                  {getLinkIcon(link.type)}
                  {link.label}
                </a>
              </Button>
            ))}
          </div>
        </div>

        {/* Primary Image */}
        {primaryImage && (
          <div className="space-y-4">
            <div className="aspect-video relative rounded-lg overflow-hidden border">
              <Image
                src={primaryImage.url}
                alt={primaryImage.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 80vw"
                priority
              />
            </div>
            {primaryImage.caption && (
              <p className="text-sm text-muted-foreground text-center">
                {primaryImage.caption}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Additional Images */}
            {otherImages.length > 0 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Project Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {otherImages.map((image, index) => (
                    <div key={index} className="space-y-2">
                      <div className="aspect-video relative rounded-lg overflow-hidden border">
                        <Image
                          src={image.url}
                          alt={image.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 40vw"
                        />
                      </div>
                      {image.caption && (
                        <p className="text-sm text-muted-foreground">
                          {image.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Technologies */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Technologies Used</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Related Projects */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Related Projects</CardTitle>
                <CardDescription>
                  Other projects in the {project.category.replace('-', ' ')} category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {projects
                    .filter(p => p.category === project.category && p.id !== project.id)
                    .slice(0, 3)
                    .map((relatedProject) => (
                      <Link
                        key={relatedProject.id}
                        href={`/projects/${relatedProject.slug}`}
                        className="block p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                      >
                        <h4 className="font-medium text-sm">{relatedProject.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {relatedProject.shortDescription}
                        </p>
                      </Link>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Navigation */}
        <Separator />
        <div className="flex justify-between items-center">
          <Button variant="outline" asChild>
            <Link href="/projects">
              ← Back to Projects
            </Link>
          </Button>
          
          <div className="flex gap-2">
            {project.links.filter(link => link.type === 'demo').map((link, index) => (
              <Button key={index} asChild>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Live Demo
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}