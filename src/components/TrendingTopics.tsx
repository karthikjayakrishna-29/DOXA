import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

const TrendingTopics = () => {
  const navigate = useNavigate();
  
  const topics = [
    "#MachineLearning",
    "#WebDev",
    "#QuantumPhysics",
    "#PlacementPrep",
    "#HistoryRevision",
  ];

  const handleViewAll = () => {
    navigate("/trending");
  };

  const handleTopicClick = (topic: string) => {
    navigate(`/trending?topic=${encodeURIComponent(topic)}`);
  };

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-4 mb-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Trending Topics</h3>
        <button 
          onClick={handleViewAll}
          className="text-sm text-primary hover:underline font-medium transition-colors"
        >
          See all
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic) => (
          <Badge
            key={topic}
            variant="secondary"
            onClick={() => handleTopicClick(topic)}
            className="bg-secondary text-secondary-foreground hover:bg-secondary/80 cursor-pointer px-3 py-1.5 rounded-full transition-all hover:scale-105"
          >
            {topic}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default TrendingTopics;