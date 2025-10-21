import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, Flag } from "lucide-react";

interface TaskItemProps {
  title: string;
  project: string;
  priority: "low" | "medium" | "high";
  assignee: string;
  dueDate: string;
}

const priorityConfig = {
  low: { label: "Low", color: "bg-muted text-muted-foreground" },
  medium: { label: "Medium", color: "bg-warning text-warning-foreground" },
  high: { label: "High", color: "bg-destructive text-destructive-foreground" },
};

export function TaskItem({ title, project, priority, assignee, dueDate }: TaskItemProps) {
  const priorityInfo = priorityConfig[priority];

  return (
    <Card className="shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer group">
      <CardContent className="p-4">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <h4 className="font-medium group-hover:text-primary transition-colors">{title}</h4>
            <Badge className={priorityInfo.color}>
              <Flag className="h-3 w-3 mr-1" />
              {priorityInfo.label}
            </Badge>
          </div>
          
          <p className="text-sm text-muted-foreground">{project}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarFallback className="text-xs">{assignee.split(' ').map(n => n[0]).join('')}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-muted-foreground">{assignee}</span>
            </div>
            
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {dueDate}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
