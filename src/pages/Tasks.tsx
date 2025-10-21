import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TaskItem } from "@/components/TaskItem";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Tasks = () => {
  const taskColumns = [
    {
      title: "To Do",
      tasks: [
        { title: "Create wireframes", project: "Website Redesign", priority: "high" as const, assignee: "Sarah Chen", dueDate: "Oct 25" },
        { title: "Write API documentation", project: "Mobile App Launch", priority: "medium" as const, assignee: "Mike Johnson", dueDate: "Oct 26" },
        { title: "Plan social media content", project: "Marketing Campaign", priority: "low" as const, assignee: "Emma Wilson", dueDate: "Oct 28" },
      ],
    },
    {
      title: "In Progress",
      tasks: [
        { title: "Design system updates", project: "Website Redesign", priority: "high" as const, assignee: "Sarah Chen", dueDate: "Oct 25" },
        { title: "API integration testing", project: "Mobile App Launch", priority: "medium" as const, assignee: "Mike Johnson", dueDate: "Oct 26" },
        { title: "Database optimization", project: "Infrastructure Upgrade", priority: "high" as const, assignee: "Tom Davis", dueDate: "Oct 24" },
      ],
    },
    {
      title: "Review",
      tasks: [
        { title: "Content review", project: "Marketing Campaign", priority: "medium" as const, assignee: "Emma Wilson", dueDate: "Oct 23" },
        { title: "Code review PR #234", project: "Mobile App Launch", priority: "high" as const, assignee: "Mike Johnson", dueDate: "Oct 24" },
      ],
    },
    {
      title: "Done",
      tasks: [
        { title: "Setup CI/CD pipeline", project: "Infrastructure Upgrade", priority: "high" as const, assignee: "Tom Davis", dueDate: "Oct 20" },
        { title: "User research interviews", project: "Customer Portal", priority: "medium" as const, assignee: "Lisa Park", dueDate: "Oct 21" },
        { title: "Brand guidelines update", project: "Marketing Campaign", priority: "low" as const, assignee: "Emma Wilson", dueDate: "Oct 22" },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2">Tasks</h1>
          <p className="text-muted-foreground">Organize and track your team's tasks</p>
        </div>
        <Button className="bg-gradient-primary">
          <Plus className="mr-2 h-4 w-4" />
          New Task
        </Button>
      </div>

      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {taskColumns.map((column) => (
          <Card key={column.title} className="shadow-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                {column.title}
                <span className="text-sm font-normal text-muted-foreground">
                  {column.tasks.length}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {column.tasks.map((task) => (
                <TaskItem key={task.title} {...task} />
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Tasks;
