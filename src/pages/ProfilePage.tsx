import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  User,
  Phone,
  Mail,
  Calendar,
  Trophy,
  Flame,
  Star,
  Settings,
  TrendingUp
} from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user, userProfile, updateProfile } = useAuthStore();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    username: '',
    dateOfBirth: '',
    contactInfo: '',
    class: '',
    year: '',
    university: ''
  });

  useEffect(() => {
    if (userProfile) {
      setEditForm({
        name: userProfile.name,
        username: userProfile.username,
        dateOfBirth: userProfile.dateOfBirth,
        contactInfo: userProfile.contactInfo,
        class: userProfile.class || '',
        year: userProfile.year || '',
        university: userProfile.university || ''
      });
    }
  }, [userProfile]);

  const handleSaveProfile = async () => {
    try {
      updateProfile({
        name: editForm.name,
        username: editForm.username,
        dateOfBirth: editForm.dateOfBirth,
        contactInfo: editForm.contactInfo,
        class: editForm.class,
        year: editForm.year,
        university: editForm.university
      });
      setIsEditing(false);
      toast({
        title: "Profile Updated",
        description: "Your profile has been successfully updated.",
      });
    } catch (error) {
      toast({
        title: "Update Failed",
        description: "Failed to update profile. Please try again.",
        variant: "destructive"
      });
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (!userProfile) {
    return (
      <div className="container mx-auto p-6">
        <Card>
          <CardHeader>
            <CardTitle>Profile Not Found</CardTitle>
            <CardDescription>
              Unable to load your profile. Please try refreshing the page.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Profile Header */}
      <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-0 shadow-lg">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <Avatar className="h-24 w-24 border-4 border-primary/20">
              <AvatarImage src="" />
              <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                {getInitials(userProfile.name)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">{userProfile.name}</h1>
                <p className="text-lg text-muted-foreground flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {user?.email}
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Badge variant="secondary" className="px-4 py-2 text-lg">
                  <Trophy className="h-4 w-4 mr-2" />
                  Level {userProfile.level}
                </Badge>
                <Badge variant="outline" className="px-4 py-2 text-lg">
                  <Star className="h-4 w-4 mr-2" />
                  {userProfile.points} Points
                </Badge>
                <Badge variant="outline" className="px-4 py-2 text-lg">
                  <Flame className="h-4 w-4 mr-2" />
                  {userProfile.streak} Day Streak
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Profile Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="stats">Statistics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Personal Information */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>Your basic profile information</CardDescription>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setIsEditing(!isEditing)}
                  className="flex items-center gap-2"
                >
                  <Settings className="h-4 w-4" />
                  {isEditing ? 'Cancel' : 'Edit'}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {!isEditing ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Full Name
                  </Label>
                  <p className="text-lg">{userProfile.name}</p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Username
                  </Label>
                  <p className="text-lg">{userProfile.username || 'Not provided'}</p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Date of Birth
                  </Label>
                  <p className="text-lg">
                    {userProfile.dateOfBirth ? new Date(userProfile.dateOfBirth).toLocaleDateString() : 'Not provided'}
                  </p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Contact
                  </Label>
                  <p className="text-lg">
                    {userProfile.contactInfo && userProfile.contactInfo !== user?.email
                      ? userProfile.contactInfo
                      : 'Not provided'
                    }
                  </p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </Label>
                  <p className="text-lg">{user?.email}</p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Class
                  </Label>
                  <p className="text-lg">{userProfile.class || 'Not provided'}</p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Year
                  </Label>
                  <p className="text-lg">{userProfile.year || 'Not provided'}</p>
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    University
                  </Label>
                  <p className="text-lg">{userProfile.university || 'Not provided'}</p>
                </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      value={editForm.username}
                      onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input
                      id="dob"
                      type="date"
                      value={editForm.dateOfBirth}
                      onChange={(e) => setEditForm({ ...editForm, dateOfBirth: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact">Contact</Label>
                    <Input
                      id="contact"
                      value={editForm.contactInfo}
                      onChange={(e) => setEditForm({ ...editForm, contactInfo: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="class">Class</Label>
                    <Input
                      id="class"
                      value={editForm.class}
                      onChange={(e) => setEditForm({ ...editForm, class: e.target.value })}
                      placeholder="e.g., Computer Science, Mathematics"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Year</Label>
                    <Input
                      id="year"
                      value={editForm.year}
                      onChange={(e) => setEditForm({ ...editForm, year: e.target.value })}
                      placeholder="e.g., 1st Year, 2nd Year"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="university">University</Label>
                    <Input
                      id="university"
                      value={editForm.university}
                      onChange={(e) => setEditForm({ ...editForm, university: e.target.value })}
                      placeholder="e.g., University of Delhi"
                    />
                  </div>
                  <div className="md:col-span-2 flex gap-4">
                    <Button onClick={handleSaveProfile} className="flex-1">
                      Save Changes
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Statistics Tab */}
        <TabsContent value="stats" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Learning Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Current Level</span>
                  <Badge variant="default">{userProfile.level}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span>Total Points</span>
                  <span className="font-semibold">{userProfile.points}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Points to Next Level</span>
                  <span className="font-semibold">{100 - (userProfile.points % 100)}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flame className="h-5 w-5" />
                  Streak Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Current Streak</span>
                  <span className="font-semibold text-primary">{userProfile.streak} days</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Last Study Date</span>
                  <span className="font-semibold">
                    {userProfile.lastStudyDate
                      ? new Date(userProfile.lastStudyDate).toLocaleDateString()
                      : 'Not yet'
                    }
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Manage your account preferences and settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Learning Preferences</h4>
                  <div className="space-y-2">
                    {userProfile.learningPreferences && userProfile.learningPreferences.length > 0 ? (
                      <div>
                        <Label>Selected Subjects</Label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {userProfile.learningPreferences.map((subject, index) => (
                            <Badge key={index} variant="secondary">{subject}</Badge>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="text-muted-foreground">No learning preferences set yet.</p>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Account Information</h4>
                  <p className="text-sm text-muted-foreground">
                    Email: {user?.email}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Account created with Firebase Authentication
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProfilePage;
