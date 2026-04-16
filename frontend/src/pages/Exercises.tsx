import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  Dumbbell, 
  Search, 
  Filter,
  ChevronRight,
  Info,
  Play,
  Star,
  Target,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp, type Exercise } from '@/context/AppContext';

// Navigation
function ExercisesNav() {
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
          <Link to="/exercises" className="text-sm text-cyan-400 font-medium">Exercises</Link>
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

// Exercise Detail Dialog
function ExerciseDetail({ exercise }: { exercise: Exercise }) {
  const difficultyColor = {
    'Beginner': 'bg-green-400/20 text-green-400',
    'Intermediate': 'bg-yellow-400/20 text-yellow-400',
    'Advanced': 'bg-red-400/20 text-red-400',
  }[exercise.difficulty];

  return (
    <DialogContent className="bg-[#0D1220] border-slate-800 max-w-2xl max-h-[90vh] overflow-auto">
      <DialogHeader>
        <DialogTitle className="text-white text-2xl">{exercise.name}</DialogTitle>
      </DialogHeader>
      
      <div className="mt-4">
        {/* Placeholder for video */}
        <div className="aspect-video bg-slate-800 rounded-xl flex items-center justify-center mb-6">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-cyan-400/20 flex items-center justify-center mx-auto mb-3">
              <Play className="w-8 h-8 text-cyan-400" />
            </div>
            <p className="text-slate-400">Video demonstration</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          <Badge className={difficultyColor}>{exercise.difficulty}</Badge>
          <Badge variant="secondary" className="bg-slate-800 text-slate-300">{exercise.muscleGroup}</Badge>
          <Badge variant="secondary" className="bg-slate-800 text-slate-300">{exercise.equipment}</Badge>
          <Badge variant="secondary" className="bg-slate-800 text-slate-300">{exercise.category}</Badge>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
              <Info className="w-4 h-4 text-cyan-400" />
              Description
            </h4>
            <p className="text-slate-400">{exercise.description}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
              <Target className="w-4 h-4 text-cyan-400" />
              Muscles Targeted
            </h4>
            <p className="text-slate-400">Primary: {exercise.muscleGroup}</p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-2 flex items-center gap-2">
              <Star className="w-4 h-4 text-cyan-400" />
              Tips
            </h4>
            <ul className="text-slate-400 space-y-1 list-disc list-inside">
              <li>Keep proper form throughout the movement</li>
              <li>Control the weight on both concentric and eccentric phases</li>
              <li>Breathe steadily - exhale on exertion</li>
              <li>Start with lighter weight to master the technique</li>
            </ul>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Link to="/workouts" className="flex-1">
            <Button className="w-full bg-cyan-400 text-slate-900 hover:bg-cyan-300">
              <Dumbbell className="w-4 h-4 mr-2" />
              Add to Workout
            </Button>
          </Link>
          <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800">
            <Star className="w-4 h-4 mr-2" />
            Favorite
          </Button>
        </div>
      </div>
    </DialogContent>
  );
}

export default function Exercises() {
  const { exercises } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState<string>('all');
  const [selectedEquipment, setSelectedEquipment] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  // Get unique values for filters
  const muscleGroups = useMemo(() => 
    ['all', ...Array.from(new Set(exercises.map(e => e.muscleGroup)))],
    [exercises]
  );
  
  const equipmentTypes = useMemo(() => 
    ['all', ...Array.from(new Set(exercises.map(e => e.equipment)))],
    [exercises]
  );

  // Filter exercises
  const filteredExercises = useMemo(() => {
    return exercises.filter(exercise => {
      const matchesSearch = exercise.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          exercise.muscleGroup.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesMuscle = selectedMuscle === 'all' || exercise.muscleGroup === selectedMuscle;
      const matchesEquipment = selectedEquipment === 'all' || exercise.equipment === selectedEquipment;
      const matchesDifficulty = selectedDifficulty === 'all' || exercise.difficulty === selectedDifficulty;
      
      return matchesSearch && matchesMuscle && matchesEquipment && matchesDifficulty;
    });
  }, [exercises, searchQuery, selectedMuscle, selectedEquipment, selectedDifficulty]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedMuscle('all');
    setSelectedEquipment('all');
    setSelectedDifficulty('all');
  };

  const hasActiveFilters = searchQuery || selectedMuscle !== 'all' || selectedEquipment !== 'all' || selectedDifficulty !== 'all';

  return (
    <div className="min-h-screen bg-[#070A12]">
      <ExercisesNav />
      
      <main className="pt-24 pb-12 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2 font-['Space_Grotesk']">
                Exercise Library
              </h1>
              <p className="text-slate-400">
                Browse {exercises.length}+ exercises with detailed instructions
              </p>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row gap-4 mb-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <Input 
                  placeholder="Search exercises (e.g., 'squat', 'chest', 'dumbbell')"
                  className="pl-10 bg-[#0D1220] border-slate-800 text-white h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button 
                variant="outline" 
                className={`border-slate-700 h-12 px-6 ${showFilters ? 'bg-cyan-400/20 text-cyan-400' : 'text-white'}`}
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                {hasActiveFilters && (
                  <Badge className="ml-2 bg-cyan-400 text-slate-900">!</Badge>
                )}
              </Button>
            </div>

            {showFilters && (
              <div className="p-4 rounded-xl bg-[#0D1220] border border-slate-800">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="text-sm text-slate-400 mb-2 block">Muscle Group</label>
                    <Select value={selectedMuscle} onValueChange={setSelectedMuscle}>
                      <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                        <SelectValue placeholder="All muscles" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0D1220] border-slate-800">
                        {muscleGroups.map(muscle => (
                          <SelectItem key={muscle} value={muscle}>
                            {muscle === 'all' ? 'All Muscles' : muscle}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-sm text-slate-400 mb-2 block">Equipment</label>
                    <Select value={selectedEquipment} onValueChange={setSelectedEquipment}>
                      <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                        <SelectValue placeholder="All equipment" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0D1220] border-slate-800">
                        {equipmentTypes.map(equip => (
                          <SelectItem key={equip} value={equip}>
                            {equip === 'all' ? 'All Equipment' : equip}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <label className="text-sm text-slate-400 mb-2 block">Difficulty</label>
                    <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                      <SelectTrigger className="bg-slate-900 border-slate-700 text-white">
                        <SelectValue placeholder="All levels" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#0D1220] border-slate-800">
                        <SelectItem value="all">All Levels</SelectItem>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                {hasActiveFilters && (
                  <Button 
                    variant="ghost" 
                    className="mt-4 text-slate-400 hover:text-white"
                    onClick={clearFilters}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Clear Filters
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-slate-400">
              Showing <span className="text-white font-medium">{filteredExercises.length}</span> exercises
            </p>
          </div>

          {/* Exercise Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredExercises.map((exercise) => {
              const difficultyColor = {
                'Beginner': 'bg-green-400/20 text-green-400 border-green-400/30',
                'Intermediate': 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30',
                'Advanced': 'bg-red-400/20 text-red-400 border-red-400/30',
              }[exercise.difficulty];

              return (
                <Dialog key={exercise.id}>
                  <DialogTrigger asChild>
                    <Card className="bg-[#0D1220] border-slate-800 hover:border-cyan-400/30 transition-all cursor-pointer group">
                      <CardContent className="p-5">
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-12 h-12 rounded-xl bg-cyan-400/10 flex items-center justify-center group-hover:bg-cyan-400/20 transition-colors">
                            <Dumbbell className="w-6 h-6 text-cyan-400" />
                          </div>
                          <Badge variant="outline" className={`text-xs ${difficultyColor}`}>
                            {exercise.difficulty}
                          </Badge>
                        </div>
                        
                        <h4 className="text-white font-semibold mb-1 group-hover:text-cyan-400 transition-colors">
                          {exercise.name}
                        </h4>
                        <p className="text-slate-400 text-sm mb-3">{exercise.muscleGroup}</p>
                        
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary" className="bg-slate-800 text-slate-300 text-xs">
                            {exercise.equipment}
                          </Badge>
                          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                        </div>
                      </CardContent>
                    </Card>
                  </DialogTrigger>
                  <ExerciseDetail exercise={exercise} />
                </Dialog>
              );
            })}
          </div>

          {filteredExercises.length === 0 && (
            <div className="text-center py-16">
              <Dumbbell className="w-16 h-16 text-slate-700 mx-auto mb-4" />
              <h3 className="text-white text-xl font-semibold mb-2">No exercises found</h3>
              <p className="text-slate-400 mb-4">Try adjusting your search or filters</p>
              <Button variant="outline" className="border-slate-700 text-white" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
