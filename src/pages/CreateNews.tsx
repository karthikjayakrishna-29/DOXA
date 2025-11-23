import { ArrowLeft, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const CreateNews = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 max-w-2xl">
      <Button variant="ghost" onClick={() => navigate("/news")} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <h1 className="text-3xl font-bold text-foreground">Create News</h1>

      <Card className="p-6 bg-pink-500/5 border-pink-500/20">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-pink-500/10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">📰</span>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">New News Article</h3>
            <p className="text-sm text-muted-foreground">Share latest updates and news</p>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">📌</span>
            News Headline
          </label>
          <Input placeholder="Enter news headline" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">📄</span>
            News Content
          </label>
          <Textarea placeholder="Enter news content" rows={8} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">🔗</span>
            Source
          </label>
          <Input placeholder="Enter news source" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">⚠️</span>
            Priority Level
          </label>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1">Low</Button>
            <Button variant="default" className="flex-1 bg-orange-500 hover:bg-orange-600">Medium</Button>
            <Button variant="outline" className="flex-1">High</Button>
          </div>
        </div>

        <Card className="p-8 border-dashed">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="font-medium text-foreground mb-1">Add Cover Image</p>
            <p className="text-sm text-muted-foreground mb-4">Click to upload</p>
            <Button variant="outline" className="gap-2">
              <Upload className="h-4 w-4" />
              Upload Image
            </Button>
          </div>
        </Card>

        <Button className="w-full" size="lg">
          Publish News
        </Button>
      </div>
    </div>
  );
};

export default CreateNews;
