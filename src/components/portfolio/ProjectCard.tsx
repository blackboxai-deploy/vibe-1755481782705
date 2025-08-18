"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/types/portfolio";
import Image from "next/image";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

export function ProjectCard({ project, onClick }: ProjectCardProps) {
  const primaryImage = project.images.find(img => img.isPrimary) || project.images[0];

  return (
    <Card 
      className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border border-border/50"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`View details for ${project.title}`}
    >
      {/* Project Image */}
      <div className="relative overflow-hidden rounded-t-lg">
        <div className="aspect-video relative">
          <Image
            src={primaryImage?.url || "/placeholder.jpg"}
            alt={primaryImage?.alt || project.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        {project.featured && (
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-primary/90 text-primary-foreground">
              Featured
            </Badge>
          </div>
        )}
      </div>

      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
              {project.title}
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {project.category.replace('-', ' ')}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {new Date(project.completedAt).getFullYear()}
              </span>
            </div>
          </div>
        </div>
        <CardDescription className="text-sm leading-relaxed">
          {project.shortDescription}
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Technologies */}
        <div className="flex flex-wrap gap-1 mb-4">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge 
              key={tech} 
              variant="secondary" 
              className="text-xs px-2 py-1"
            >
              {tech}
            </Badge>
          ))}
          {project.technologies.length > 4 && (
            <Badge variant="secondary" className="text-xs px-2 py-1 text-muted-foreground">
              +{project.technologies.length - 4} more
            </Badge>
          )}
        </div>

        {/* Links Preview */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {project.links.length} {project.links.length === 1 ? 'link' : 'links'} available
          </span>
          <span className="group-hover:text-primary transition-colors">
            View details →
          </span>
        </div>
      </CardContent>
    </Card>
  );
}