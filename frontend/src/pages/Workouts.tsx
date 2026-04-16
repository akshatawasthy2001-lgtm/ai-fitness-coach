import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  Dumbbell, 
  Plus, 
  Play, 
  Clock, 
  Flame,
  CheckCircle2,
  MoreHorizontal,
  Trash2,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp, type ExerciseSet } from '@/context/AppContext';

// Navigation
function WorkoutsNav() {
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
          <Link to="/workouts" className="text-sm text-cyan-400 font-medium">Workouts</Link>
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

// Active Workout Component
function ActiveWorkout({ onComplete }: { onComplete: () => void }) {
  const [exercises, setExercises] = useState<ExerciseSet[]>([
    { exerciseId: '1', exerciseName: 'Barbell Squat', sets: [{ reps: 0, weight: 0, completed: false }] },
  ]);
  const [timer, setTimer] = useState(0);
  const { exercises: allExercises } = useApp();

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const addSet = (exerciseIndex: number) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].sets.push({ reps: 0, weight: 0, completed: false });
    setExercises(newExercises);
  };

  const updateSet = (exerciseIndex: number, setIndex: number, field: 'reps' | 'weight', value: number) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].sets[setIndex][field] = value;
    setExercises(newExercises);
  };

  const toggleSetComplete = (exerciseIndex: number, setIndex: number) => {
    const newExercises = [...exercises];
    newExercises[exerciseIndex].sets[setIndex].completed = !newExercises[exerciseIndex].sets[setIndex].completed;
    setExercises(newExercises);
  };

  const addExercise = (exerciseId: string) => {
    const exercise = allExercises.find(e => e.id === exerciseId);
    if (exercise) {
      setExercises([...exercises, { exerciseId, exerciseName: exercise.name, sets: [{ reps: 0, weight: 0, completed: false }] }]);
    }
  };

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#070A12] overflow-auto">
      <div className="sticky top-0 bg-[#070A12]/95 backdrop-blur-md border-b border-slate-800 px-6 py-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          <div>
            <h2 className="text-xl font-bold text-white font-['Space_Grotesk']">Active Workout</h2>
            <p className="text-slate-400 text-sm flex items-center gap-2">
              <Clock className="w-4 h-4" />
              {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="border-slate-700 text-white" onClick={onComplete}>
              <X className="w-4 h-4 mr-2" />
              Cancel
            </Button>
            <Button className="bg-cyan-400 text-slate-900 hover:bg-cyan-300" onClick={onComplete}>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Finish
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {exercises.map((exercise, exerciseIndex) => (
          <Card key={exerciseIndex} className="mb-6 bg-[#0D1220] border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center">
                  <Dumbbell className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <CardTitle className="text-white text-lg">{exercise.exerciseName}</CardTitle>
                  <p className="text-slate-400 text-sm">{exercise.sets.length} sets</p>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-red-400 hover:text-red-300"
                onClick={() => removeExercise(exerciseIndex)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {exercise.sets.map((set, setIndex) => (
                  <div key={setIndex} className="flex items-center gap-4 p-3 rounded-lg bg-slate-800/50">
                    <span className="text-slate-400 w-12">Set {setIndex + 1}</span>
                    <div className="flex-1 grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Input 
                          type="number" 
                          placeholder="0"
                          className="bg-slate-900 border-slate-700 text-white"
                          value={set.weight || ''}
                          onChange={(e) => updateSet(exerciseIndex, setIndex, 'weight', parseInt(e.target.value) || 0)}
                        />
                        <span className="text-slate-400 text-sm">lbs</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input 
                          type="number" 
                          placeholder="0"
                          className="bg-slate-900 border-slate-700 text-white"
                          value={set.reps || ''}
                          onChange={(e) => updateSet(exerciseIndex, setIndex, 'reps', parseInt(e.target.value) || 0)}
                        />
                        <span className="text-slate-400 text-sm">reps</span>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className={set.completed ? 'text-cyan-400' : 'text-slate-500'}
                      onClick={() => toggleSetComplete(exerciseIndex, setIndex)}
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button 
                variant="outline" 
                className="w-full mt-4 border-slate-700 text-slate-300 hover:bg-slate-800"
                onClick={() => addSet(exerciseIndex)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Set
              </Button>
            </CardContent>
          </Card>
        ))}

        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full bg-slate-800 text-white hover:bg-slate-700 border border-dashed border-slate-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Exercise
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#0D1220] border-slate-800 max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-white">Add Exercise</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 mt-4 max-h-[400px] overflow-auto">
              {allExercises.map((exercise) => (
                <button
                  key={exercise.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors text-left"
                  onClick={() => addExercise(exercise.id)}
                >
                  <div>
                    <h4 className="text-white font-medium">{exercise.name}</h4>
                    <p className="text-slate-400 text-sm">{exercise.muscleGroup} • {exercise.equipment}</p>
                  </div>
                  <Badge variant="secondary" className="bg-slate-700 text-slate-300">
                    {exercise.difficulty}
                  </Badge>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

export default function Workouts() {
  const [activeWorkout, setActiveWorkout] = useState(false);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newWorkoutName, setNewWorkoutName] = useState('');
  const { workouts, addWorkout } = useApp();

  const handleCreateWorkout = () => {
    if (newWorkoutName.trim()) {
      addWorkout({
        id: Date.now().toString(),
        name: newWorkoutName,
        exercises: [],
        date: new Date().toISOString().split('T')[0],
        duration: 0,
        completed: false,
      });
      setNewWorkoutName('');
      setShowCreateDialog(false);
    }
  };

  const startQuickWorkout = () => {
    setActiveWorkout(true);
  };

  if (activeWorkout) {
    return <ActiveWorkout onComplete={() => setActiveWorkout(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#070A12]">
      <WorkoutsNav />
      
      <main className="pt-24 pb-12 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 font-['Space_Grotesk']">
                Workouts
              </h1>
              <p className="text-slate-400">
                Track and manage your training sessions
              </p>
            </div>
            <div className="flex gap-3 mt-4 lg:mt-0">
              <Button 
                className="bg-cyan-400 text-slate-900 hover:bg-cyan-300"
                onClick={startQuickWorkout}
              >
                <Play className="w-4 h-4 mr-2" />
                Quick Start
              </Button>
              <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Workout
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-[#0D1220] border-slate-800">
                  <DialogHeader>
                    <DialogTitle className="text-white">Create New Workout</DialogTitle>
                  </DialogHeader>
                  <div className="grid gap-4 mt-4">
                    <div>
                      <Label className="text-slate-300">Workout Name</Label>
                      <Input 
                        placeholder="e.g., Upper Body Power"
                        className="bg-slate-900 border-slate-700 text-white mt-2"
                        value={newWorkoutName}
                        onChange={(e) => setNewWorkoutName(e.target.value)}
                      />
                    </div>
                    <Button 
                      className="bg-cyan-400 text-slate-900 hover:bg-cyan-300"
                      onClick={handleCreateWorkout}
                    >
                      Create & Start
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { name: 'Upper Body', icon: <Dumbbell className="w-5 h-5" />, color: 'from-cyan-400 to-cyan-600' },
              { name: 'Lower Body', icon: <Flame className="w-5 h-5" />, color: 'from-orange-400 to-orange-600' },
              { name: 'Push Day', icon: <Activity className="w-5 h-5" />, color: 'from-green-400 to-green-600' },
              { name: 'Pull Day', icon: <Activity className="w-5 h-5" />, color: 'from-purple-400 to-purple-600' },
            ].map((template, i) => (
              <button 
                key={i} 
                className="p-4 rounded-xl bg-[#0D1220] border border-slate-800 hover:border-cyan-400/30 transition-all text-left group"
                onClick={startQuickWorkout}
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${template.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <span className="text-slate-900">{template.icon}</span>
                </div>
                <h4 className="text-white font-medium">{template.name}</h4>
                <p className="text-slate-400 text-sm">Quick start</p>
              </button>
            ))}
          </div>

          {/* Workout History */}
          <Card className="bg-[#0D1220] border-slate-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-white text-lg">Workout History</CardTitle>
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px] bg-slate-900 border-slate-700 text-white">
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent className="bg-[#0D1220] border-slate-800">
                  <SelectItem value="all">All Workouts</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="planned">Planned</SelectItem>
                </SelectContent>
              </Select>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {workouts.length === 0 ? (
                  <div className="text-center py-12">
                    <Dumbbell className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <h4 className="text-white font-medium mb-2">No workouts yet</h4>
                    <p className="text-slate-400 text-sm mb-4">Start your first workout to track your progress</p>
                    <Button 
                      className="bg-cyan-400 text-slate-900 hover:bg-cyan-300"
                      onClick={startQuickWorkout}
                    >
                      Start Workout
                    </Button>
                  </div>
                ) : (
                  workouts.map((workout) => (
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
                            <span>{workout.date}</span>
                            <span>•</span>
                            <span>{workout.duration} min</span>
                            <span>•</span>
                            <span>{workout.exercises.length} exercises</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {workout.completed && (
                          <Badge className="bg-green-400/20 text-green-400">
                            <CheckCircle2 className="w-3 h-3 mr-1" />
                            Completed
                          </Badge>
                        )}
                        <Button variant="ghost" size="sm" className="text-slate-400">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
