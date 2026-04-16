import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  Trophy, 
  Users, 
  Calendar, 
  Target,
  CheckCircle2,
  Flame,
  Star,
  Zap,
  TrendingUp,
  Award,
  Share2,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useApp } from '@/context/AppContext';

// Navigation
function ChallengesNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 py-4 bg-[#070A12]/90 backdrop-blur-md border-b border-slate-800">
      <div className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-400 flex items-center justify-center">
            <Activity className="w-5 h-5 text-slate-900" />
          </div>
          <span className="text-lg font-bold text-white font-['Space_Grotesk']">AI Fitness Coach</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/dashboard" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Dashboard</Link>
          <Link to="/workouts" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Workouts</Link>
          <Link to="/exercises" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Exercises</Link>
          <Link to="/challenges" className="text-sm text-cyan-400 font-medium">Challenges</Link>
          <Link to="/nutrition" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Nutrition</Link>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
            <span className="text-slate-900 font-bold text-sm">JD</span>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Challenge Card Component
function ChallengeCard({ 
  challenge, 
  onJoin 
}: { 
  challenge: {
    id: string;
    name: string;
    description: string;
    duration: string;
    participants: number;
    joined: boolean;
    progress: number;
    reward: string;
  };
  onJoin: (id: string) => void;
}) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <Card className="bg-[#0D1220] border-slate-800 hover:border-cyan-400/30 transition-all">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-400/20 to-cyan-600/10 flex items-center justify-center">
            <Trophy className="w-7 h-7 text-cyan-400" />
          </div>
          {challenge.joined && (
            <Badge className="bg-green-400/20 text-green-400">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Joined
            </Badge>
          )}
        </div>

        <h3 className="text-white font-semibold text-lg mb-2">{challenge.name}</h3>
        <p className="text-slate-400 text-sm mb-4">{challenge.description}</p>

        <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {challenge.duration}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            {challenge.participants.toLocaleString()} joined
          </span>
        </div>

        {challenge.joined && challenge.progress > 0 && (
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-slate-400">Progress</span>
              <span className="text-cyan-400">{challenge.progress}%</span>
            </div>
            <Progress value={challenge.progress} className="h-2 bg-slate-800" />
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-slate-400">{challenge.reward}</span>
          </div>
          
          <Dialog open={showDetails} onOpenChange={setShowDetails}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300">
                Details
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#0D1220] border-slate-800 max-w-lg">
              <DialogHeader>
                <DialogTitle className="text-white text-xl">{challenge.name}</DialogTitle>
              </DialogHeader>
              
              <div className="mt-4">
                <div className="aspect-video bg-gradient-to-br from-cyan-400/20 to-cyan-600/10 rounded-xl flex items-center justify-center mb-6">
                  <Trophy className="w-16 h-16 text-cyan-400" />
                </div>

                <p className="text-slate-300 mb-6">{challenge.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-slate-800/50">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                      <Calendar className="w-4 h-4" />
                      Duration
                    </div>
                    <div className="text-white font-semibold">{challenge.duration}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-800/50">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                      <Users className="w-4 h-4" />
                      Participants
                    </div>
                    <div className="text-white font-semibold">{challenge.participants.toLocaleString()}</div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-yellow-400/10 border border-yellow-400/30 mb-6">
                  <div className="flex items-center gap-2 text-yellow-400 mb-2">
                    <Award className="w-5 h-5" />
                    <span className="font-semibold">Reward</span>
                  </div>
                  <p className="text-slate-300">{challenge.reward}</p>
                </div>

                {challenge.joined ? (
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Your Progress</span>
                      <span className="text-cyan-400">{challenge.progress}%</span>
                    </div>
                    <Progress value={challenge.progress} className="h-3 bg-slate-800" />
                    <Button className="w-full bg-green-400/20 text-green-400 hover:bg-green-400/30" disabled>
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Already Joined
                    </Button>
                  </div>
                ) : (
                  <Button 
                    className="w-full bg-cyan-400 text-slate-900 hover:bg-cyan-300"
                    onClick={() => {
                      onJoin(challenge.id);
                      setShowDetails(false);
                    }}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Join Challenge
                  </Button>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {!challenge.joined && (
          <Button 
            className="w-full mt-4 bg-cyan-400 text-slate-900 hover:bg-cyan-300"
            onClick={() => onJoin(challenge.id)}
          >
            <Zap className="w-4 h-4 mr-2" />
            Join Challenge
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export default function Challenges() {
  const { challenges, joinChallenge } = useApp();

  const activeChallenges = challenges.filter(c => c.joined);
  const availableChallenges = challenges.filter(c => !c.joined);

  const userStats = {
    challengesCompleted: 12,
    totalPoints: 2840,
    rank: '#42',
    streak: 5,
  };

  return (
    <div className="min-h-screen bg-[#070A12]">
      <ChallengesNav />
      
      <main className="pt-24 pb-12 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 font-['Space_Grotesk']">
                Challenges
              </h1>
              <p className="text-slate-400">
                Join challenges, compete with others, and earn rewards
              </p>
            </div>
            <div className="flex gap-3 mt-4 lg:mt-0">
              <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800">
                <Share2 className="w-4 h-4 mr-2" />
                Invite Friends
              </Button>
            </div>
          </div>

          {/* User Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Completed', value: userStats.challengesCompleted, icon: <Trophy className="w-5 h-5" />, color: 'from-yellow-400 to-yellow-600' },
              { label: 'Total Points', value: userStats.totalPoints.toLocaleString(), icon: <Star className="w-5 h-5" />, color: 'from-cyan-400 to-cyan-600' },
              { label: 'Global Rank', value: userStats.rank, icon: <TrendingUp className="w-5 h-5" />, color: 'from-purple-400 to-purple-600' },
              { label: 'Streak', value: `${userStats.streak} days`, icon: <Flame className="w-5 h-5" />, color: 'from-orange-400 to-orange-600' },
            ].map((stat, i) => (
              <Card key={i} className="bg-[#0D1220] border-slate-800">
                <CardContent className="p-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                    <span className="text-slate-900">{stat.icon}</span>
                  </div>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="active" className="w-full">
            <TabsList className="bg-[#0D1220] border border-slate-800 mb-6">
              <TabsTrigger value="active" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-slate-900">
                My Challenges ({activeChallenges.length})
              </TabsTrigger>
              <TabsTrigger value="available" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-slate-900">
                Available ({availableChallenges.length})
              </TabsTrigger>
              <TabsTrigger value="completed" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-slate-900">
                Completed
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active">
              {activeChallenges.length === 0 ? (
                <div className="text-center py-16">
                  <Target className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                  <h3 className="text-white text-xl font-semibold mb-2">No active challenges</h3>
                  <p className="text-slate-400 mb-4">Join a challenge to start tracking your progress</p>
                  <Button className="bg-cyan-400 text-slate-900 hover:bg-cyan-300">
                    Browse Challenges
                  </Button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeChallenges.map((challenge) => (
                    <ChallengeCard 
                      key={challenge.id} 
                      challenge={challenge} 
                      onJoin={joinChallenge}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="available">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableChallenges.map((challenge) => (
                  <ChallengeCard 
                    key={challenge.id} 
                    challenge={challenge} 
                    onJoin={joinChallenge}
                  />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="completed">
              <div className="text-center py-16">
                <Trophy className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                <h3 className="text-white text-xl font-semibold mb-2">No completed challenges yet</h3>
                <p className="text-slate-400 mb-4">Finish your active challenges to see them here</p>
                <Link to="/workouts">
                  <Button className="bg-cyan-400 text-slate-900 hover:bg-cyan-300">
                    Start Training
                  </Button>
                </Link>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
