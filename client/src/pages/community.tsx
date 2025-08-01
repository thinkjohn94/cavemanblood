import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Navigation from "@/components/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { 
  MessageSquare, 
  Users, 
  TrendingUp, 
  Heart, 
  Reply,
  HelpCircle,
  Utensils,
  ChartBar,
  Trophy,
  Flame,
  Apple
} from "lucide-react";
import { Link } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CommunityPost {
  id: string;
  userId: string;
  title: string;
  content: string;
  category: string;
  likes: number;
  replies: number;
  createdAt: string;
  user?: {
    firstName?: string;
    email?: string;
    profileImageUrl?: string;
  };
}

const forumCategories = [
  {
    id: 'getting_started',
    name: 'Getting Started',
    description: 'New to first-principles nutrition? Start here!',
    icon: HelpCircle,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    posts: '1.2k',
    lastActivity: '2h ago'
  },
  {
    id: 'meal_ideas',
    name: 'Meal Ideas & Recipes',
    description: 'Share your favorite whole food meals',
    icon: Utensils,
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
    posts: '856',
    lastActivity: '45m ago'
  },
  {
    id: 'progress_results',
    name: 'Progress & Results',
    description: 'Share your transformation stories',
    icon: ChartBar,
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
    posts: '423',
    lastActivity: '1h ago'
  }
];

const mockChallenges = [
  {
    id: '1',
    name: '30-Day Whole Foods Challenge',
    participants: 2156,
    progress: 40,
    daysRemaining: 12,
    color: 'primary'
  },
  {
    id: '2',
    name: 'Protein Target Streak',
    participants: 1832,
    progress: 65,
    daysRemaining: null,
    color: 'secondary'
  }
];

const mockLeaderboard = [
  {
    id: '1',
    name: 'Emma K.',
    points: 47,
    position: 1,
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100'
  },
  {
    id: '2',
    name: 'David L.',
    points: 42,
    position: 2,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100'
  },
  {
    id: '3',
    name: 'Lisa R.',
    points: 38,
    position: 3,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100'
  }
];

export default function Community() {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch community posts
  const { data: communityPosts = [], isLoading } = useQuery({
    queryKey: ["/api/community/posts"],
    queryFn: async () => {
      const response = await fetch("/api/community/posts?limit=10", {
        credentials: "include",
      });
      if (!response.ok) throw new Error('Failed to fetch posts');
      return response.json();
    },
  });

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    return date.toLocaleDateString();
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'getting_started':
        return 'border-primary';
      case 'meal_ideas':
        return 'border-secondary';
      case 'progress_results':
        return 'border-accent';
      default:
        return 'border-gray-300';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Community</h1>
          <p className="text-gray-600">
            Connect with others on their nutrition journey and share your experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Forum Categories */}
            <Card>
              <div className="p-6 border-b border-gray-200">
                <h3 className="font-semibold">Discussion Forums</h3>
              </div>
              <CardContent className="p-6 space-y-4">
                {forumCategories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 ${category.iconBg} rounded-lg flex items-center justify-center`}>
                        <category.icon className={`${category.iconColor} h-5 w-5`} />
                      </div>
                      <div>
                        <h4 className="font-medium">{category.name}</h4>
                        <p className="text-sm text-gray-600">{category.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{category.posts} posts</p>
                      <p className="text-xs text-gray-500">{category.lastActivity}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Posts */}
            <Card>
              <div className="p-6 border-b border-gray-200">
                <h3 className="font-semibold">Recent Posts</h3>
              </div>
              <CardContent className="p-6 space-y-4">
                {isLoading ? (
                  <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
                        <div className="h-3 bg-gray-200 rounded w-full"></div>
                      </div>
                    ))}
                  </div>
                ) : communityPosts.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h3>
                    <p className="text-gray-600">Be the first to start a discussion!</p>
                  </div>
                ) : (
                  communityPosts.map((post: CommunityPost) => (
                    <div key={post.id} className={`border-l-4 ${getCategoryColor(post.category)} pl-4`}>
                      <h4 className="font-medium text-sm mb-1">{post.title}</h4>
                      <p className="text-xs text-gray-600 mb-2">
                        by {post.user?.firstName || post.user?.email?.split('@')[0] || 'Anonymous'} • {formatTimeAgo(post.createdAt)} • {post.category.replace('_', ' ')}
                      </p>
                      <p className="text-sm text-gray-700 mb-2 line-clamp-2">{post.content}</p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span className="flex items-center">
                          <Heart className="h-3 w-3 mr-1" />
                          {post.likes} likes
                        </span>
                        <span className="flex items-center">
                          <Reply className="h-3 w-3 mr-1" />
                          {post.replies} replies
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Community Stats */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Community Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Members</span>
                    <span className="font-medium">12,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Online Now</span>
                    <span className="font-medium">234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Posts Today</span>
                    <span className="font-medium">89</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Active Challenges */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Active Challenges</h3>
                <div className="space-y-3">
                  {mockChallenges.map((challenge) => (
                    <div key={challenge.id} className={`p-3 bg-${challenge.color}/5 rounded-lg`}>
                      <h4 className="font-medium text-sm mb-1">{challenge.name}</h4>
                      <p className="text-xs text-gray-600 mb-2">
                        {challenge.participants.toLocaleString()} participants
                      </p>
                      <Progress value={challenge.progress} className="h-1 mb-1" />
                      <p className="text-xs text-gray-500">
                        {challenge.daysRemaining ? `${challenge.daysRemaining} days remaining` : 'Ongoing'}
                      </p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Join a Challenge
                </Button>
              </CardContent>
            </Card>

            {/* Leaderboard */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">This Week's Top Contributors</h3>
                <div className="space-y-3">
                  {mockLeaderboard.map((contributor) => (
                    <div key={contributor.id} className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        contributor.position === 1 
                          ? 'bg-yellow-100 text-yellow-700' 
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        {contributor.position}
                      </div>
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={contributor.avatar} />
                        <AvatarFallback>{contributor.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{contributor.name}</p>
                        <p className="text-xs text-gray-500">{contributor.points} points</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Start Discussion
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="mr-2 h-4 w-4" />
                    Find Study Buddy
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="mr-2 h-4 w-4" />
                    Share Progress
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
