import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MoreVertical, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  name: string;
  description: string;
  status: "active" | "on-hold" | "completed";
  progress: number;
  teamSize: number;
  dueDate: string;
}

const statusConfig = {
  active: { label: "Active", variant: "default" as const },
  "on-hold": { label: "On Hold", variant: "secondary" as const },
  completed: { label: "Completed", variant: "outline" as const },
};

export function ProjectCard({ name, description, status, progress, teamSize, dueDate }: ProjectCardProps) {
  const statusInfo = statusConfig[status];

  return (
    <Card className="shadow-card hover:shadow-card-hover transition-all duration-300 group">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-xl group-hover:text-primary transition-colors">{name}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
          <span className="text-sm text-muted-foreground">Due: {dueDate}</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{progress}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="h-4 w-4" />
          <span>{teamSize} team members</span>
        </div>
      </CardContent>
    </Card>
  );
}
