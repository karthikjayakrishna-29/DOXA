import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2 } from "lucide-react";

 interface Comment {
  id: number;
  text: string;
}

interface PostWithCommentsProps {
  initialComments?: Comment[];
  onAddComment?: (comment: Comment) => void; // 👈 callback from parent
}

const PostWithComments = ({
  initialComments = [],
  onAddComment,
}: PostWithCommentsProps) => {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState("");

  const handleAddComment = () => {
    if (newComment.trim() === "") return;

    const comment: Comment = {
      id: comments.length + 1,
      text: newComment.trim(),
    };

    // update local + parent
    setComments((prev) => [...prev, comment]);
    onAddComment?.(comment); // 👈 notify parent
    setNewComment("");
  };

  return (   <div className="mt-4 border-t pt-3">
      <h3 className="text-sm font-semibold mb-2 text-muted-foreground">
        Comments ({comments.length})
      </h3>

      <div className="space-y-2 mb-3">
        {comments.length === 0 ? (
          <p className="text-xs text-gray-500">No comments yet.</p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="text-sm bg-gray-100 p-2 rounded-lg text-gray-800"
            >
              {comment.text}
              
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2">
        <Input
          placeholder="Write a comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <Button  onClick={handleAddComment} variant="default">
          Post
        </Button>
      </div>
    </div>
  );
};

export default PostWithComments;

