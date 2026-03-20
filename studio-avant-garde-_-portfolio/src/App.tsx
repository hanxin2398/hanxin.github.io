import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { cn, PROJECTS, Project } from './constants';

const CATEGORIES = ['All', ...Array.from(new Set(PROJECTS.map(project => project.category)))];

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('.hover-trigger')) {
        setIsHovering(true);
        setCursorText(target.getAttribute('data-cursor') || 'EXPLORE');
      } else {
        setIsHovering(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center overflow-hidden"
      animate={{
        x: position.x - (isHovering ? 40 : 16),
        y: position.y - (isHovering ? 40 : 16),
        width: isHovering ? 80 : 32,
        height: isHovering ? 80 : 32,
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
    >
      {isHovering && (
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[10px] font-bold text-black uppercase tracking-tighter"
        >
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
};

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full p-8 flex justify-between items-start z-50 mix-difference text-white pointer-events-none">
    <div className="pointer-events-auto">
      <h1 className="font-display font-extrabold text-2xl tracking-tighter leading-none">
        工作室<br />先锋
      </h1>
    </div>
    <div className="flex flex-col items-end gap-2 pointer-events-auto font-bold text-xs tracking-widest uppercase">
      <a href="#work" className="hover:line-through">作品</a>
      <a href="#about" className="hover:line-through">关于</a>
      <a href="#contact" className="hover:line-through">联系</a>
    </div>
  </nav>
);

interface ProjectSectionProps {
  project: Project;
  onOpen: (p: Project | null) => void;
}

const ProjectSection: React.FC<ProjectSectionProps> = ({ 
  project, 
  onOpen 
}) => {
  return (
    <motion.div 
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
      className="relative overflow-hidden rounded-2xl"
      style={{ backgroundColor: project.color }}
    >
      <div className="p-6">
        <div 
          className="hover-trigger relative w-full aspect-[3/4] overflow-hidden group bg-black/5 rounded-xl cursor-pointer"
          data-cursor="VIEW"
          onClick={() => onOpen(project)}
        >
          {project.video ? (
            <video 
              src={project.video} 
              autoPlay 
              loop 
              muted 
              playsInline
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <motion.img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Project Info */}
        <div className="mt-6">
          <h3 className="font-display font-extrabold text-2xl md:text-3xl tracking-tighter leading-none uppercase">
            {project.title}
          </h3>
          <p className="text-sm font-bold mt-2 tracking-widest opacity-70">{project.category}</p>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectDetail = ({ 
  project, 
  onClose 
}: { 
  project: Project; 
  onClose: () => void 
}) => {
  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
      className="fixed inset-0 z-[100] overflow-y-auto"
      style={{ backgroundColor: project.color }}
    >
      <div className="min-h-screen p-8 md:p-20 flex flex-col">
        <button 
          onClick={onClose}
          className="fixed top-8 right-8 z-[110] mix-difference text-white hover:rotate-90 transition-transform duration-500"
        >
          <X size={48} strokeWidth={1} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <span className="text-xs font-bold tracking-[0.5em] opacity-50 uppercase">{project.category}</span>
              <h2 className="font-display font-black text-6xl md:text-8xl lg:text-[10vw] leading-[0.85] tracking-tighter mt-4">
                {project.title.split(' ').map((word, i) => (
                  <span key={i} className="block">{word}</span>
                ))}
              </h2>
            </motion.div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xl md:text-2xl lg:text-3xl font-medium leading-tight max-w-xl"
            >
              {project.description}
            </motion.p>
          </div>

          <div className="space-y-12">
            {project.details.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-full aspect-[4/5] bg-black/10 rounded-xl overflow-hidden"
              >
                {item.includes('.mp4') || item.includes('.mov') ? (
                  <video 
                    src={item} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img 
                    src={item} 
                    alt={`${project.title} detail ${i}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <footer className="mt-32 md:mt-40 border-t border-black/10 pt-16 md:pt-20 pb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="font-display font-black text-3xl md:text-4xl">NEXT PROJECT</div>
          <button className="flex items-center gap-4 group">
            <span className="text-lg md:text-xl font-bold group-hover:mr-4 transition-all duration-300">EXPLORE MORE</span>
            <ArrowRight size={24} md:size={32} />
          </button>
        </footer>
      </div>
    </motion.div>
  );
};

const CategoryNavigation = ({ 
  categories, 
  activeCategory, 
  onCategoryChange 
}: { 
  categories: string[]; 
  activeCategory: string; 
  onCategoryChange: (category: string) => void; 
}) => (
  <div className="fixed top-24 left-0 w-full flex justify-center z-40 mix-difference text-white pointer-events-auto px-4">
    <div className="flex flex-wrap gap-4 md:gap-8 px-4 md:px-8 py-3 md:py-4 bg-black/50 backdrop-blur-sm rounded-full justify-center">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`text-xs md:text-sm font-bold tracking-widest uppercase transition-all duration-300 ${activeCategory === category ? 'text-white scale-110' : 'text-white/60 hover:text-white'}`}
        >
          {category}
        </button>
      ))}
    </div>
  </div>
);

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showCategoryNav, setShowCategoryNav] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // 滚动监听
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowScrollTop(scrollPosition > 300);
      setShowCategoryNav(scrollPosition < 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 随机排序函数
  const shuffleArray = (array: Project[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const filteredProjects = activeCategory === 'All' 
    ? shuffleArray(PROJECTS) 
    : shuffleArray(PROJECTS.filter(project => project.category === activeCategory));

  return (
    <main className="relative">
      <CustomCursor />
      <Navbar />
      <motion.div
        initial={{ opacity: 1, y: 0 }}
        animate={{ 
          opacity: showCategoryNav ? 1 : 0, 
          y: showCategoryNav ? 0 : -20 
        }}
        transition={{ duration: 0.3 }}
      >
        <CategoryNavigation 
          categories={CATEGORIES} 
          activeCategory={activeCategory} 
          onCategoryChange={setActiveCategory} 
        />
      </motion.div>
      
      <div ref={containerRef} className="container mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredProjects.map((project) => (
            <ProjectSection 
              key={project.id} 
              project={project} 
              onOpen={setSelectedProject} 
            />
          ))}
        </div>

        {/* About Section */}
        <section className="mt-32 md:mt-40 bg-black text-white p-8 md:p-12 lg:p-20 rounded-2xl md:rounded-3xl">
          <div className="max-w-6xl w-full">
            <h2 className="font-display font-black text-[15vw] md:text-[12vw] leading-none tracking-tighter mb-8 md:mb-12">
              超越<br />表面
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
              <p className="text-xl md:text-2xl lg:text-4xl font-bold leading-tight">
                我们是一家总部位于纽约的设计工作室，专注于视觉识别、包装和数字体验设计。
              </p>
              <div className="space-y-6 md:space-y-8 text-base md:text-lg opacity-70">
                <p>
                  我们的方法植根于形式的纯粹性和色彩的力量。我们去除噪音，揭示我们接触的每个品牌的核心本质。
                </p>
                <div className="flex flex-col gap-2 font-mono text-xs uppercase tracking-widest">
                  <span>受五角设计启发</span>
                  <span>先锋美学</span>
                  <span>纽约市</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>

      {/* Footer / Contact Overlay (Optional) */}
      <footer className="fixed bottom-8 left-8 z-50 mix-difference text-white pointer-events-none">
        <p className="text-[10px] font-bold tracking-[0.5em] uppercase">© 2026 先锋工作室</p>
      </footer>

      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ 
          opacity: showScrollTop ? 1 : 0, 
          scale: showScrollTop ? 1 : 0.8,
          display: showScrollTop ? 'flex' : 'none'
        }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 mix-difference text-white bg-black/50 backdrop-blur-sm p-4 rounded-full hover:bg-black/80 transition-all duration-300"
        data-cursor="顶部"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="m18 15-6-6-6 6"/>
        </svg>
      </motion.button>
    </main>
  );
}
