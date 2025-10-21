import { StatCard } from "@/components/StatCard";
import { ProjectCard } from "@/components/ProjectCard";
import { TaskItem } from "@/components/TaskItem";
import { FolderKanban, CheckSquare, Users, TrendingUp } from "lucide-react";

const Dashboard = () => {
  const stats = [
    { title: "Active Projects", value: "12", icon: FolderKanban, trend: { value: "8% from last month", positive: true } },
    { title: "Tasks Completed", value: "84", icon: CheckSquare, trend: { value: "12% from last week", positive: true } },
    { title: "Team Members", value: "24", icon: Users, trend: { value: "2 new this month", positive: true } },
    { title: "Completion Rate", value: "92%", icon: TrendingUp, trend: { value: "5% increase", positive: true } },
  ];

  const recentProjects = [
    {
      name: "Website Redesign",
      description: "Complete overhaul of company website",
      status: "active" as const,
      progress: 65,
      teamSize: 5,
      dueDate: "Dec 15, 2025",
    },
    {
      name: "Mobile App Launch",
      description: "iOS and Android app development",
      status: "active" as const,
      progress: 40,
      teamSize: 8,
      dueDate: "Jan 30, 2026",
    },
    {
      name: "Marketing Campaign",
      description: "Q4 product launch campaign",
      status: "on-hold" as const,
      progress: 30,
      teamSize: 4,
      dueDate: "Nov 1, 2025",
    },
  ];

  const upcomingTasks = [
    { title: "Design system updates", project: "Website Redesign", priority: "high" as const, assignee: "Sarah Chen", dueDate: "Oct 25" },
    { title: "API integration testing", project: "Mobile App Launch", priority: "medium" as const, assignee: "Mike Johnson", dueDate: "Oct 26" },
    { title: "Content review", project: "Marketing Campaign", priority: "low" as const, assignee: "Emma Wilson", dueDate: "Oct 28" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your projects.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Recent Projects</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recentProjects.map((project) => (
            <ProjectCard key={project.name} {...project} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Upcoming Tasks</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {upcomingTasks.map((task) => (
            <TaskItem key={task.title} {...task} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
