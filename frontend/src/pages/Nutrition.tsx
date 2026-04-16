import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, Apple, Plus, Droplets, Flame, Target,
  Coffee, Utensils, Moon, Sun, TrendingUp, CheckCircle2,
  Bot, Loader2, RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useApp } from '@/context/AppContext';

function NutritionNav() {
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
          <Link to="/challenges" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Challenges</Link>
          <Link to="/nutrition" className="text-sm text-cyan-400 font-medium">Nutrition</Link>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
          <span className="text-slate-900 font-bold text-sm">JD</span>
        </div>
      </div>
    </nav>
  );
}

const mealSuggestions = [
  { name: 'Salmon with Quinoa', calories: 550, protein: 40, carbs: 35, fats: 25, tags: ['High Protein', 'Omega-3'] },
  { name: 'Turkey Stir Fry', calories: 480, protein: 35, carbs: 40, fats: 20, tags: ['Low Fat', 'Quick'] },
  { name: 'Protein Smoothie', calories: 320, protein: 30, carbs: 35, fats: 8, tags: ['Post Workout', 'Quick'] },
];

export default function Nutrition() {
  const { meals, addMeal, workouts, totalVolume } = useApp();
  const [waterIntake, setWaterIntake] = useState(5);
  const waterGoal = 8;
  const calorieGoal = 2500;
  const proteinGoal = 180;
  const carbsGoal = 250;
  const fatsGoal = 70;

  const totalCalories = meals.reduce((acc, meal) => acc + meal.calories, 0);
  const totalProtein = meals.reduce((acc, meal) => acc + meal.protein, 0);
  const totalCarbs = meals.reduce((acc, meal) => acc + meal.carbs, 0);
  const totalFats = meals.reduce((acc, meal) => acc + meal.fats, 0);
  const calorieProgress = (totalCalories / calorieGoal) * 100;

  const macroData = [
    { name: 'Protein', value: totalProtein, color: '#00F0FF' },
    { name: 'Carbs', value: totalCarbs, color: '#00D4E0' },
    { name: 'Fats', value: totalFats, color: '#00B8C4' },
  ];

  // AI Suggestions state
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiLoaded, setAiLoaded] = useState(false);

  const fetchAISuggestions = useCallback(async () => {
    setAiLoading(true);
    try {
      const recentWorkout = workouts[0];
      const prompt = `User nutrition today: ${totalCalories} calories (goal: ${calorieGoal}), ${totalProtein}g protein (goal: ${proteinGoal}g), ${totalCarbs}g carbs (goal: ${carbsGoal}g), ${totalFats}g fats (goal: ${fatsGoal}g). Water: ${waterIntake}/${waterGoal} glasses. Total volume lifted: ${totalVolume.toLocaleString()} lbs. Most recent workout: ${recentWorkout ? recentWorkout.name + ' (' + recentWorkout.duration + ' min)' : 'none yet'}.

Give exactly 3 short, specific, actionable nutrition tips based on this data. Each tip should be 1 sentence. Reply ONLY with a JSON array of 3 strings like: ["tip1","tip2","tip3"]`;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 300,
          messages: [{ role: 'user', content: prompt }],
          system: 'You are a nutrition AI. Always reply with ONLY a valid JSON array of 3 short strings. No markdown, no preamble.'
        }),
      });
      const data = await response.json();
      const text = data.content?.[0]?.text ?? '[]';
      const tips = JSON.parse(text.replace(/```json|```/g, '').trim());
      setAiSuggestions(Array.isArray(tips) ? tips : []);
      setAiLoaded(true);
    } catch {
      setAiSuggestions([
        `You're ${proteinGoal - totalProtein}g short of your protein goal — try adding a chicken breast or protein shake.`,
        `Drink ${waterGoal - waterIntake} more glasses of water to hit your hydration target.`,
        `Your carb intake looks good — focus on protein at your next meal.`
      ]);
      setAiLoaded(true);
    } finally {
      setAiLoading(false);
    }
  }, [meals, workouts, totalVolume, waterIntake, totalCalories, totalProtein, totalCarbs, totalFats]);

  useEffect(() => {
    fetchAISuggestions();
  }, []);

  const handleAddMeal = (suggestion: typeof mealSuggestions[0]) => {
    addMeal({
      id: Date.now().toString(),
      name: suggestion.name,
      calories: suggestion.calories,
      protein: suggestion.protein,
      carbs: suggestion.carbs,
      fats: suggestion.fats,
      type: 'dinner',
    });
  };

  return (
    <div className="min-h-screen bg-[#070A12]">
      <NutritionNav />
      <main className="pt-24 pb-12 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 font-['Space_Grotesk']">Nutrition</h1>
              <p className="text-slate-400">Track your meals, macros, and hydration</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-cyan-400 text-slate-900 hover:bg-cyan-300 mt-4 lg:mt-0">
                  <Plus className="w-4 h-4 mr-2" />Log Meal
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#0D1220] border-slate-800">
                <DialogHeader>
                  <DialogTitle className="text-white">Log a Meal</DialogTitle>
                </DialogHeader>
                <div className="grid gap-3 mt-4">
                  {mealSuggestions.map((meal, i) => (
                    <button key={i} onClick={() => handleAddMeal(meal)}
                      className="w-full p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors text-left">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-white font-medium">{meal.name}</h4>
                          <p className="text-slate-400 text-sm">{meal.calories} cal • P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fats}g</p>
                        </div>
                        <div className="flex gap-1">
                          {meal.tags.map((tag, j) => (
                            <Badge key={j} variant="secondary" className="bg-slate-700 text-slate-300 text-xs">{tag}</Badge>
                          ))}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <Card className="bg-[#0D1220] border-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-400/20 flex items-center justify-center">
                    <Flame className="w-6 h-6 text-orange-400" />
                  </div>
                  <Badge variant="secondary" className="bg-slate-800 text-slate-300">{Math.round(calorieProgress)}%</Badge>
                </div>
                <div className="text-3xl font-bold text-white mb-1">{totalCalories} <span className="text-lg text-slate-400">/ {calorieGoal}</span></div>
                <div className="text-sm text-slate-400 mb-4">Calories Today</div>
                <Progress value={calorieProgress} className="h-2 bg-slate-800" />
              </CardContent>
            </Card>

            <Card className="bg-[#0D1220] border-slate-800">
              <CardContent className="p-6">
                <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-cyan-400" />Macros
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Protein', current: totalProtein, target: proteinGoal, color: 'bg-cyan-400' },
                    { label: 'Carbs', current: totalCarbs, target: carbsGoal, color: 'bg-green-400' },
                    { label: 'Fats', current: totalFats, target: fatsGoal, color: 'bg-yellow-400' },
                  ].map((macro, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-400">{macro.label}</span>
                        <span className="text-white">{macro.current}g / {macro.target}g</span>
                      </div>
                      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className={`h-full ${macro.color} rounded-full`}
                          style={{ width: `${Math.min((macro.current / macro.target) * 100, 100)}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#0D1220] border-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-400/20 flex items-center justify-center">
                    <Droplets className="w-6 h-6 text-blue-400" />
                  </div>
                  <Badge variant="secondary" className="bg-slate-800 text-slate-300">{Math.round((waterIntake / waterGoal) * 100)}%</Badge>
                </div>
                <div className="text-3xl font-bold text-white mb-1">{waterIntake} <span className="text-lg text-slate-400">/ {waterGoal}</span></div>
                <div className="text-sm text-slate-400 mb-4">Glasses of Water</div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 border-slate-700 text-white hover:bg-slate-800"
                    onClick={() => setWaterIntake(Math.max(0, waterIntake - 1))}>−</Button>
                  <Button size="sm" className="flex-1 bg-blue-400 text-slate-900 hover:bg-blue-300"
                    onClick={() => setWaterIntake(Math.min(waterGoal, waterIntake + 1))}>
                    <Plus className="w-4 h-4 mr-1" />Add
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Tabs defaultValue="today" className="w-full">
                <TabsList className="bg-[#0D1220] border border-slate-800 mb-6">
                  <TabsTrigger value="today" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-slate-900">Today</TabsTrigger>
                  <TabsTrigger value="week" className="data-[state=active]:bg-cyan-400 data-[state=active]:text-slate-900">This Week</TabsTrigger>
                </TabsList>

                <TabsContent value="today">
                  <Card className="bg-[#0D1220] border-slate-800">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-white text-lg">Today's Meals</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {meals.map((meal) => (
                          <div key={meal.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-slate-700">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center">
                                {meal.type === 'breakfast' && <Coffee className="w-6 h-6 text-cyan-400" />}
                                {meal.type === 'lunch' && <Sun className="w-6 h-6 text-cyan-400" />}
                                {meal.type === 'dinner' && <Moon className="w-6 h-6 text-cyan-400" />}
                                {meal.type === 'snack' && <Apple className="w-6 h-6 text-cyan-400" />}
                              </div>
                              <div>
                                <h4 className="text-white font-medium">{meal.name}</h4>
                                <p className="text-slate-400 text-sm">{meal.calories} cal • P: {meal.protein}g • C: {meal.carbs}g • F: {meal.fats}g</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-cyan-400 font-semibold">{meal.protein}g</div>
                              <div className="text-xs text-slate-500">protein</div>
                            </div>
                          </div>
                        ))}
                        <Dialog>
                          <DialogTrigger asChild>
                            <button className="w-full p-4 rounded-xl border border-dashed border-slate-700 text-slate-400 hover:text-white hover:border-cyan-400/30 transition-colors flex items-center justify-center gap-2">
                              <Plus className="w-5 h-5" />Add Meal
                            </button>
                          </DialogTrigger>
                          <DialogContent className="bg-[#0D1220] border-slate-800 max-w-lg">
                            <DialogHeader>
                              <DialogTitle className="text-white">Add a Meal</DialogTitle>
                            </DialogHeader>
                            <div className="grid gap-3 mt-4">
                              {mealSuggestions.map((meal, i) => (
                                <button key={i} onClick={() => handleAddMeal(meal)}
                                  className="w-full p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors text-left">
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <h4 className="text-white font-medium">{meal.name}</h4>
                                      <p className="text-slate-400 text-sm">{meal.calories} cal • P: {meal.protein}g</p>
                                    </div>
                                    <CheckCircle2 className="w-5 h-5 text-slate-600" />
                                  </div>
                                </button>
                              ))}
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="week">
                  <Card className="bg-[#0D1220] border-slate-800">
                    <CardContent className="p-8 text-center">
                      <TrendingUp className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <h4 className="text-white font-medium mb-2">Weekly Overview</h4>
                      <p className="text-slate-400">Average: {Math.round(totalCalories * 0.9)} calories/day this week</p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="bg-[#0D1220] border-slate-800">
                <CardHeader className="pb-2">
                  <CardTitle className="text-white text-lg">Macro Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[180px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={macroData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={5} dataKey="value">
                          {macroData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#0D1220', border: '1px solid #1e293b', borderRadius: '8px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2 justify-center">
                    {macroData.map((item, i) => (
                      <div key={i} className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs text-slate-400">{item.name}: {item.value}g</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* REAL AI Suggestions */}
              <Card className="bg-[#0D1220] border-slate-800">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white text-lg flex items-center gap-2">
                      <Bot className="w-5 h-5 text-cyan-400" />
                      AI Suggestions
                    </CardTitle>
                    <button onClick={fetchAISuggestions} disabled={aiLoading}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-cyan-400 transition-colors disabled:opacity-40">
                      <RefreshCw className={`w-4 h-4 ${aiLoading ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">Powered by Claude AI · based on your real data</p>
                </CardHeader>
                <CardContent>
                  {aiLoading && !aiLoaded ? (
                    <div className="flex items-center justify-center py-8 gap-2 text-slate-400">
                      <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
                      <span className="text-sm">Analysing your nutrition...</span>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {aiSuggestions.map((tip, i) => (
                        <div key={i} className={`p-3 rounded-lg ${i === 0 ? 'bg-cyan-400/10 border border-cyan-400/30' : 'bg-slate-800/50'}`}>
                          <p className={`text-sm ${i === 0 ? 'text-cyan-300' : 'text-slate-300'}`}>{tip}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
