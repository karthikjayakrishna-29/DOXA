import { ArrowLeft, Building, MapPin, Calendar, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const CreateInternship = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 max-w-2xl">
      <Button variant="ghost" onClick={() => navigate("/internships")} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <h1 className="text-3xl font-bold text-foreground">Create Internship</h1>

      <Card className="p-6 bg-green-500/5 border-green-500/20">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">💼</span>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">New Internship</h3>
            <p className="text-sm text-muted-foreground">Post internship opportunities</p>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Building className="h-4 w-4" />
            Company Name
          </label>
          <Input placeholder="Enter company name" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">💼</span>
            Position/Role
          </label>
          <Input placeholder="Enter position/role" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">📄</span>
            Description
          </label>
          <Textarea placeholder="Enter internship description" rows={6} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">🎯</span>
            Internship Type
          </label>
          <div className="flex gap-2">
            <Button variant="default" className="flex-1 bg-green-500 hover:bg-green-600">In-Office</Button>
            <Button variant="outline" className="flex-1">Remote</Button>
            <Button variant="outline" className="flex-1">Hybrid</Button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Location
          </label>
          <Input placeholder="Enter location" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Duration
            </label>
            <Input placeholder="e.g., 3 months" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <IndianRupee className="h-4 w-4" />
              Stipend
            </label>
            <Input placeholder="Enter amount" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Application Deadline
          </label>
          <Button variant="outline" className="w-full justify-start text-muted-foreground">
            Select Date
          </Button>
        </div>

        <Button className="w-full" size="lg">
          Post Internship
        </Button>
      </div>
    </div>
  );
};

export default CreateInternship;
