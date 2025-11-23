import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const CreateEvent = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 max-w-2xl">
      <Button variant="ghost" onClick={() => navigate("/events")} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <h1 className="text-3xl font-bold text-foreground">Create Event</h1>

      <Card className="p-6 bg-purple-500/5 border-purple-500/20">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">📅</span>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">New Event</h3>
            <p className="text-sm text-muted-foreground">Schedule college events</p>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">📌</span>
            Event Title
          </label>
          <Input placeholder="Enter event title" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">📄</span>
            Description
          </label>
          <Textarea placeholder="Enter event description" rows={4} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Date
            </label>
            <Button variant="outline" className="w-full justify-start text-muted-foreground">
              Select Date
            </Button>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Time
            </label>
            <Button variant="outline" className="w-full justify-start text-muted-foreground">
              Select Time
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Location
          </label>
          <Input placeholder="Enter event location" />
        </div>

        <Button className="w-full" size="lg">
          Create Event
        </Button>
      </div>
    </div>
  );
};

export default CreateEvent;
