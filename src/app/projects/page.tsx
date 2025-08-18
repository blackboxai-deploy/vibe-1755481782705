"use client";

import { useState, useMemo } from "react";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { projects, projectCategories } from "@/lib/projects";

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Filter projects based on search and category
  const filteredProjects = useMemo(() => {
    let filtered = projects;

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some(tech => tech.toLowerCase().includes(query))
      );
    }

    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(project => project.category === selectedCategory);
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const handleCategoryFilter = (categoryId: string | null) => {
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  };

  return (
    <div className="container py-16 md:py-24">
      {/* Page Header */}
      <div className="text-center space-y-4 mb-12">
        <h1 className="text-4xl font-bold tracking-tight">All Projects</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Explore my complete portfolio of web applications, mobile apps, and developer tools. 
          Each project showcases different technologies and problem-solving approaches.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-6 mb-12">
        {/* Search */}
        <div className="max-w-md mx-auto">
          <Input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full"
            aria-label="Search projects"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => handleCategoryFilter(null)}
          >
            All Projects
          </Button>
          {projectCategories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryFilter(category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Results info */}
        <div className="text-center text-sm text-muted-foreground">
          {searchQuery || selectedCategory ? (
            <span>
              Showing {filteredProjects.length} of {projects.length} projects
              {selectedCategory && (
                <span>
                  {" "}in{" "}
                  <Badge variant="secondary" className="mx-1">
                    {projectCategories.find(c => c.id === selectedCategory)?.name}
                  </Badge>
                </span>
              )}
              {searchQuery && (
                <span>
                  {" "}matching{" "}
                  <Badge variant="secondary" className="mx-1">
                    &quot;{searchQuery}&quot;
                  </Badge>
                </span>
              )}
            </span>
          ) : (
            <span>Showing all {projects.length} projects</span>
          )}
        </div>
      </div>

      {/* Projects Gallery */}
      {filteredProjects.length > 0 ? (
        <ProjectGallery projects={filteredProjects} />
      ) : (
        <div className="text-center py-12">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">No projects found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search criteria or clearing the filters.
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory(null);
              }}
            >
              Clear Filters
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}