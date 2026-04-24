import { useState } from "react";
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Send, 
  Heart, 
  MessageCircle,
  Megaphone,
  Calendar,
  Gift,
  Users
} from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useAppData } from '@/contexts/AppDataContext';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

type PostType = 'announcement' | 'menu_update' | 'offer' | 'holiday';

const typeConfig = {
  announcement: { icon: Megaphone, color: 'bg-primary/10 text-primary', label: 'Announcement' },
  menu_update: { icon: Plus, color: 'bg-success/10 text-success', label: 'Menu Update' },
  offer: { icon: Gift, color: 'bg-accent/10 text-accent', label: 'Special Offer' },
  holiday: { icon: Calendar, color: 'bg-muted text-muted-foreground', label: 'Holiday' },
};

const Community = () => {
  const { user } = useAuth();
  const { communityPosts, addCommunityPost } = useAppData();
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [selectedType, setSelectedType] = useState<PostType>('announcement');
  const isManager = user?.role === 'mess_manager';

  const handlePost = () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) {
      toast.error('Please fill in both title and content');
      return;
    }

    addCommunityPost({
      messId: '1', // Manager's mess ID
      messName: user?.name || 'Your Mess',
      messAvatar: user?.name?.substring(0, 2).toUpperCase() || 'YM',
      type: selectedType,
      title: newPostTitle.trim(),
      content: newPostContent.trim(),
    });

    setNewPostTitle('');
    setNewPostContent('');
    toast.success('Post published successfully!', {
      description: 'Your customers will see this in their notifications.',
    });
  };

  // Calculate engagement stats
  const totalPosts = communityPosts.length;
  const totalLikes = communityPosts.reduce((sum, p) => sum + p.likes, 0);
  const totalComments = communityPosts.reduce((sum, p) => sum + p.comments, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6 pb-20 lg:pb-0">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Community</h1>
            <p className="text-muted-foreground">
              {isManager ? 'Engage with your customers' : 'Updates from messes'}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="h-4 w-4" />
              <span>2,847 followers</span>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Posts', value: totalPosts.toString() },
            { label: 'Total Likes', value: totalLikes.toString() },
            { label: 'Comments', value: totalComments.toString() },
            { label: 'Active Today', value: '89' },
          ].map((stat) => (
            <Card key={stat.label} className="shadow-soft">
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Create Post - Only for Mess Managers */}
        {isManager && (
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle className="text-lg">Create Post</CardTitle>
              <CardDescription>Share updates with your customers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2 flex-wrap">
                {(Object.entries(typeConfig) as [PostType, typeof typeConfig[PostType]][]).map(([key, config]) => (
                  <Button 
                    key={key} 
                    variant={selectedType === key ? 'default' : 'outline'} 
                    size="sm" 
                    className={cn(
                      "gap-2",
                      selectedType === key && 'gradient-primary text-primary-foreground'
                    )}
                    onClick={() => setSelectedType(key)}
                  >
                    <config.icon className="h-4 w-4" />
                    {config.label}
                  </Button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Post title..."
                value={newPostTitle}
                onChange={(e) => setNewPostTitle(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Textarea
                placeholder="What would you like to share with your customers?"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                rows={3}
              />
              <div className="flex justify-end">
                <Button 
                  className="gradient-primary text-primary-foreground gap-2"
                  onClick={handlePost}
                  disabled={!newPostTitle.trim() || !newPostContent.trim()}
                >
                  <Send className="h-4 w-4" />
                  Post Update
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Posts Feed */}
        <div className="space-y-4">
          {communityPosts.map((post) => {
            const config = typeConfig[post.type];
            return (
              <Card key={post.id} className="shadow-soft">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {post.messAvatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-semibold">{post.messName}</span>
                        <Badge className={config.color}>
                          {config.label}
                        </Badge>
                        <span className="text-sm text-muted-foreground">• {post.date}</span>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
                      <p className="text-muted-foreground">{post.content}</p>
                      <div className="flex items-center gap-6 mt-4">
                        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                          <Heart className="h-4 w-4" />
                          {post.likes}
                        </button>
                        <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                          <MessageCircle className="h-4 w-4" />
                          {post.comments}
                        </button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Community;
