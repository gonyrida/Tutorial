import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { Footer } from "@/components/Footer";
import { 
  User, 
  Bookmark, 
  History, 
  Settings as SettingsIcon, 
  Upload, 
  Trash2, 
  Edit,
  Save,
  X,
  Camera
} from "lucide-react";

interface Bookmark {
  id: string;
  title: string;
  description: string;
  type: string;
  category: string;
  link: string;
  created_at: string;
}

interface HistoryItem {
  id: string;
  title: string;
  description: string;
  type: string;
  category: string;
  link: string;
  viewed_at: string;
}

export const SettingsPage = () => {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState({
    displayName: "",
    bio: "",
    avatar: ""
  });
  const [editingProfile, setEditingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [selectedAvatarFile, setSelectedAvatarFile] = useState<File | null>(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState<string>("");
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      // Fetch bookmarks
      const { data: bookmarkData } = await supabase
        .from("bookmarks")
        .select("*")
        .eq("user_id", user?.id)
        .order("created_at", { ascending: false });

      // Fetch history
      const { data: historyData } = await supabase
        .from("user_history")
        .select("*")
        .eq("user_id", user?.id)
        .order("viewed_at", { ascending: false });

      setBookmarks(bookmarkData || []);
      setHistory(historyData || []);
      
      // Set profile data
      setProfileData({
        displayName: user?.user_metadata?.full_name || "",
        bio: user?.user_metadata?.bio || "",
        avatar: user?.user_metadata?.avatar_url || ""
      });
    } catch (error) {
      console.error("Error fetching user data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async () => {
    if (!user) return;
    setSavingProfile(true);
    try {
      let finalAvatarUrl = profileData.avatar;

      // If user selected a new image, upload it now
      if (selectedAvatarFile) {
        setUploadingAvatar(true);
        const file = selectedAvatarFile;
        const fileExt = file.name.split('.').pop();
        const fileName = `${user.id}/${Date.now()}.${fileExt}`;
        const { error: uploadError } = await supabase.storage
          .from('avatars')
          .upload(fileName, file, {
            cacheControl: '3600',
            upsert: true,
            contentType: file.type,
          });
        if (uploadError) throw uploadError;

        const { data: publicData } = supabase.storage
          .from('avatars')
          .getPublicUrl(fileName);
        finalAvatarUrl = publicData.publicUrl;
      }

      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: profileData.displayName,
          bio: profileData.bio,
          avatar_url: finalAvatarUrl,
        }
      });
      if (error) throw error;

      // Update local state
      setProfileData(prev => ({ ...prev, avatar: finalAvatarUrl }));
      setSelectedAvatarFile(null);
      if (avatarPreviewUrl) {
        URL.revokeObjectURL(avatarPreviewUrl);
        setAvatarPreviewUrl("");
      }

      toast({
        title: "Profile updated!",
        description: "Your profile has been successfully updated.",
      });

      setEditingProfile(false);
    } catch (error: any) {
      console.error("Profile update error:", error);
      toast({
        title: "Update failed",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploadingAvatar(false);
      setSavingProfile(false);
    }
  };

  const handleRemoveBookmark = async (bookmarkId: string) => {
    try {
      await supabase
        .from("bookmarks")
        .delete()
        .eq("id", bookmarkId);

      setBookmarks(prev => prev.filter(b => b.id !== bookmarkId));
      toast({
        title: "Bookmark removed",
        description: "The bookmark has been removed from your collection.",
      });
    } catch (error) {
      console.error("Error removing bookmark:", error);
      toast({
        title: "Error",
        description: "Failed to remove bookmark.",
        variant: "destructive",
      });
    }
  };

  const handleClearHistory = async () => {
    try {
      await supabase
        .from("user_history")
        .delete()
        .eq("user_id", user?.id);

      setHistory([]);
      toast({
        title: "History cleared",
        description: "Your viewing history has been cleared.",
      });
    } catch (error) {
      console.error("Error clearing history:", error);
      toast({
        title: "Error",
        description: "Failed to clear history.",
        variant: "destructive",
      });
    }
  };

  const handleAvatarUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please select an image file.",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please select an image smaller than 5MB.",
        variant: "destructive",
      });
      return;
    }

    // Set preview immediately and store file for later upload on Save
    const preview = URL.createObjectURL(file);
    if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl);
    setAvatarPreviewUrl(preview);
    setSelectedAvatarFile(file);
    setProfileData(prev => ({ ...prev, avatar: preview }));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="text-muted-foreground mt-4">Loading settings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center">
              <SettingsIcon className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
            Settings
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Manage your account, bookmarks, and viewing history
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="profile" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Account & Profile
              </TabsTrigger>
              <TabsTrigger value="bookmarks" className="flex items-center gap-2">
                <Bookmark className="w-4 h-4" />
                Bookmarks
              </TabsTrigger>
              <TabsTrigger value="history" className="flex items-center gap-2">
                <History className="w-4 h-4" />
                History
              </TabsTrigger>
            </TabsList>

            {/* Account & Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Profile Information
                  </CardTitle>
                  <CardDescription>
                    Update your personal information and preferences.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <Avatar className="w-20 h-20">
                        <AvatarImage src={profileData.avatar} />
                        <AvatarFallback className="text-lg">
                          {profileData.displayName.charAt(0).toUpperCase() || user?.email?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <label 
                        htmlFor="avatar-upload" 
                        className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/80 transition-colors"
                        title="Upload avatar"
                      >
                        <Camera className="w-4 h-4 text-primary-foreground" />
                      </label>
                      <input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarUpload}
                        className="hidden"
                        disabled={uploadingAvatar}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">
                        {profileData.displayName || "No display name set"}
                      </h3>
                      <p className="text-muted-foreground">{user?.email}</p>
                      {(uploadingAvatar || savingProfile) && (
                        <p className="text-sm text-muted-foreground">Saving avatar...</p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="displayName">Display Name</Label>
                      <Input
                        id="displayName"
                        value={profileData.displayName}
                        onChange={(e) => setProfileData(prev => ({ ...prev, displayName: e.target.value }))}
                        placeholder="Enter your display name"
                        disabled={!editingProfile}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={profileData.bio}
                        onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                        placeholder="Tell us about yourself..."
                        rows={3}
                        disabled={!editingProfile}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="avatar">Avatar URL</Label>
                      <Input
                        id="avatar"
                        value={profileData.avatar}
                        onChange={(e) => setProfileData(prev => ({ ...prev, avatar: e.target.value }))}
                        placeholder="https://example.com/avatar.jpg"
                        disabled={!editingProfile}
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {editingProfile ? (
                      <>
                        <Button onClick={handleProfileUpdate} className="flex items-center gap-2">
                          <Save className="w-4 h-4" />
                          Save Changes
                        </Button>
                        <Button 
                          variant="outline" 
                          onClick={() => setEditingProfile(false)}
                          className="flex items-center gap-2"
                        >
                          <X className="w-4 h-4" />
                          Cancel
                        </Button>
                      </>
                    ) : (
                      <Button onClick={() => setEditingProfile(true)} className="flex items-center gap-2">
                        <Edit className="w-4 h-4" />
                        Edit Profile
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Bookmarks Tab */}
            <TabsContent value="bookmarks" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bookmark className="w-5 h-5" />
                    Saved Resources
                  </CardTitle>
                  <CardDescription>
                    Manage your bookmarked resources and organize them into collections.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {bookmarks.length === 0 ? (
                    <div className="text-center py-8">
                      <Bookmark className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No bookmarks yet</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Start bookmarking resources to see them here.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {bookmarks.map((bookmark) => (
                        <div key={bookmark.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex-1">
                            <h4 className="font-medium">{bookmark.title}</h4>
                            <p className="text-sm text-muted-foreground">{bookmark.description}</p>
                            <div className="flex gap-2 mt-2">
                              <Badge variant="outline">{bookmark.type}</Badge>
                              <Badge variant="secondary">{bookmark.category}</Badge>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" asChild>
                              <a href={bookmark.link} target="_blank" rel="noopener noreferrer">
                                View
                              </a>
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => handleRemoveBookmark(bookmark.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="history" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <History className="w-5 h-5" />
                        Recently Viewed
                      </CardTitle>
                      <CardDescription>
                        Your recently viewed resources and learning history.
                      </CardDescription>
                    </div>
                    {history.length > 0 && (
                      <Button variant="outline" onClick={handleClearHistory}>
                        Clear History
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  {history.length === 0 ? (
                    <div className="text-center py-8">
                      <History className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">No viewing history</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Start exploring resources to build your history.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {history.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex-1">
                            <h4 className="font-medium">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                            <div className="flex gap-2 mt-2">
                              <Badge variant="outline">{item.type}</Badge>
                              <Badge variant="secondary">{item.category}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                              Viewed {new Date(item.viewed_at).toLocaleDateString()}
                            </p>
                          </div>
                          <Button variant="outline" size="sm" asChild>
                            <a href={item.link} target="_blank" rel="noopener noreferrer">
                              View Again
                            </a>
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};
