import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface Workout {
  id: string;
  name: string;
  exercises: ExerciseSet[];
  date: string;
  duration: number;
  completed: boolean;
}

export interface ExerciseSet {
  exerciseId: string;
  exerciseName: string;
  sets: { reps: number; weight: number; completed: boolean }[];
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  muscleGroup: string;
  equipment: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
}

export interface Challenge {
  id: string;
  name: string;
  description: string;
  duration: string;
  participants: number;
  joined: boolean;
  progress: number;
  reward: string;
}

export interface Meal {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

interface AppContextType {
  workouts: Workout[];
  addWorkout: (workout: Workout) => void;
  completeWorkout: (id: string) => void;
  exercises: Exercise[];
  getExerciseById: (id: string) => Exercise | undefined;
  challenges: Challenge[];
  joinChallenge: (id: string) => void;
  meals: Meal[];
  addMeal: (meal: Meal) => void;
  totalWorkouts: number;
  currentStreak: number;
  totalVolume: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const exercisesData: Exercise[] = [
  { id: '1', name: 'Barbell Squat', category: 'Strength', muscleGroup: 'Legs', equipment: 'Barbell', difficulty: 'Intermediate', description: 'Compound exercise targeting quads, glutes, and hamstrings' },
  { id: '2', name: 'Bench Press', category: 'Strength', muscleGroup: 'Chest', equipment: 'Barbell', difficulty: 'Intermediate', description: 'Classic chest exercise for building upper body strength' },
  { id: '3', name: 'Deadlift', category: 'Strength', muscleGroup: 'Back', equipment: 'Barbell', difficulty: 'Advanced', description: 'Full body compound movement targeting posterior chain' },
  { id: '4', name: 'Overhead Press', category: 'Strength', muscleGroup: 'Shoulders', equipment: 'Barbell', difficulty: 'Intermediate', description: 'Shoulder exercise for building overhead strength' },
  { id: '5', name: 'Pull-ups', category: 'Strength', muscleGroup: 'Back', equipment: 'Bodyweight', difficulty: 'Intermediate', description: 'Bodyweight exercise for back and biceps' },
  { id: '6', name: 'Dumbbell Rows', category: 'Strength', muscleGroup: 'Back', equipment: 'Dumbbell', difficulty: 'Beginner', description: 'Unilateral back exercise for thickness' },
  { id: '7', name: 'Lunges', category: 'Strength', muscleGroup: 'Legs', equipment: 'Dumbbell', difficulty: 'Beginner', description: 'Single leg exercise for balance and leg strength' },
  { id: '8', name: 'Plank', category: 'Core', muscleGroup: 'Core', equipment: 'Bodyweight', difficulty: 'Beginner', description: 'Isometric core exercise for stability' },
  { id: '9', name: 'Russian Twists', category: 'Core', muscleGroup: 'Core', equipment: 'Dumbbell', difficulty: 'Intermediate', description: 'Rotational core exercise for obliques' },
  { id: '10', name: 'Bicep Curls', category: 'Strength', muscleGroup: 'Arms', equipment: 'Dumbbell', difficulty: 'Beginner', description: 'Isolation exercise for biceps' },
  { id: '11', name: 'Tricep Dips', category: 'Strength', muscleGroup: 'Arms', equipment: 'Bodyweight', difficulty: 'Beginner', description: 'Bodyweight exercise for triceps' },
  { id: '12', name: 'Leg Press', category: 'Strength', muscleGroup: 'Legs', equipment: 'Machine', difficulty: 'Beginner', description: 'Machine-based leg exercise' },
  { id: '13', name: 'Lat Pulldown', category: 'Strength', muscleGroup: 'Back', equipment: 'Machine', difficulty: 'Beginner', description: 'Machine exercise for lat width' },
  { id: '14', name: 'Chest Fly', category: 'Strength', muscleGroup: 'Chest', equipment: 'Dumbbell', difficulty: 'Intermediate', description: 'Isolation exercise for chest stretch' },
  { id: '15', name: 'Leg Curls', category: 'Strength', muscleGroup: 'Legs', equipment: 'Machine', difficulty: 'Beginner', description: 'Isolation exercise for hamstrings' },
  { id: '16', name: 'Face Pulls', category: 'Strength', muscleGroup: 'Shoulders', equipment: 'Cable', difficulty: 'Beginner', description: 'Rear delt and upper back exercise' },
  { id: '17', name: 'Calf Raises', category: 'Strength', muscleGroup: 'Legs', equipment: 'Machine', difficulty: 'Beginner', description: 'Isolation exercise for calves' },
  { id: '18', name: 'Push-ups', category: 'Strength', muscleGroup: 'Chest', equipment: 'Bodyweight', difficulty: 'Beginner', description: 'Classic bodyweight chest exercise' },
  { id: '19', name: 'Burpees', category: 'Cardio', muscleGroup: 'Full Body', equipment: 'Bodyweight', difficulty: 'Advanced', description: 'High intensity full body exercise' },
  { id: '20', name: 'Mountain Climbers', category: 'Cardio', muscleGroup: 'Core', equipment: 'Bodyweight', difficulty: 'Intermediate', description: 'Dynamic core and cardio exercise' },
];

const defaultChallenges: Challenge[] = [
  { id: '1', name: '7-Day Core Challenge', description: 'Build a stronger core in just one week', duration: '7 days', participants: 12450, joined: false, progress: 0, reward: 'Core Master Badge' },
  { id: '2', name: '30-Day Push-up Challenge', description: 'Progress from 10 to 50 push-ups', duration: '30 days', participants: 8932, joined: false, progress: 0, reward: 'Push-up Pro Badge' },
  { id: '3', name: 'Step League', description: 'Compete to reach 10,000 steps daily', duration: 'Ongoing', participants: 25600, joined: true, progress: 65, reward: 'Step Champion Badge' },
  { id: '4', name: 'Strength Bingo', description: 'Complete various strength exercises', duration: '14 days', participants: 5678, joined: false, progress: 0, reward: 'Strength Master Badge' },
  { id: '5', name: 'Morning Yoga Streak', description: 'Start your day with 15 min yoga', duration: '21 days', participants: 9876, joined: false, progress: 0, reward: 'Zen Master Badge' },
  { id: '6', name: '100 Squat Challenge', description: 'Complete 100 squats in one session', duration: '1 day', participants: 15432, joined: false, progress: 0, reward: 'Squat King Badge' },
];

const defaultMeals: Meal[] = [
  { id: '1', name: 'Protein Oatmeal', calories: 350, protein: 25, carbs: 45, fats: 8, type: 'breakfast' },
  { id: '2', name: 'Grilled Chicken Salad', calories: 420, protein: 45, carbs: 15, fats: 18, type: 'lunch' },
  { id: '3', name: 'Salmon with Quinoa', calories: 550, protein: 40, carbs: 35, fats: 25, type: 'dinner' },
  { id: '4', name: 'Greek Yogurt with Berries', calories: 180, protein: 15, carbs: 20, fats: 4, type: 'snack' },
];

const defaultWorkouts: Workout[] = [
  {
    id: '1', name: 'Upper Body Power',
    date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
    duration: 45, completed: true,
    exercises: [
      { exerciseId: '2', exerciseName: 'Bench Press', sets: [{ reps: 10, weight: 135, completed: true }, { reps: 8, weight: 155, completed: true }] },
      { exerciseId: '5', exerciseName: 'Pull-ups', sets: [{ reps: 12, weight: 0, completed: true }, { reps: 10, weight: 0, completed: true }] },
    ]
  },
  {
    id: '2', name: 'Leg Day',
    date: new Date(Date.now() - 172800000).toISOString().split('T')[0],
    duration: 55, completed: true,
    exercises: [
      { exerciseId: '1', exerciseName: 'Barbell Squat', sets: [{ reps: 10, weight: 185, completed: true }, { reps: 8, weight: 205, completed: true }] },
    ]
  },
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [workouts, setWorkouts] = useState<Workout[]>(() => loadFromStorage('fc_workouts', defaultWorkouts));
  const [challenges, setChallenges] = useState<Challenge[]>(() => loadFromStorage('fc_challenges', defaultChallenges));
  const [meals, setMeals] = useState<Meal[]>(() => loadFromStorage('fc_meals', defaultMeals));

  useEffect(() => { localStorage.setItem('fc_workouts', JSON.stringify(workouts)); }, [workouts]);
  useEffect(() => { localStorage.setItem('fc_challenges', JSON.stringify(challenges)); }, [challenges]);
  useEffect(() => { localStorage.setItem('fc_meals', JSON.stringify(meals)); }, [meals]);

  const addWorkout = useCallback((workout: Workout) => { setWorkouts(prev => [workout, ...prev]); }, []);
  const completeWorkout = useCallback((id: string) => { setWorkouts(prev => prev.map(w => w.id === id ? { ...w, completed: true } : w)); }, []);
  const getExerciseById = useCallback((id: string) => exercisesData.find(e => e.id === id), []);
  const joinChallenge = useCallback((id: string) => { setChallenges(prev => prev.map(c => c.id === id ? { ...c, joined: true } : c)); }, []);
  const addMeal = useCallback((meal: Meal) => { setMeals(prev => [meal, ...prev]); }, []);

  const totalWorkouts = workouts.filter(w => w.completed).length;
  const currentStreak = 5;
  const totalVolume = workouts.reduce((acc, w) =>
    acc + w.exercises.reduce((exAcc, ex) =>
      exAcc + ex.sets.reduce((setAcc, set) => setAcc + (set.weight * set.reps), 0), 0), 0);

  return (
    <AppContext.Provider value={{
      workouts, addWorkout, completeWorkout,
      exercises: exercisesData, getExerciseById,
      challenges, joinChallenge,
      meals, addMeal,
      totalWorkouts, currentStreak, totalVolume,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) throw new Error('useApp must be used within an AppProvider');
  return context;
}
