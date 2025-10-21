import { useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const projects = [
    {
      name: "Website Redesign",
      description: "Complete overhaul of company website with modern UI/UX",
      status: "active" as const,
      progress: 65,
      teamSize: 5,
      dueDate: "Dec 15, 2025",
    },
    {
      name: "Mobile App Launch",
      description: "iOS and Android app development for product launch",
      status: "active" as const,
      progress: 40,
      teamSize: 8,
      dueDate: "Jan 30, 2026",
    },
    {
      name: "Marketing Campaign",
      description: "Q4 product launch campaign with social media integration",
      status: "on-hold" as const,
      progress: 30,
      teamSize: 4,
      dueDate: "Nov 1, 2025",
    },
    {
      name: "Infrastructure Upgrade",
      description: "Server migration and performance optimization",
      status: "active" as const,
      progress: 80,
      teamSize: 3,
      dueDate: "Oct 31, 2025",
    },
    {
      name: "Customer Portal",
      description: "Self-service portal for customer account management",
      status: "completed" as const,
      progress: 100,
      teamSize: 6,
      dueDate: "Oct 1, 2025",
    },
    {
      name: "Analytics Dashboard",
      description: "Real-time analytics and reporting dashboard",
      status: "active" as const,
      progress: 55,
      teamSize: 4,
      dueDate: "Nov 20, 2025",
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Projects</h1>
          <p className="text-muted-foreground">Manage and track all your projects</p>
        </div>
        <Button className="bg-gradient-primary">
          <Plus className="mr-2 h-4 w-4" />
          New Project
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search projects..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="on-hold">On Hold</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
