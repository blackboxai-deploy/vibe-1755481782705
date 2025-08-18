"use client";

import { useState } from "react";
import { Project } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

interface ProjectGalleryProps {
  projects: Project[];
  title?: string;
  description?: string;
  showFeaturedOnly?: boolean;
}

export function ProjectGallery({ 
  projects, 
  title, 
  description, 
  showFeaturedOnly = false 
}: ProjectGalleryProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const displayProjects = showFeaturedOnly 
    ? projects.filter(project => project.featured)
    : projects;

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  if (displayProjects.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No projects found.</p>
      </div>
    );
  }

  return (
    <section className="space-y-8">
      {/* Header */}
      {(title || description) && (
        <div className="text-center space-y-4">
          {title && (
            <h2 className="text-3xl font-bold tracking-tight">
              {title}
            </h2>
          )}
          {description && (
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              {description}
            </p>
          )}
        </div>
      )}

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => handleProjectClick(project)}
          />
        ))}
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
}