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
  Apple,
  Target,
  Shield,
  Activity,
  Brain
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
    id: 'warrior_initiation',
    name: 'Warrior Initiation',
    description: 'New to primal nutrition? Begin your transformation here!',
    icon: HelpCircle,
    iconBg: 'bg-primary/10',
    iconColor: 'text-primary',
    posts: '1.2k',
    lastActivity: '2h ago'
  },
  {
    id: 'primal_feast',
    name: 'Primal Feast Hall',
    description: 'Share ancestral recipes and ketogenic meal strategies',
    icon: Utensils,
    iconBg: 'bg-secondary/10',
    iconColor: 'text-secondary',
    posts: '856',
    lastActivity: '45m ago'
  },
  {
    id: 'victory_stories',
    name: 'Victory Chronicles',
    description: 'Celebrate metabolic transformations and health victories',
    icon: Trophy,
    iconBg: 'bg-accent/10',
    iconColor: 'text-accent',
    posts: '423',
    lastActivity: '1h ago'
  },
  {
    id: 'metabolic_science',
    name: 'Metabolic Wisdom',
    description: 'Deep discussions on ketosis, autophagy, and metabolic flexibility',
    icon: Brain,
    iconBg: 'bg-indigo-100 dark:bg-indigo-900/20',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
    posts: '612',
    lastActivity: '3h ago'
  }
];

const mockChallenges = [
  {
    id: '1',
    name: 'Warrior\'s Ketosis Quest',
    participants: 2156,
    progress: 40,
    daysRemaining: 12,
    color: 'primary'
  },
  {
    id: '2',
    name: 'Brotherhood Fasting Challenge',
    participants: 1832,
    progress: 65,
    daysRemaining: 8,
    color: 'secondary'
  },
  {
    id: '3',
    name: 'Metabolic Flexibility Training',
    participants: 987,
    progress: 30,
    daysRemaining: 21,
    color: 'accent'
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
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex items-center mb-4">
            <Users className="text-primary mr-3 h-8 w-8" />
            <div>
              <h1 className="text-4xl font-bold text-foreground">Warrior Brotherhood</h1>
              <Badge variant="secondary" className="bg-primary/10 text-primary mt-1">
                Primal Nutrition Community
              </Badge>
            </div>
          </div>
          <p className="text-lg text-muted-foreground">
            Connect with fellow warriors mastering ancestral nutrition principles. Share victories, 
            seek wisdom, and forge bonds in the pursuit of optimal metabolic health.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Brotherhood Forums */}
            <Card className="bg-card border-border">
              <div className="p-6 border-b border-border">
                <h3 className="font-semibold text-foreground flex items-center">
                  <MessageSquare className="mr-2 h-5 w-5 text-primary" />
                  Brotherhood Forums
                </h3>
              </div>
              <CardContent className="p-6 space-y-4">
                {forumCategories.map((category) => (
                  <div
                    key={category.id}
                    className="flex items-center justify-between p-4 hover:bg-primary/5 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-primary/20"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 ${category.iconBg} rounded-lg flex items-center justify-center`}>
                        <category.icon className={`${category.iconColor} h-5 w-5`} />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{category.name}</h4>
                        <p className="text-sm text-muted-foreground">{category.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{category.posts} posts</p>
                      <p className="text-xs text-muted-foreground">{category.lastActivity}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Warrior Discussions */}
            <Card className="bg-card border-border">
              <div className="p-6 border-b border-border">
                <h3 className="font-semibold text-foreground flex items-center">
                  <Flame className="mr-2 h-5 w-5 text-primary" />
                  Latest Warrior Discussions
                </h3>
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
                    <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">The brotherhood awaits</h3>
                    <p className="text-muted-foreground">Be the first warrior to share your journey!</p>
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
            {/* Brotherhood Stats */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground flex items-center">
                  <Users className="mr-2 h-5 w-5 text-primary" />
                  Brotherhood Stats
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Total Warriors</span>
                    <span className="font-medium text-foreground">12,847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Active Now</span>
                    <span className="font-medium text-primary">234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Victory Posts Today</span>
                    <span className="font-medium text-accent">89</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Ketosis Streaks</span>
                    <span className="font-medium text-secondary">1,453</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Warrior Challenges */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground flex items-center">
                  <Target className="mr-2 h-5 w-5 text-primary" />
                  Warrior Challenges
                </h3>
                <div className="space-y-3">
                  {mockChallenges.map((challenge) => (
                    <div key={challenge.id} className={`p-3 bg-primary/5 border border-primary/20 rounded-lg hover:bg-primary/10 transition-colors`}>
                      <h4 className="font-medium text-sm mb-1 text-foreground">{challenge.name}</h4>
                      <p className="text-xs text-muted-foreground mb-2">
                        {challenge.participants.toLocaleString()} warriors joined
                      </p>
                      <Progress value={challenge.progress} className="h-1 mb-1" />
                      <p className="text-xs text-primary">
                        {challenge.daysRemaining ? `${challenge.daysRemaining} days remaining` : 'Ongoing conquest'}
                      </p>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4 bg-primary hover:bg-primary/90">
                  Join the Brotherhood Challenge
                </Button>
              </CardContent>
            </Card>

            {/* Warrior Leaderboard */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground flex items-center">
                  <Trophy className="mr-2 h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                  Elite Warrior Council
                </h3>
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
                        <p className="text-sm font-medium text-foreground">{contributor.name}</p>
                        <p className="text-xs text-muted-foreground">{contributor.points} warrior points</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Brotherhood Actions */}
            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 text-foreground flex items-center">
                  <Flame className="mr-2 h-5 w-5 text-primary" />
                  Brotherhood Actions
                </h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start text-foreground hover:bg-primary/5 hover:border-primary/30">
                    <MessageSquare className="mr-2 h-4 w-4 text-primary" />
                    Start Warrior Discussion
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-foreground hover:bg-secondary/5 hover:border-secondary/30">
                    <Users className="mr-2 h-4 w-4 text-secondary" />
                    Find Brotherhood Mentor
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-foreground hover:bg-accent/5 hover:border-accent/30">
                    <TrendingUp className="mr-2 h-4 w-4 text-accent" />
                    Share Victory Story
                  </Button>
                  <Button variant="outline" className="w-full justify-start text-foreground hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:border-indigo-300 dark:hover:border-indigo-700">
                    <Apple className="mr-2 h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    Share Primal Recipe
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
