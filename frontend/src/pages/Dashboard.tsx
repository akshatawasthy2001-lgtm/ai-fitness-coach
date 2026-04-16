import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  Flame, 
  TrendingUp, 
  Calendar, 
  Dumbbell, 
  Trophy,
  ChevronRight,
  Target,
  Clock,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Navigation
function DashboardNav() {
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
          <Link to="/dashboard" className="text-sm text-cyan-400 font-medium">Dashboard</Link>
          <Link to="/workouts" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Workouts</Link>
          <Link to="/exercises" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Exercises</Link>
          <Link to="/challenges" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Challenges</Link>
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

// Mock data for charts
const weeklyVolumeData = [
  { day: 'Mon', volume: 12500 },
  { day: 'Tue', volume: 0 },
  { day: 'Wed', volume: 15200 },
  { day: 'Thu', volume: 0 },
  { day: 'Fri', volume: 18900 },
  { day: 'Sat', volume: 8400 },
  { day: 'Sun', volume: 0 },
];

const muscleGroupData = [
  { name: 'Chest', value: 25, color: '#00F0FF' },
  { name: 'Back', value: 30, color: '#00D4E0' },
  { name: 'Legs', value: 35, color: '#00B8C4' },
  { name: 'Arms', value: 10, color: '#009CA8' },
];

const recentWorkoutsData = [
  { id: 1, name: 'Upper Body Power', date: 'Today', duration: 45, volume: 12500, exercises: 6 },
  { id: 2, name: 'Leg Day', date: 'Yesterday', duration: 55, volume: 15200, exercises: 5 },
  { id: 3, name: 'Push Workout', date: '3 days ago', duration: 40, volume: 11800, exercises: 5 },
  { id: 4, name: 'Pull Workout', date: '4 days ago', duration: 42, volume: 12400, exercises: 6 },
];

export default function Dashboard() {
  const { totalWorkouts, currentStreak, totalVolume } = useApp();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = [
    { 
      title: 'Total Workouts', 
      value: totalWorkouts.toString(), 
      change: '+2 this week', 
      trend: 'up',
      icon: <Dumbbell className="w-5 h-5" />,
      color: 'from-cyan-400 to-cyan-600'
    },
    { 
      title: 'Current Streak', 
      value: `${currentStreak} days`, 
      change: 'Personal best!', 
      trend: 'up',
      icon: <Flame className="w-5 h-5" />,
      color: 'from-orange-400 to-orange-600'
    },
    { 
      title: 'Total Volume', 
      value: `${(totalVolume / 1000).toFixed(1)}k lbs`, 
      change: '+12% vs last week', 
      trend: 'up',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'from-green-400 to-green-600'
    },
    { 
      title: 'Weekly Goal', 
      value: '4/5', 
      change: '1 more to go!', 
      trend: 'neutral',
      icon: <Target className="w-5 h-5" />,
      color: 'from-purple-400 to-purple-600'
    },
  ];

  return (
    <div className="min-h-screen bg-[#070A12]">
      <DashboardNav />
      
      <main className="pt-24 pb-12 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 font-['Space_Grotesk']">
                Welcome back, John! 💪
              </h1>
              <p className="text-slate-400">
                Here's your fitness progress for this week
              </p>
            </div>
            <div className="flex gap-3 mt-4 lg:mt-0">
              <Link to="/workouts">
                <Button className="bg-cyan-400 text-slate-900 hover:bg-cyan-300">
                  <Dumbbell className="w-4 h-4 mr-2" />
                  Start Workout
                </Button>
              </Link>
              <Link to="/challenges">
                <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800">
                  <Trophy className="w-4 h-4 mr-2" />
                  Challenges
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <Card key={i} className="bg-[#0D1220] border-slate-800">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                      <span className="text-slate-900">{stat.icon}</span>
                    </div>
                    <div className={`flex items-center gap-1 text-xs ${
                      stat.trend === 'up' ? 'text-green-400' : 
                      stat.trend === 'down' ? 'text-red-400' : 'text-slate-400'
                    }`}>
                      {stat.trend === 'up' && <ArrowUpRight className="w-3 h-3" />}
                      {stat.trend === 'down' && <ArrowDownRight className="w-3 h-3" />}
                      {stat.change}
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-slate-400">{stat.title}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Weekly Volume Chart */}
            <Card className="lg:col-span-2 bg-[#0D1220] border-slate-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-white text-lg">Weekly Volume</CardTitle>
                <Badge variant="secondary" className="bg-cyan-400/20 text-cyan-400">
                  This Week
                </Badge>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  {mounted && (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyVolumeData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1a2035" />
                        <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                        <YAxis stroke="#64748b" fontSize={12} />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#0D1220', 
                            border: '1px solid #1e293b',
                            borderRadius: '8px'
                          }}
                          labelStyle={{ color: '#94a3b8' }}
                        />
                        <Bar dataKey="volume" fill="#00F0FF" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Muscle Group Distribution */}
            <Card className="bg-[#0D1220] border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-lg">Muscle Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px]">
                  {mounted && (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={muscleGroupData}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {muscleGroupData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#0D1220', 
                            border: '1px solid #1e293b',
                            borderRadius: '8px'
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  )}
                </div>
                <div className="flex flex-wrap gap-2 mt-4 justify-center">
                  {muscleGroupData.map((item, i) => (
                    <div key={i} className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs text-slate-400">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Row */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Workouts */}
            <Card className="bg-[#0D1220] border-slate-800">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-white text-lg">Recent Workouts</CardTitle>
                <Link to="/workouts">
                  <Button variant="ghost" size="sm" className="text-cyan-400 hover:text-cyan-300">
                    View All
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentWorkoutsData.map((workout) => (
                    <div 
                      key={workout.id} 
                      className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-slate-700 hover:border-cyan-400/30 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center">
                          <Dumbbell className="w-6 h-6 text-cyan-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{workout.name}</h4>
                          <div className="flex items-center gap-3 text-sm text-slate-400">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {workout.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {workout.duration} min
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-cyan-400 font-semibold">{(workout.volume / 1000).toFixed(1)}k</div>
                        <div className="text-xs text-slate-500">lbs volume</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Today's Plan & Goals */}
            <Card className="bg-[#0D1220] border-slate-800">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-lg">Today's Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-gradient-to-br from-cyan-400/20 to-cyan-600/10 border border-cyan-400/30">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-white font-semibold">Upper Body Power</h4>
                      <Badge className="bg-cyan-400 text-slate-900">Scheduled</Badge>
                    </div>
                    <p className="text-slate-400 text-sm mb-4">6 exercises • 45 minutes • 12,500 lbs target</p>
                    <Link to="/workouts">
                      <Button className="w-full bg-cyan-400 text-slate-900 hover:bg-cyan-300">
                        Start Workout
                      </Button>
                    </Link>
                  </div>

                  <div>
                    <h4 className="text-white font-medium mb-3">Weekly Goals</h4>
                    <div className="space-y-3">
                      {[
                        { label: 'Workouts', current: 4, target: 5 },
                        { label: 'Cardio Minutes', current: 120, target: 150 },
                        { label: 'Protein (g)', current: 140, target: 180 },
                      ].map((goal, i) => (
                        <div key={i}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-400">{goal.label}</span>
                            <span className="text-white">{goal.current}/{goal.target}</span>
                          </div>
                          <Progress 
                            value={(goal.current / goal.target) * 100} 
                            className="h-2 bg-slate-800"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
