import { ArrowLeft, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 max-w-2xl">
      <Button variant="ghost" onClick={() => navigate("/posts")} className="gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back
      </Button>

      <h1 className="text-3xl font-bold text-foreground">Create Post</h1>

      <Card className="p-6 bg-blue-500/5 border-blue-500/20">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">📝</span>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">New Post</h3>
            <p className="text-sm text-muted-foreground">Share updates with students</p>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">📌</span>
            Post Title
          </label>
          <Input placeholder="Enter post title" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">📂</span>
            Category
          </label>
          <Input placeholder="Enter category" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <span className="text-base">📄</span>
            Post Content
          </label>
          <Textarea placeholder="Enter post content" rows={8} />
        </div>

        <Card className="p-8 border-dashed">
          <div className="flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Upload className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="font-medium text-foreground mb-1">Add Image (Optional)</p>
            <p className="text-sm text-muted-foreground mb-4">Click to upload</p>
            <Button variant="outline" className="gap-2">
              <Upload className="h-4 w-4" />
              Upload Image
            </Button>
          </div>
        </Card>

        <Button className="w-full" size="lg">
          Create Post
        </Button>
      </div>
    </div>
  );
};

export default CreatePost;
