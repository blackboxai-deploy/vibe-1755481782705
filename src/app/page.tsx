import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/projects";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <Hero />

      {/* Featured Projects */}
      <section className="container py-16 md:py-24 bg-muted/30">
        <ProjectGallery
          projects={projects}
          title="Featured Projects"
          description="Here are some of my recent projects that showcase my skills and experience."
          showFeaturedOnly={true}
        />
        
        {/* CTA to view all projects */}
        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <Link href="/projects">
              View All Projects
            </Link>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <About />
    </div>
  );
}