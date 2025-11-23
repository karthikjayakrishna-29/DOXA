import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Internships = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Manage Internships</h1>
        <Button onClick={() => navigate("/internships/create")} className="gap-2">
          <Plus className="h-4 w-4" />
          Create New Internship
        </Button>
      </div>

      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-muted-foreground text-lg">No internships yet</p>
          <p className="text-sm text-muted-foreground mt-2">Click the button above to post your first internship opportunity</p>
        </div>
      </div>
    </div>
  );
};

export default Internships;
