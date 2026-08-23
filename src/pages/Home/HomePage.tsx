import React, { useState, useRef, useEffect } from 'react';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import { siteConfig } from '../../constants/site';
import { Button } from '../../components/common/Button';
import { Card } from '../../components/common/Card';
import { useHome } from './hooks/useHome';
import { EditorMockup } from './components/EditorMockup';
import { ActivityMonitor } from './components/ActivityMonitor';
import { cn } from '../../utils/cn';
import { useTheme } from '../../hooks/useTheme';
import { skillsData } from '../../data/skills';
import { Badge } from '../../components/common/Badge';

export function HomePage() {
  const { resolvedTheme } = useTheme();
  const {
    navigate,
    stats
  } = useHome();

  const [activeTab, setActiveTab] = useState(skillsData[0]?.id || 'languages');

  const tabsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = tabsContainerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      container.scrollLeft += delta;
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, []);



  const activeCategory = skillsData.find(cat => cat.id === activeTab);
  const selectedCategorySkills = activeCategory ? activeCategory.skills : [];

  const getSkillLevelColor = (level?: string) => {
    switch (level) {
      case 'advanced': return 'primary';
      case 'intermediate': return 'secondary';
      case 'beginner': return 'purple';
      default: return 'outline';
    }
  };

  return (
    <div className="flex flex-col gap-5 max-w-4xl mx-auto animate-fade-in-up">
      {/* Hero Terminal Panel */}
      <Card hoverGlow={false} className="p-0 border border-brand-border-dark overflow-hidden font-mono text-xs md:text-sm">
        {/* Terminal Header */}
        <div className="bg-brand-bg-dark/80 px-4 py-2 border-b border-brand-border-dark flex items-center justify-between select-none">
          <span className="text-slate-500 font-bold">bash - arjun.sh</span>
          <span className="text-slate-600 text-[10px]">utf-8</span>
        </div>

        {/* Terminal Body */}
        <div className="p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 text-slate-300 items-center">
          {/* Left: Terminal Output / Details */}
          <div className="lg:col-span-7 flex flex-col gap-6 w-full">
            <div>
              <div className="text-slate-500 mb-1 select-none">~/portfolio</div>
              <div className="flex items-center gap-2">
                <span className="text-brand-accent-primary font-bold">$</span>
                <span className="text-slate-100 font-semibold">whoami</span>
              </div>
            </div>

            <div className="font-sans flex flex-col gap-4">
              <h2 className="text-3xl md:text-5xl font-mono font-bold tracking-tight leading-normal pb-2 select-none flex items-center">
                <span className={cn(
                  "bg-gradient-to-r bg-clip-text text-transparent font-extrabold transition-all duration-300",
                  resolvedTheme === 'dark'
                    ? "from-white via-slate-200 to-brand-accent-primary drop-shadow-[0_0_15px_rgba(16,185,129,0.15)]"
                    : "from-slate-50 via-slate-200 to-brand-accent-primary"
                )}>
                  {siteConfig.name}
                </span>
              </h2>
              <div className="flex items-center gap-2 text-brand-accent-primary font-mono text-sm md:text-base font-bold">
                <span>{`[${siteConfig.role}]`}</span>
              </div>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                {siteConfig.tagline} I build highly optimized, secure, and clean web applications using React, TypeScript, and Microsoft technologies.
              </p>
            </div>

            <div className="font-mono text-xs flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-2 bg-brand-bg-panelLight border border-brand-border-dark px-3 py-1.5 rounded select-none">
                <span className="w-2 h-2 rounded-full bg-brand-accent-primary animate-subtle-pulse" />
                <span className="text-slate-400">Available:</span>
                <span className="text-white font-bold">Full-Time</span>
              </div>
              <div className="flex items-center gap-2 bg-brand-bg-panelLight border border-brand-border-dark px-3 py-1.5 rounded select-none">
                <span className="text-brand-accent-secondary font-bold">@</span>
                <span className="text-slate-400">Location:</span>
                <span className="text-white font-bold">{siteConfig.location}</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-3 pt-4 select-none">
              <Button
                variant="primary"
                rightIcon={<FiArrowRight />}
                onClick={() => navigate('/projects')}
              >
                Explore Projects
              </Button>
              <Button
                variant="secondary"
                leftIcon={<FiMail />}
                onClick={() => navigate('/contact')}
              >
                Send Message
              </Button>
            </div>
          </div>

          {/* Right: Code Editor Panel (Mockup) */}
          <EditorMockup />
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              hoverGlow={true}
              glowColor={stat.glowColor}
              className="flex items-center gap-3 p-3 border border-brand-border-dark bg-brand-bg-panel relative overflow-hidden group select-none w-full h-full"
            >
              {/* Left: Icon Outline Wrapper */}
              <div className="w-9 h-9 rounded-lg border border-slate-700/80 bg-slate-900/40 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5">
                <Icon className={cn("text-base", stat.color || "text-white")} />
              </div>

              {/* Right: Horizontal Stats content */}
              <div className="flex flex-wrap items-baseline gap-x-1.5 font-sans min-w-0">
                <span className="text-lg font-extrabold text-white leading-none tracking-tight">
                  {stat.count}
                </span>
                <span className="text-xs text-slate-400 font-mono tracking-wide">
                  {stat.label}
                </span>
                <span className={cn("text-[10px] font-mono", stat.subLabelClass)}>
                  ({stat.subLabel})
                </span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Footer Split Grid: Quotes & Current Tech Stack */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch min-w-0"> 
  {/* Activity / Contributions Monitor Widget */} 
  <ActivityMonitor /> 
 
  {/* Tech Stack Widget */} 
  <Card hoverGlow={true} glowColor="primary" className="border border-brand-border-dark bg-brand-bg-panel/40 p-4 md:p-5 font-mono text-xs select-none flex flex-col h-[240px] gap-3 min-w-0 overflow-hidden"> 
    {/* Top Line: Header */} 
    <div className="flex items-center justify-between gap-3 shrink-0"> 
      <div className="flex items-center gap-2 min-w-0"> 
        <span className="text-brand-accent-primary font-bold">//</span> 
        <span className="text-slate-300 font-bold uppercase tracking-wider text-[11px] md:text-xs truncate">Current Tech Stack</span> 
      </div> 
      <span className="text-[9px] text-slate-500 font-mono shrink-0">active_env: production</span> 
    </div> 
 
    {/* Middle Line: Tabs list */} 
    <div  
      ref={tabsContainerRef} 
      className="flex w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden gap-1 border-b border-brand-border-dark pb-2 scrollbar-none shrink-0 touch-pan-x cursor-grab active:cursor-grabbing" 
      onWheel={(e) => { 
        if (e.deltaY !== 0) { 
          e.currentTarget.scrollLeft += e.deltaY; 
          e.preventDefault(); 
        } 
      }} 
    > 
      {skillsData.map((category) => { 
        const Icon = category.icon; 
        const isActive = activeTab === category.id; 
        const shortTitle = category.title.split(' ')[0]; 
        return ( 
          <button 
            key={category.id} 
            onClick={() => setActiveTab(category.id)} 
            className={cn( 
              "flex items-center gap-1.5 px-2.5 py-1 rounded text-[10px] md:text-[11px] transition-all border font-mono select-none outline-none shrink-0 whitespace-nowrap", 
              isActive 
                ? "bg-brand-accent-primary/10 border-brand-accent-primary/30 text-brand-accent-primary font-bold shadow-[0_0_8px_rgba(16,185,129,0.1)]" 
                : "bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/20" 
            )} 
          > 
            <Icon className="text-[10px] md:text-[11px]" /> 
            <span>{shortTitle}</span> 
          </button> 
        ); 
      })} 
    </div> 
 
    {/* Bottom Line: Skills Badge List */} 
    <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden pr-2 py-1 content-start scrollbar-thin"> 
      <div className="flex flex-wrap gap-1.5"> 
        {selectedCategorySkills.map((skill) => ( 
          <Badge 
            key={skill.name} 
            variant={getSkillLevelColor(skill.level)} 
            size="sm" 
            className="select-none hover:scale-105 transition-all duration-200" 
            title={`Level: ${skill.level || 'intermediate'}`} 
          > 
            {skill.name} 
          </Badge> 
        ))} 
      </div> 
    </div> 
  </Card> 
</div>
    </div>
  );
}

export default HomePage;
