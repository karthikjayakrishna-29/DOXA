import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const News = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Manage News</h1>
        <Button onClick={() => navigate("/news/create")} className="gap-2">
          <Plus className="h-4 w-4" />
          Create New News
        </Button>
      </div>

      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-muted-foreground text-lg">No news yet</p>
          <p className="text-sm text-muted-foreground mt-2">Click the button above to create your first news article</p>
        </div>
      </div>
    </div>
  );
};

export default News;
