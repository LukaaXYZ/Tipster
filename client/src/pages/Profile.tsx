import { useState } from "react";
import { useRoute } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { TrendingUp, Trophy, Calendar, Settings, Camera, Lock, Bell, LogOut, Trash2 } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const performanceData = [
  { month: "Jan", winRate: 62 },
  { month: "Feb", winRate: 65 },
  { month: "Mar", winRate: 68 },
  { month: "Apr", winRate: 66 },
  { month: "May", winRate: 70 },
  { month: "Jun", winRate: 68 },
];

const recentSlips = [
  { id: "1", title: "Lakers Moneyline", status: "won", odds: 2.4 },
  { id: "2", title: "Premier League Parlay", status: "won", odds: 5.2 },
  { id: "3", title: "NHL Over/Under", status: "lost", odds: 3.1 },
  { id: "4", title: "NBA Spread", status: "won", odds: 2.8 },
];

export default function Profile() {
  const { toast } = useToast();
  const [, params] = useRoute("/profile/:username?");
  const username = params?.username || "ProTipster";
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your settings have been updated successfully",
    });
    setIsSettingsOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <Card>
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <Avatar className="h-24 w-24">
                  <AvatarFallback className="text-3xl bg-primary text-primary-foreground">
                    {username.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h1 className="text-3xl font-bold mb-2" data-testid="text-username">
                        {username}
                      </h1>
                      <Badge variant="secondary">
                        <Trophy className="h-3 w-3 mr-1" />
                        Rank #8
                      </Badge>
                    </div>
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => setIsSettingsOpen(true)}
                      data-testid="button-settings"
                    >
                      <Settings className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="performance" className="space-y-6">
            <TabsList>
              <TabsTrigger value="performance" data-testid="tab-performance">Performance</TabsTrigger>
              <TabsTrigger value="history" data-testid="tab-history">History</TabsTrigger>
            </TabsList>

            <TabsContent value="performance">
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Win Rate Trend</h2>
                  <p className="text-sm text-muted-foreground">Last 6 months performance</p>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="winRate"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--primary))" }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="rounded-lg bg-green-500/10 p-2">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">106</p>
                        <p className="text-sm text-muted-foreground">Wins</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="rounded-lg bg-red-500/10 p-2">
                        <TrendingUp className="h-5 w-5 text-red-600 rotate-180" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">50</p>
                        <p className="text-sm text-muted-foreground">Losses</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="rounded-lg bg-primary/10 p-2">
                        <Calendar className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">8</p>
                        <p className="text-sm text-muted-foreground">Avg per month</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="history">
              <Card>
                <CardHeader>
                  <h2 className="text-xl font-semibold">Recent Slips</h2>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentSlips.map((slip) => (
                      <div key={slip.id} className="flex items-center justify-between p-4 border rounded-md hover-elevate">
                        <div>
                          <h3 className="font-semibold" data-testid={`text-slip-${slip.id}`}>
                            {slip.title}
                          </h3>
                          <p className="text-sm text-muted-foreground">Odds: {slip.odds}x</p>
                        </div>
                        <Badge
                          variant={slip.status === "won" ? "default" : "destructive"}
                          className={slip.status === "won" ? "bg-green-600" : ""}
                        >
                          {slip.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />

      {/* Settings Dialog */}
      <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-settings">
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-6 pt-4">
            {/* Profile Settings */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Camera className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold">Profile</h3>
              </div>
              
              <div className="space-y-3 pl-7">
                <div className="space-y-2">
                  <Label htmlFor="settings-username">Username</Label>
                  <Input
                    id="settings-username"
                    defaultValue={username}
                    data-testid="input-settings-username"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="settings-email">Email</Label>
                  <Input
                    id="settings-email"
                    type="email"
                    placeholder="your.email@example.com"
                    data-testid="input-settings-email"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="settings-bio">Bio</Label>
                  <Input
                    id="settings-bio"
                    placeholder="Tell us about yourself"
                    data-testid="input-settings-bio"
                  />
                </div>
                
                <Button variant="outline" size="sm" data-testid="button-change-avatar">
                  <Camera className="h-4 w-4 mr-2" />
                  Change Profile Picture
                </Button>
              </div>
            </div>

            <Separator />

            {/* Security Settings */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Lock className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold">Security</h3>
              </div>
              
              <div className="space-y-3 pl-7">
                <div className="space-y-2">
                  <Label htmlFor="settings-current-password">Current Password</Label>
                  <Input
                    id="settings-current-password"
                    type="password"
                    placeholder="••••••••"
                    data-testid="input-current-password"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="settings-new-password">New Password</Label>
                  <Input
                    id="settings-new-password"
                    type="password"
                    placeholder="••••••••"
                    data-testid="input-new-password"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="settings-confirm-password">Confirm New Password</Label>
                  <Input
                    id="settings-confirm-password"
                    type="password"
                    placeholder="••••••••"
                    data-testid="input-confirm-password"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Notification Settings */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <h3 className="text-lg font-semibold">Notifications</h3>
              </div>
              
              <div className="space-y-4 pl-7">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="email-notifications">Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive updates about your slips and earnings
                    </p>
                  </div>
                  <Switch
                    id="email-notifications"
                    checked={emailNotifications}
                    onCheckedChange={setEmailNotifications}
                    data-testid="switch-email-notifications"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="push-notifications">Push Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Get notified when someone purchases your slips
                    </p>
                  </div>
                  <Switch
                    id="push-notifications"
                    checked={pushNotifications}
                    onCheckedChange={setPushNotifications}
                    data-testid="switch-push-notifications"
                  />
                </div>
              </div>
            </div>

            <Separator />

            {/* Account Actions */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Account</h3>
              
              <div className="space-y-3 pl-7">
                <Button variant="outline" className="w-full justify-start" data-testid="button-logout">
                  <LogOut className="h-4 w-4 mr-2" />
                  Log Out
                </Button>
                
                <Button variant="destructive" className="w-full justify-start" data-testid="button-delete-account">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Account
                </Button>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setIsSettingsOpen(false)} data-testid="button-cancel-settings">
                Cancel
              </Button>
              <Button onClick={handleSaveSettings} data-testid="button-save-settings">
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
