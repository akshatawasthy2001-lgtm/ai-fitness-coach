import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { 
  Dumbbell, 
  Camera, 
  BarChart3, 
  Play,
  ChevronRight,
  Target,
  Trophy,
  Activity,
  Zap,
  Shield,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

// Navigation Component
function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 py-4 bg-[#070A12]/80 backdrop-blur-md">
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
          <Link to="/nutrition" className="text-sm text-slate-300 hover:text-cyan-400 transition-colors">Nutrition</Link>
        </div>
        
        <Link to="/dashboard">
          <Button variant="outline" className="border-cyan-400/50 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900">
            Start Free
          </Button>
        </Link>
      </div>
    </nav>
  );
}

// Hero Section
function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      
      tl.fromTo(headlineRef.current, 
        { y: 24, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.8 }
      )
      .fromTo(subheadRef.current, 
        { y: 16, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5 }, 
        '-=0.4'
      )
      .fromTo(ctaRef.current, 
        { y: 16, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5 }, 
        '-=0.3'
      )
      .fromTo(cardRef.current, 
        { x: '10vw', opacity: 0, scale: 0.98 }, 
        { x: 0, opacity: 1, scale: 1, duration: 0.9 }, 
        '-=0.7'
      )
      .fromTo(statsRef.current, 
        { y: '4vh', opacity: 0 }, 
        { y: 0, opacity: 1, duration: 0.5 }, 
        '-=0.5'
      );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const progress = self.progress;
          if (progress > 0.7) {
            const exitProgress = (progress - 0.7) / 0.3;
            gsap.set(headlineRef.current, { 
              x: -18 * exitProgress + 'vw', 
              opacity: 1 - exitProgress * 0.75 
            });
            gsap.set(cardRef.current, { 
              x: 18 * exitProgress + 'vw', 
              opacity: 1 - exitProgress * 0.75 
            });
            gsap.set(statsRef.current, { 
              y: 6 * exitProgress + 'vh', 
              opacity: 1 - exitProgress * 0.8 
            });
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen overflow-hidden"
      style={{ zIndex: 10 }}
    >
      <div className="absolute inset-0">
        <img 
          src="/hero_gym_athlete.jpg" 
          alt="Athlete training" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070A12] via-[#070A12]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-transparent to-[#070A12]/50" />
        <div className="absolute inset-0 vignette" />
      </div>

      <div className="relative h-full flex items-center px-6 lg:px-[7vw]">
        <div className="grid lg:grid-cols-2 gap-12 w-full max-w-[1400px] mx-auto">
          <div className="flex flex-col justify-center">
            <h1 
              ref={headlineRef}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-[0.95] mb-6 font-['Space_Grotesk']"
            >
              Your AI Coach.<br />
              <span className="text-gradient">Real Results.</span>
            </h1>
            
            <p 
              ref={subheadRef}
              className="text-lg text-slate-300 max-w-md mb-8"
            >
              Personalized workouts, real-time feedback, and a plan that adapts to you.
            </p>
            
            <div ref={ctaRef} className="flex flex-wrap gap-4">
              <Link to="/dashboard">
                <Button 
                  size="lg" 
                  className="bg-cyan-400 text-slate-900 hover:bg-cyan-300 font-semibold px-8"
                >
                  Start Free Trial
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/workouts">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-slate-600 text-white hover:bg-slate-800"
                >
                  <Play className="w-4 h-4 mr-2" />
                  View Demo
                </Button>
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-end">
            <div 
              ref={cardRef}
              className="w-full max-w-[380px] bg-[#0D1220]/80 backdrop-blur-xl rounded-2xl border border-slate-700/50 p-6 glow-cyan"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white font-['Space_Grotesk']">Today's Plan</h3>
                <Badge variant="secondary" className="bg-cyan-400/20 text-cyan-400">Day 12</Badge>
              </div>
              
              <div className="space-y-3 mb-6">
                {[
                  { name: 'Warm-up Cardio', duration: '10 min', completed: true },
                  { name: 'Upper Body Strength', duration: '35 min', completed: false },
                  { name: 'Core Circuit', duration: '15 min', completed: false },
                  { name: 'Cool Down Stretch', duration: '10 min', completed: false },
                ].map((exercise, i) => (
                  <div 
                    key={i} 
                    className={`flex items-center justify-between p-3 rounded-xl border ${
                      exercise.completed 
                        ? 'bg-cyan-400/10 border-cyan-400/30' 
                        : 'bg-slate-800/50 border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        exercise.completed ? 'bg-cyan-400' : 'border-2 border-slate-600'
                      }`}>
                        {exercise.completed && <CheckCircle2 className="w-3 h-3 text-slate-900" />}
                      </div>
                      <span className={`text-sm ${exercise.completed ? 'text-cyan-400' : 'text-slate-300'}`}>
                        {exercise.name}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500">{exercise.duration}</span>
                  </div>
                ))}
              </div>
              
              <Link to="/workouts">
                <Button className="w-full bg-cyan-400 text-slate-900 hover:bg-cyan-300 font-semibold">
                  Start Workout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div 
        ref={statsRef}
        className="absolute bottom-[7vh] left-[7vw] right-[7vw]"
      >
        <div className="flex flex-wrap justify-center lg:justify-start gap-8 lg:gap-16">
          {[
            { value: '120K+', label: 'Active Users' },
            { value: '4.8M', label: 'Workouts Logged' },
            { value: '4.9', label: 'Avg. Rating' },
          ].map((stat, i) => (
            <div key={i} className="text-center lg:text-left">
              <div className="text-2xl lg:text-3xl font-bold text-white font-['Space_Grotesk']">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Feature Section Component
interface FeatureSectionProps {
  imageSrc: string;
  imagePosition: 'left' | 'right';
  headline: string;
  body: string;
  features?: { icon: React.ReactNode; title: string; desc: string }[];
  pills?: string[];
  cta: string;
  ctaLink: string;
  zIndex: number;
}

function FeatureSection({ 
  imageSrc, 
  imagePosition, 
  headline, 
  body, 
  features, 
  pills, 
  cta,
  ctaLink,
  zIndex 
}: FeatureSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const imageStart = imagePosition === 'left' ? '-60vw' : '60vw';
      const contentStart = imagePosition === 'left' ? '40vw' : '-40vw';
      const imageExit = imagePosition === 'left' ? '-18vw' : '18vw';
      const contentExit = imagePosition === 'left' ? '12vw' : '-12vw';

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const progress = self.progress;
          
          if (progress <= 0.3) {
            const entranceProgress = progress / 0.3;
            gsap.set(imageRef.current, { 
              x: gsap.utils.interpolate(imageStart, '0', entranceProgress),
              opacity: entranceProgress,
              scale: gsap.utils.interpolate(1.05, 1, entranceProgress)
            });
            gsap.set(contentRef.current, { 
              x: gsap.utils.interpolate(contentStart, '0', Math.max(0, (entranceProgress - 0.17) / 0.83)),
              opacity: Math.max(0, (entranceProgress - 0.17) / 0.83)
            });
          }
          else if (progress <= 0.7) {
            gsap.set(imageRef.current, { x: '0', opacity: 1, scale: 1 });
            gsap.set(contentRef.current, { x: '0', opacity: 1 });
          }
          else {
            const exitProgress = (progress - 0.7) / 0.3;
            gsap.set(imageRef.current, { 
              x: gsap.utils.interpolate('0', imageExit, exitProgress),
              opacity: 1 - exitProgress * 0.75
            });
            gsap.set(contentRef.current, { 
              x: gsap.utils.interpolate('0', contentExit, exitProgress),
              opacity: 1 - exitProgress * 0.75
            });
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [imagePosition]);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen overflow-hidden bg-[#070A12]"
      style={{ zIndex }}
    >
      <div className="relative h-full flex">
        <div 
          ref={imageRef}
          className={`absolute top-0 ${imagePosition === 'left' ? 'left-0' : 'left-[48vw]'} w-[52vw] h-full`}
        >
          <img 
            src={imageSrc} 
            alt={headline} 
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-${imagePosition === 'left' ? 'r' : 'l'} from-transparent to-[#070A12]`} />
        </div>

        <div 
          className={`absolute top-0 ${imagePosition === 'left' ? 'left-[52vw]' : 'left-0'} w-[48vw] h-full flex items-center bg-[#070A12]`}
        >
          <div ref={contentRef} className="px-[7vw]">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 font-['Space_Grotesk']">
              {headline}
            </h2>
            
            <p className="text-slate-300 text-lg mb-8 max-w-md">
              {body}
            </p>

            {features && (
              <div className="space-y-4 mb-8">
                {features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-cyan-400/10 flex items-center justify-center flex-shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{feature.title}</h4>
                      <p className="text-sm text-slate-400">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {pills && (
              <div className="flex flex-wrap gap-3 mb-8">
                {pills.map((pill, i) => (
                  <span 
                    key={i} 
                    className="px-4 py-2 rounded-full bg-slate-800 border border-slate-700 text-sm text-slate-300"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            )}

            <Link to={ctaLink}>
              <Button className="bg-cyan-400 text-slate-900 hover:bg-cyan-300 font-semibold">
                {cta}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// Pricing Section
function PricingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current, 
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true
          }
        }
      );

      gsap.fromTo(cardsRef.current?.children || [], 
        { y: 40, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const plans = [
    { name: 'Free', price: '$0', period: '/month', features: ['Basic workouts', 'Exercise library', 'Weekly summary'], cta: 'Get Started', highlighted: false },
    { name: 'Pro', price: '$19', period: '/month', features: ['AI planner', 'Form check', 'Full analytics', 'Nutrition guides'], cta: 'Start Free Trial', highlighted: true },
    { name: 'Team', price: '$49', period: '/month', features: ['Group challenges', 'Admin insights', 'Priority support', 'Custom branding'], cta: 'Contact Sales', highlighted: false },
  ];

  return (
    <section 
      ref={sectionRef} 
      className="relative py-24 px-6 lg:px-[7vw] bg-[#070A12]"
      style={{ zIndex: 90 }}
    >
      <div className="max-w-[1200px] mx-auto">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4 font-['Space_Grotesk']">
            Choose Your Plan
          </h2>
          <p className="text-slate-400 text-lg">
            Start free. Upgrade when you're ready.
          </p>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, i) => (
            <Card 
              key={i} 
              className={`relative bg-[#0D1220] border-slate-800 rounded-2xl overflow-hidden ${
                plan.highlighted ? 'border-cyan-400/50 glow-cyan' : ''
              } ${plan.highlighted ? 'animate-float' : ''}`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-cyan-300" />
              )}
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-white mb-2 font-['Space_Grotesk']">{plan.name}</h3>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-slate-400 ml-1">{plan.period}</span>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-slate-300">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Link to="/dashboard">
                  <Button 
                    className={`w-full ${
                      plan.highlighted 
                        ? 'bg-cyan-400 text-slate-900 hover:bg-cyan-300' 
                        : 'bg-slate-800 text-white hover:bg-slate-700'
                    } font-semibold`}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Footer Section
function FooterSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current, 
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative py-24 px-6 lg:px-[7vw] bg-[#070A12]"
      style={{ zIndex: 100 }}
    >
      <div className="absolute inset-0">
        <img 
          src="/footer_athlete_finish.jpg" 
          alt="Athlete" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070A12] via-[#070A12]/90 to-[#070A12]/70" />
      </div>

      <div ref={contentRef} className="relative max-w-[760px] mx-auto text-center">
        <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 font-['Space_Grotesk']">
          Train Smarter. Start Today.
        </h2>
        <p className="text-slate-300 text-lg mb-8">
          Get your first AI-generated workout in under 2 minutes. No credit card required.
        </p>
        <Link to="/dashboard">
          <Button 
            size="lg"
            className="bg-cyan-400 text-slate-900 hover:bg-cyan-300 font-semibold px-8"
          >
            Start Free Trial
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </Link>

        <div className="mt-20 pt-8 border-t border-slate-800">
          <div className="flex flex-wrap justify-center gap-8 text-sm text-slate-400">
            <Link to="/dashboard" className="hover:text-cyan-400 transition-colors">Dashboard</Link>
            <Link to="/workouts" className="hover:text-cyan-400 transition-colors">Workouts</Link>
            <Link to="/exercises" className="hover:text-cyan-400 transition-colors">Exercises</Link>
            <Link to="/challenges" className="hover:text-cyan-400 transition-colors">Challenges</Link>
          </div>
          <p className="mt-8 text-xs text-slate-500">
            © 2026 AI Fitness Coach. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}

// Main Landing Page
export default function LandingPage() {
  useEffect(() => {
    const setupSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
            if (!inPinned) return value;
            
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out'
        }
      });
    };

    const timer = setTimeout(setupSnap, 100);
    
    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="relative bg-[#070A12] min-h-screen">
      <div className="fixed inset-0 bg-noise pointer-events-none z-[1000]" />
      <Navigation />
      
      <main className="relative">
        <HeroSection />
        
        <FeatureSection
          imageSrc="/planner_dumbbell_closeup.jpg"
          imagePosition="left"
          headline="Smart Workout Planner"
          body="Tell us your goal, schedule, and equipment. We build a progressive plan that updates as you improve."
          features={[
            { icon: <Zap className="w-5 h-5 text-cyan-400" />, title: 'AI-generated weekly schedule', desc: 'Automatically created based on your goals' },
            { icon: <Target className="w-5 h-5 text-cyan-400" />, title: 'Auto-progression based on performance', desc: 'Adapts as you get stronger' },
            { icon: <Dumbbell className="w-5 h-5 text-cyan-400" />, title: 'Swap exercises instantly', desc: 'Customize on the fly' },
          ]}
          cta="Build Your Plan"
          ctaLink="/workouts"
          zIndex={20}
        />
        
        <FeatureSection
          imageSrc="/library_exercise_demo.jpg"
          imagePosition="right"
          headline="Exercise Library"
          body="Browse hundreds of moves with video demos, form cues, and difficulty ratings. Filter by muscle group, equipment, or goal."
          pills={['Search exercises', 'Filter by muscle', 'Difficulty levels', 'Video demos']}
          cta="Explore the Library"
          ctaLink="/exercises"
          zIndex={30}
        />
        
        <FeatureSection
          imageSrc="/form_check_camera.jpg"
          imagePosition="left"
          headline="Real-Time Form Check"
          body="Use your camera for instant feedback. Our pose model detects alignment issues and gives cues to keep every rep safe."
          features={[
            { icon: <Camera className="w-5 h-5 text-cyan-400" />, title: 'Pose Guidance', desc: 'On-screen markers + voice cues' },
            { icon: <Shield className="w-5 h-5 text-cyan-400" />, title: 'Safety Alerts', desc: 'Range-of-motion warnings' },
          ]}
          cta="Try Form Check"
          ctaLink="/workouts"
          zIndex={40}
        />
        
        <FeatureSection
          imageSrc="/nutrition_meal_prep.jpg"
          imagePosition="right"
          headline="Nutrition & Recovery"
          body="Get macro-friendly meal suggestions, hydration reminders, and recovery drills—personalized to your training load."
          pills={['Protein', 'Carbs', 'Fats']}
          cta="See Nutrition Tools"
          ctaLink="/nutrition"
          zIndex={50}
        />
        
        <FeatureSection
          imageSrc="/dashboard_analytics_ui.jpg"
          imagePosition="left"
          headline="Progress Dashboard"
          body="Track volume, consistency, and strength trends. Know exactly when to push and when to deload."
          features={[
            { icon: <BarChart3 className="w-5 h-5 text-cyan-400" />, title: 'Volume', desc: 'Track your total workload' },
            { icon: <Activity className="w-5 h-5 text-cyan-400" />, title: 'Consistency', desc: 'Monitor your workout streaks' },
            { icon: <Trophy className="w-5 h-5 text-cyan-400" />, title: 'Personal Records', desc: 'Celebrate your achievements' },
          ]}
          cta="View Dashboard"
          ctaLink="/dashboard"
          zIndex={60}
        />
        
        <FeatureSection
          imageSrc="/community_group_class.jpg"
          imagePosition="right"
          headline="Community Challenges"
          body="Join leagues, hit team goals, and earn streaks. Accountability makes the difference."
          pills={['7-Day Core', 'Step League', 'Strength Bingo']}
          cta="Join a Challenge"
          ctaLink="/challenges"
          zIndex={70}
        />
        
        <PricingSection />
        <FooterSection />
      </main>
    </div>
  );
}
