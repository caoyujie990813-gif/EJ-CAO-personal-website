/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Menu, 
  BookOpen, 
  Cpu, 
  Globe, 
  Mail, 
  CheckCircle2, 
  ArrowUpRight, 
  Settings2, 
  History, 
  Map as MapIcon, 
  Languages, 
  ArrowLeft, 
  ArrowRight, 
  MapPin,
  Podcast,
  Wrench,
  ExternalLink,
  FileText,
  Search
} from "lucide-react";
import { useState, useEffect, ReactNode } from "react";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary-fixed-dim selection:text-on-primary-fixed">
      {/* Top Navigation Bar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'paper-texture shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="flex justify-between items-center px-8 max-w-7xl mx-auto">
          <div className="text-3xl text-black font-logo italic font-bold tracking-tight leading-none">EJ CAO</div>
          <div className="hidden md:flex items-center gap-12">
            <NavLink icon={<BookOpen size={18} />} label="人文研究" />
            <NavLink icon={<Cpu size={18} />} label="前沿探索" />
            <NavLink icon={<Globe size={18} />} label="世界足迹" />
            <NavLink icon={<Mail size={18} />} label="联系我" />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-stone-100/50 rounded-lg cursor-pointer transition-colors">
              <Menu size={24} className="text-stone-900" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative min-h-[100vh] flex flex-col justify-center items-center overflow-hidden pt-24 pb-20">
        <div className="absolute inset-0 z-0">
          <img 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-80" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWbMwcGOnPZldDrTXTJ23lrrSOkppk7R0OV8pKNaHdLz-5EbgESSSGRyxqakjVfqNrDPcZRE6kSSBxQJAWPBn3cVbnCWSfI2HZEiyIVNA1ep479oz-5ZPad13xClMxcH9Pj0nlquTmUQmA9a92ANH4MUBF73NWEwOPg8X6WYKq-z3wW88mG6JzhIYRC4IXPoN-IH8iIEDUv0V84VOMmHwDWUEqke5GjBn3n8I7VQUFyQvgV5lHAN9jDuYVb0Qjx4PjNpgwB9eOUuBD"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 digital-mist opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-surface/30 via-surface/10 to-surface"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl px-8 text-center flex flex-col items-center"
        >
          {/* Avatar */}
          <div className="mb-16">
            <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-primary/40 to-tertiary/40 shadow-2xl shadow-primary/10">
              <img 
                alt="EJ CAO Profile" 
                className="w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-surface shadow-inner" 
                src="https://lh3.googleusercontent.com/aida/ADBb0ugMvw1tSUEHVngnb4dAhnKP2B7nwbwxoF-lgJVhQVNI5ees1scRmOzIcoRPF4tgsTo5LnfB_Prh78aPi56wRTcBNAbMcqMSehGN4Kjb-zfsRYdB_dmbrJNdxFnFjKRVkPeGrnkG2K2t369V5kxQCbhUjX235ZVIvg_yqNooinEL7jrWsCl0jWReoZ4YS0alL-R4vFLaMIvLN5FNYsLoedafXWkF-yTfdjuMBva85a4sn-tj1soJSwvF-TbWkTzC2CHsfLPz9WRsbw"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-2 right-2 w-8 h-8 bg-primary rounded-full border-2 border-surface flex items-center justify-center shadow-lg">
                <CheckCircle2 size={16} className="text-on-primary" />
              </div>
            </div>
          </div>

          {/* Three Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full items-start mb-20 md:gap-0">
            <HeroColumn char="曹" title="Create" subtitle="future" />
            <HeroColumn char="禹" title="Youth" subtitle="wisdom" />
            <HeroColumn char="杰" title="Join" subtitle="innovation" />
          </div>

          <p className="font-body text-xl md:text-2xl text-on-surface-variant max-w-2xl mx-auto leading-relaxed italic -mt-8 mb-8">
            Wisdom of the Innovation, Vision for the Future
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-10 py-5 bg-gradient-to-br from-primary to-primary-container text-on-primary font-label text-xs font-bold uppercase tracking-widest rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform cursor-pointer">
              View Portfolio
            </button>
            <button className="px-10 py-5 bg-surface-container-highest text-on-surface font-label text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer">
              The Archive
            </button>
          </div>
        </motion.div>
      </header>

      {/* Humanities Research Section */}
      <section className="py-40 px-8 bg-surface overflow-hidden">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col items-center mb-32 text-center">
            <h2 className="font-cjk text-6xl md:text-7xl font-bold tracking-[0.2em] text-on-surface mb-8">人文研究</h2>
            <p className="font-body italic text-2xl text-on-surface-variant max-w-3xl leading-relaxed">我的文学研究关键词：时尚与诗学；声音与青春；技术与时代</p>
            <div className="w-24 h-px bg-primary/30 mt-12"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-y-16">
            {/* Featured Research Card */}
            <div className="md:col-span-8 group research-card flex flex-col bg-surface-container-low p-12 md:p-16 rounded-xl border border-stone-200/60 relative">
              <img 
                alt="Poetics of Coffee, Cigarettes, and Alcohol" 
                className="w-full aspect-video object-cover rounded-lg mb-8 shadow-sm border border-stone-200/40" 
                src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&q=80&w=1200&h=675"
                referrerPolicy="no-referrer"
              />
              <BookOpen className="absolute top-8 right-8 text-stone-200 group-hover:text-primary/20 transition-colors" size={40} />
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.3em] text-primary mb-6 block">博士论文 | 新意+深度+意义</span>
              <h3 className="font-cjk text-3xl md:text-4xl font-bold text-on-surface mb-8 leading-tight">咖啡、香烟、酒精与中国现代文学的诗学想象（1917-1949）</h3>
              <p className="font-body text-xl text-stone-600 mb-10 leading-relaxed max-w-3xl">作为“现代兴奋剂”的咖啡、香烟与酒精如何以其精神刺激功效，在现代文学中作为诗学装置激发并延展书写和想象的空间。探讨物质文化与感官体验如何重塑现代汉语的文学边界。</p>
              <div className="mt-auto flex items-center gap-3 text-primary group-hover:translate-x-2 transition-transform cursor-pointer">
                <span className="font-label text-xs uppercase tracking-[0.2em] font-bold">期待早日出版，欢迎交流</span>
                <ArrowUpRight size={16} />
              </div>
            </div>

            {/* Vertical Research Card */}
            <div className="md:col-span-4 group research-card flex flex-col bg-surface-container-high p-10 rounded-xl border border-stone-200/60 relative">
              <img 
                alt="Modern Turntable" 
                className="w-full aspect-square object-cover rounded-lg mb-8 shadow-sm border border-stone-200/40" 
                src="https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=800&h=800"
                referrerPolicy="no-referrer"
              />
              <Settings2 className="absolute top-8 right-8 text-stone-200 group-hover:text-tertiary/20 transition-colors" size={32} />
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.3em] text-tertiary mb-6 block">硕论课题 | 声音景观</span>
              <h3 className="font-cjk text-2xl font-bold text-on-surface mb-6 leading-snug">二十世纪三十年代中国的声音景观与青春文化</h3>
              <div className="space-y-3 font-body text-base text-stone-600 mb-8 italic">
                <p>• 民国时期声音技术的发展史</p>
                <p>• 中国左翼电影与青年抗战</p>
                <p>• 异域想象与“现代派”诗歌</p>
                <p>• 《黄河大合唱》的声音政治</p>
              </div>
              <div className="mt-auto flex items-center gap-3 text-tertiary group-hover:translate-x-2 transition-transform cursor-pointer">
                <span className="font-label text-xs uppercase tracking-[0.2em] font-bold">阅读已发表章节</span>
                <FileText size={16} />
              </div>
            </div>

            {/* Other Research Cards */}
            <ResearchCard 
              icon={<History size={32} />}
              tag="当代文学评论 | 青年评论"
              title="中国当代文学的青年写作与评论"
              description="合著评论集《我曾经和这个世界肝胆相照》。在《中国当代文学研究》等核心刊物发表十余篇学术论文，深耕新一代学人的文学批判视野。"
              color="primary"
              img="/book-cover.jpg"
            />

            <div className="md:col-span-8 group research-card flex flex-col bg-surface-container-low p-12 md:p-16 rounded-xl border border-stone-200/60 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-100/50 -skew-x-12 translate-x-1/2 z-0"></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <span className="font-label text-[12px] font-bold uppercase tracking-[0.4em] text-primary mb-4 block">人文教育 | HUMANITIES EDUCATION</span>
                    <h3 className="font-cjk text-4xl md:text-5xl font-bold text-on-surface leading-tight max-w-2xl">用创新与跨界探索教育的新可能</h3>
                  </div>
                  <BookOpen className="text-stone-300" size={48} />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
                  <div className="md:col-span-3 space-y-8">
                    <p className="font-body text-xl text-stone-600 leading-relaxed italic">
                      “守持初心，用人文学科的想象力拥抱更宽广的世界。”
                    </p>
                    <div className="pt-8 border-t border-stone-200">
                      <h4 className="font-cjk text-xl font-bold text-on-surface mb-4">复旦大学“毕业生之星”</h4>
                      <p className="font-body text-base text-stone-500 leading-relaxed">
                        作为 2021 届本科生代表，致力于将人文精神注入现代教育实践。在《通识教育评论》等平台发表多篇教研成果，探索跨学科人才培养的创新路径。
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <div className="bg-white/40 backdrop-blur-sm p-8 rounded-lg border border-stone-200/60">
                      <h4 className="font-label text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400 mb-6">媒体报道与社会影响</h4>
                      <ul className="space-y-4 font-body text-sm text-stone-600">
                        <li className="flex items-center gap-3 group/item cursor-pointer">
                          <div className="w-1 h-1 rounded-full bg-primary"></div>
                          <span className="group-hover:text-primary transition-colors">《三联生活周刊》深度采访</span>
                        </li>
                        <li className="flex items-center gap-3 group/item cursor-pointer">
                          <div className="w-1 h-1 rounded-full bg-primary"></div>
                          <span className="group-hover:text-primary transition-colors">中国教育电视台（CETV）专访</span>
                        </li>
                        <li className="flex items-center gap-3 group/item cursor-pointer">
                          <div className="w-1 h-1 rounded-full bg-primary"></div>
                          <span className="group-hover:text-primary transition-colors">《中国日报》海外版报道</span>
                        </li>
                        <li className="flex items-center gap-3 group/item cursor-pointer">
                          <div className="w-1 h-1 rounded-full bg-primary"></div>
                          <span className="group-hover:text-primary transition-colors">复旦大学官方媒体专题报道</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-16 flex items-center gap-3 text-primary group-hover:translate-x-2 transition-transform cursor-pointer">
                  <span className="font-label text-xs uppercase tracking-[0.2em] font-bold">查看详细教研档案</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* AI Exploration Section */}
      <section className="pt-32 pb-16 px-8 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="font-cjk text-5xl md:text-7xl text-on-surface font-bold tracking-tight">前沿探索</h2>
              <p className="font-body text-xl text-on-surface-variant mt-6 max-w-2xl italic">Exploring the intersection of LLMs, generative creative tools, and intelligent agent architectures.</p>
            </div>
            <div className="hidden md:block">
              <div className="w-32 h-px bg-primary/20 mb-4"></div>
              <span className="font-label text-[10px] uppercase tracking-[0.4em] font-bold text-primary">Frontier Exploration</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-b border-outline-variant/20">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            
            {/* Column 1: AI Works */}
            <div className="p-8 lg:p-12 lg:border-r border-outline-variant/20 flex flex-col">
              <div className="flex items-center gap-4 h-16 mb-12">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Cpu size={24} />
                </div>
                <div>
                  <h3 className="font-cjk text-2xl font-bold text-on-surface">AI 作品</h3>
                  <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Works & Projects</p>
                </div>
              </div>
              
              <div className="space-y-8">
                <ProjectCardMini 
                  title="Aura Dialog"
                  tag="LLM"
                  description="Cognitive reasoning interface for complex academic synthesis."
                  img="https://picsum.photos/seed/aura/800/600"
                />
                <ProjectCardMini 
                  title="Pulse Analytics"
                  tag="Agent"
                  description="Real-time autonomous agent network visualization."
                  img="https://picsum.photos/seed/pulse/800/600"
                />
                <ProjectCardMini 
                  title="Ink & Latent"
                  tag="Diffusion"
                  description="Generative calligraphy engine bridging tradition and code."
                  img="https://picsum.photos/seed/ink/800/600"
                />
              </div>

              <div className="mt-auto pt-12 flex justify-end">
                <div className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white hover:border-primary transition-all cursor-pointer group/btn">
                  <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* Column 2: AI Insights */}
            <div className="p-8 lg:p-12 lg:border-r border-outline-variant/20 flex flex-col">
              <div className="flex items-center gap-4 h-16 mb-12">
                <div className="w-12 h-12 rounded-2xl bg-tertiary/10 flex items-center justify-center text-tertiary shrink-0">
                  <BookOpen size={24} />
                </div>
                <div>
                  <h3 className="font-cjk text-2xl font-bold text-on-surface">启发与思考</h3>
                  <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Podcasts & Papers</p>
                </div>
              </div>

              <div className="space-y-6">
                <InsightItem 
                  icon={<Podcast size={18} />}
                  title="The AI Podcast: Andrej Karpathy"
                  desc="Future of LLM OS and software 2.0."
                  color="text-tertiary"
                />
                <InsightItem 
                  icon={<FileText size={18} />}
                  title="Attention Is All You Need"
                  desc="The foundational paper of Transformer."
                  color="text-tertiary"
                />
                <InsightItem 
                  icon={<Podcast size={18} />}
                  title="Latent Space: AI Engineering"
                  desc="Exploring the rise of the AI Engineer."
                  color="text-tertiary"
                />
                <InsightItem 
                  icon={<FileText size={18} />}
                  title="Generative Agents"
                  desc="Interactive Simulacra of Human Behavior."
                  color="text-tertiary"
                />
                <InsightItem 
                  icon={<Podcast size={18} />}
                  title="No Priors: Multimodal Future"
                  desc="The shift from text-only to world models."
                  color="text-tertiary"
                />
                <InsightItem 
                  icon={<FileText size={18} />}
                  title="Voyager: Open-Ended Embodied Agent"
                  desc="An LLM-powered agent in Minecraft."
                  color="text-tertiary"
                />
              </div>

              <div className="mt-auto pt-12 flex justify-end">
                <div className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-tertiary hover:text-white hover:border-tertiary transition-all cursor-pointer group/btn">
                  <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* Column 3: AI Tools */}
            <div className="p-8 lg:p-12 flex flex-col">
              <div className="flex items-center gap-4 h-16 mb-12">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                  <Wrench size={24} />
                </div>
                <div>
                  <h3 className="font-cjk text-2xl font-bold text-on-surface">生产力工具</h3>
                  <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Productivity Tools</p>
                </div>
              </div>

              <div className="space-y-8">
                <FeaturedToolCard 
                  name="Cursor"
                  category="AI Code Editor"
                  description="The world's best AI code editor, built on VS Code. It changes how I write every single line of code."
                  img="https://picsum.photos/seed/cursor/800/500"
                />

                <div className="grid grid-cols-2 gap-4">
                  <ToolCard name="Perplexity" category="Search" />
                  <ToolCard name="Midjourney" category="Image Gen" />
                  <ToolCard name="Claude 3.5" category="LLM" />
                  <ToolCard name="Linear" category="Management" />
                  <ToolCard name="Raycast" category="Utility" />
                  <ToolCard name="v0.dev" category="UI Gen" />
                </div>
              </div>

              <div className="mt-auto pt-12 flex justify-end">
                <div className="w-12 h-12 rounded-full border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:bg-secondary hover:text-white hover:border-secondary transition-all cursor-pointer group/btn">
                  <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* World Footprints Section */}
      <section className="pt-20 pb-40 px-8 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto text-center mb-24">
          <h2 className="font-cjk text-5xl md:text-7xl font-bold tracking-[0.1em] text-on-surface mb-8">
            世界足迹 World Exploration
          </h2>
          <p className="font-body italic text-2xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed">A mapping of human experience across physical borders, captured through the lens of a technologist.</p>
          <div className="w-24 h-px bg-primary/30 mx-auto mt-12"></div>
        </div>

        {/* Interactive Map */}
        <div className="max-w-7xl mx-auto mb-32">
          <div className="relative w-full aspect-[21/9] bg-surface-container-low rounded-[2rem] overflow-hidden shadow-inner border border-outline-variant/10">
            <img 
              alt="minimalist world map" 
              className="w-full h-full object-cover opacity-40 grayscale" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxW0LXez3XqffWp1pc57rKws-jUrEU3NIM5sYuFBvi5SyARpubipzvCjGsfzGsbHGMQakWJqC7clNk2JDwjLgGB0lXZt21cTCF29YG11L9HYV7lqwtSqIyUS4K92q9C04RdpjQrN8cOhq2XCWxiueQ75eggs77hTZL3iisaIX6KJbOhkDjDtclj10g85TZ_2ocpdmA1Ksfn75N-mARgL_9tH2lg9JhLxp_NsErm3AGcv1v3C5Bx0tW7KJE8ERqOBsZdmuUzFM9nZ_R"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0">
              {/* Europe */}
              <MapPinPoint top="30%" left="47%" label="UK" />
              <MapPinPoint top="35%" left="48%" label="France" />
              <MapPinPoint top="40%" left="46%" label="Portugal" />
              <MapPinPoint top="42%" left="47%" label="Spain" />
              <MapPinPoint top="40%" left="51%" label="Italy" />
              <MapPinPoint top="42%" left="56%" label="Turkey" />
              
              {/* Africa */}
              <MapPinPoint top="48%" left="51%" label="Tunisia" />
              <MapPinPoint top="50%" left="46%" label="Morocco" />
              
              {/* Americas */}
              <MapPinPoint top="25%" left="20%" label="Canada" />
              <MapPinPoint top="38%" left="20%" label="USA" />
              <MapPinPoint top="52%" left="25%" label="Cuba" />
              <MapPinPoint top="55%" left="20%" label="Mexico" />
              <MapPinPoint top="54%" left="26%" label="Jamaica" />
              <MapPinPoint top="62%" left="27%" label="Panama" />
              
              {/* Asia */}
              <MapPinPoint top="55%" left="72%" label="India" />
              <MapPinPoint top="75%" left="82%" label="Indonesia" />
              <MapPinPoint top="72%" left="78%" label="Singapore" />
              <MapPinPoint top="65%" left="77%" label="Thailand" />
              <MapPinPoint top="42%" left="85%" label="South Korea" />
            </div>
            <div className="absolute bottom-6 left-6 bg-surface-container-lowest/70 glass-morphism p-4 rounded-xl border border-white/20">
              <p className="font-label text-[10px] uppercase tracking-widest font-bold text-on-surface mb-2">Coordinates Recorded</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="font-body text-xs italic">Active Journal Entry</span>
              </div>
            </div>
          </div>
        </div>

        {/* Continent Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
            <div className="max-w-lg">
              <h2 className="font-cjk text-3xl font-bold tracking-tight mb-4 text-on-surface">Visual Narratives | 视觉叙事</h2>
              <p className="font-body text-lg text-on-surface-variant">旅行的灵魂在于地标之间的静谧瞬间。这些影像集合代表了全球探索中的光影与人文思考。</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ContinentCard 
              title="Europe | 欧洲"
              countries="英国、法国、葡萄牙、西班牙、意大利、土耳其"
              description="从伦敦的雾到地中海的阳光，在古典与现代的交汇处，记录文明的厚度与艺术的灵光。"
              img="https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1000&auto=format&fit=crop"
            />
            <ContinentCard 
              title="Americas | 美洲"
              countries="加拿大、美国、古巴、墨西哥、牙买加、巴拿马"
              description="横跨北美荒野与加勒比海的热情，在曼哈顿的天际线与哈瓦那的旧时光中，捕捉自由的节奏。"
              img="https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=1000&auto=format&fit=crop"
            />
            <ContinentCard 
              title="Asia | 亚洲"
              countries="印度、印尼、新加坡、泰国、韩国"
              description="从恒河的灵性到首尔的赛博，在古老传统与数字未来的碰撞中，探索东方叙事的无限可能。"
              img="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1000&auto=format&fit=crop"
            />
            <ContinentCard 
              title="Africa | 非洲"
              countries="突尼斯、摩洛哥"
              description="漫步在撒哈拉的边缘，在舍夫沙万的蓝与突尼斯的白之间，感受伊斯兰美学与沙漠之魂。"
              img="https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=1000&auto=format&fit=crop"
            />
          </div>
          <div className="mt-24 text-center">
            <button className="font-label text-[11px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors border-b border-primary/20 pb-1 cursor-pointer">Browse Full Gallery</button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-8 bg-surface-container-high/40">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="font-headline text-5xl font-extrabold tracking-tight text-on-surface mb-8">Start a Conversation</h2>
            <p className="font-body text-xl text-on-surface-variant mb-8 leading-relaxed">
              Whether it's about a venture partnership, a research inquiry, or a visual commission—I'd love to hear your thoughts.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-on-surface">
                <Mail className="text-primary" size={20} />
                <span className="font-label text-sm">hello@humantechnologist.io</span>
              </div>
              <div className="flex items-center gap-4 text-on-surface">
                <MapPin className="text-primary" size={20} />
                <span className="font-label text-sm">Zurich & San Francisco</span>
              </div>
            </div>
          </div>
          <form className="bg-surface-container-lowest p-10 rounded-2xl shadow-xl shadow-primary/5 space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-label text-[10px] uppercase tracking-widest text-stone-500">Name</label>
                <input className="w-full bg-surface-container-high border-none rounded-lg focus:ring-2 focus:ring-primary-fixed-dim font-body italic placeholder:text-stone-400 py-3 px-4 outline-none" placeholder="Your name..." type="text"/>
              </div>
              <div className="space-y-2">
                <label className="font-label text-[10px] uppercase tracking-widest text-stone-500">Subject</label>
                <select className="w-full bg-surface-container-high border-none rounded-lg focus:ring-2 focus:ring-primary-fixed-dim font-body italic py-3 px-4 outline-none">
                  <option>Collaborate</option>
                  <option>Inquiry</option>
                  <option>Say Hello</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-label text-[10px] uppercase tracking-widest text-stone-500">Message</label>
              <textarea className="w-full bg-surface-container-high border-none rounded-lg focus:ring-2 focus:ring-primary-fixed-dim font-body italic placeholder:text-stone-400 py-3 px-4 outline-none" placeholder="What's on your mind?" rows={4}></textarea>
            </div>
            <button className="w-full py-4 bg-primary-container text-on-primary font-label text-xs font-bold uppercase tracking-widest rounded-xl hover:scale-[1.01] transition-transform shadow-lg shadow-primary/10 cursor-pointer">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-stone-200/60 bg-surface">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl text-stone-900 font-logo">EJ CAO</div>
          <div className="flex gap-8">
            <a href="#" className="font-label text-[10px] uppercase tracking-widest text-stone-500 hover:text-primary transition-colors">LinkedIn</a>
            <a href="#" className="font-label text-[10px] uppercase tracking-widest text-stone-500 hover:text-primary transition-colors">Twitter</a>
            <a href="#" className="font-label text-[10px] uppercase tracking-widest text-stone-500 hover:text-primary transition-colors">GitHub</a>
          </div>
          <p className="font-label text-[10px] uppercase tracking-widest text-stone-400">© 2026 EJ CAO. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function NavLink({ icon, label }: { icon: ReactNode, label: string }) {
  return (
    <a className="font-medium tracking-widest text-stone-500 hover:text-primary transition-all duration-300 hover:scale-105 relative group font-body text-xl flex items-center gap-2" href="#">
      {icon}
      {label}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
    </a>
  );
}

function HeroColumn({ char, title, subtitle }: { char: string, title: string, subtitle: string }) {
  return (
    <div className="scroll-column flex flex-col items-center group md:px-2">
      <div className="ink-char text-8xl md:text-9xl mb-6 opacity-90 transition-transform duration-700 group-hover:scale-105">{char}</div>
      <div className="mt-4">
        <h3 className="font-sans-cjk font-bold text-xl md:text-2xl tracking-[0.3em] text-on-surface">
          <div className="flex flex-col items-center leading-none">
            <div className="flex items-center mb-2">
              <span className="text-6xl md:text-8xl font-calligraphy bg-gradient-to-b from-stone-900 via-stone-700 to-stone-500 bg-clip-text text-transparent leading-none mr-1 md:mr-2" style={{ background: 'linear-gradient(rgb(139, 0, 0), rgb(51, 51, 51))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {title.charAt(0)}
              </span>
              <span className="text-sm md:text-base tracking-[0.4em] text-on-surface/90 font-bold uppercase whitespace-nowrap">{title.slice(1)}</span>
            </div>
            <span className="text-sm md:text-base tracking-[0.4em] text-on-surface/90 font-bold uppercase whitespace-nowrap">{subtitle}</span>
          </div>
        </h3>
      </div>
    </div>
  );
}

function ResearchCard({ icon, tag, title, description, color, colSpan = "md:col-span-4", bg = "bg-surface-container-high", img }: { icon: ReactNode, tag: string, title: string, description: string, color: 'primary' | 'tertiary', colSpan?: string, bg?: string, img?: string }) {
  const colorClass = color === 'primary' ? 'text-primary' : 'text-tertiary';
  const hoverColorClass = color === 'primary' ? 'group-hover:text-primary/20' : 'group-hover:text-tertiary/20';

  return (
    <div className={`${colSpan} group research-card flex flex-col h-full ${bg} p-10 rounded-xl border border-stone-200/60 relative`}>
      <div className={`absolute top-8 right-8 text-stone-200 ${hoverColorClass} transition-colors`}>
        {icon}
      </div>
      {img && (
        <div className="w-full aspect-[3/4] mb-8 overflow-hidden rounded-lg shadow-md border border-stone-200/40">
          <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" referrerPolicy="no-referrer" />
        </div>
      )}
      <span className={`font-label text-[11px] font-bold uppercase tracking-[0.3em] ${colorClass} mb-6 block`}>{tag}</span>
      <h3 className="font-cjk text-2xl font-bold text-on-surface mb-6 leading-snug">{title}</h3>
      <p className="font-body text-base text-stone-600 mb-8 leading-relaxed">{description}</p>
      <div className={`mt-auto flex items-center gap-3 ${colorClass} group-hover:translate-x-2 transition-transform cursor-pointer`}>
        <span className="font-label text-xs uppercase tracking-[0.2em] font-bold">查看详情</span>
        <ArrowUpRight size={14} />
      </div>
    </div>
  );
}

function InsightItem({ icon, title, desc, color }: { icon: ReactNode, title: string, desc: string, color: string }) {
  return (
    <div className="group bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/10 hover:border-tertiary/30 transition-all cursor-pointer">
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl bg-surface-container-high ${color}`}>
          {icon}
        </div>
        <div>
          <h4 className="font-body font-bold text-on-surface group-hover:text-tertiary transition-colors leading-tight">{title}</h4>
          <p className="font-body text-xs text-on-surface-variant mt-2 line-clamp-2">{desc}</p>
        </div>
      </div>
    </div>
  );
}

function ProjectCardMini({ title, tag, description, img }: { title: string, tag: string, description: string, img: string }) {
  return (
    <div className="group bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 hover:shadow-xl transition-all duration-300">
      <div className="aspect-[16/10] overflow-hidden relative">
        <img src={img} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
        <div className="absolute top-3 left-3">
          <span className="bg-black/40 backdrop-blur-md text-white text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-full border border-white/20">{tag}</span>
        </div>
      </div>
      <div className="p-5">
        <h4 className="font-body font-bold text-on-surface group-hover:text-primary transition-colors">{title}</h4>
        <p className="font-body text-xs text-on-surface-variant mt-1 line-clamp-2">{description}</p>
      </div>
    </div>
  );
}

function FeaturedToolCard({ name, category, description, img }: { name: string, category: string, description: string, img: string }) {
  return (
    <div className="group bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/10 hover:shadow-xl transition-all duration-300">
      <div className="aspect-[16/9] overflow-hidden">
        <img src={img} alt={name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" referrerPolicy="no-referrer" />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-body font-bold text-on-surface group-hover:text-secondary transition-colors">{name}</h4>
          <span className="font-label text-[9px] uppercase tracking-wider text-secondary font-bold">{category}</span>
        </div>
        <p className="font-body text-xs text-on-surface-variant leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function ToolCard({ name, category }: { name: string, category: string }) {
  return (
    <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10 hover:border-secondary/30 transition-all cursor-pointer group">
      <div className="flex flex-col gap-1">
        <span className="font-body font-bold text-sm text-on-surface group-hover:text-secondary transition-colors">{name}</span>
        <span className="font-label text-[9px] uppercase tracking-wider text-on-surface-variant">{category}</span>
      </div>
    </div>
  );
}

function ProjectCard({ tag, title, description, img, offset = "", tagColor = "bg-primary/10 text-primary border-primary/20" }: { tag: string, title: string, description: string, img: string, offset?: string, tagColor?: string }) {
  return (
    <div className={`product-card group bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-outline-variant/10 ${offset}`}>
      <div className="aspect-[4/3] bg-stone-100 overflow-hidden relative border-b border-outline-variant/10">
        <img alt={title} className="w-full h-full object-cover" src={img} referrerPolicy="no-referrer" />
        <div className="absolute top-4 left-4">
          <span className={`${tagColor} font-label text-[9px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded-full backdrop-blur-md border`}>{tag}</span>
        </div>
      </div>
      <div className="p-8">
        <h3 className="font-body text-2xl text-on-surface mb-2">{title}</h3>
        <p className="font-body italic text-sm text-on-surface-variant">{description}</p>
      </div>
    </div>
  );
}

function MapPinPoint({ top, left, label }: { top: string, left: string, label: string }) {
  return (
    <div className="absolute group cursor-pointer" style={{ top, left }}>
      <div className="w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_12px_rgba(148,68,46,0.6)]"></div>
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-surface-container-lowest px-3 py-1 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        <span className="font-headline font-bold text-[10px] uppercase tracking-wider">{label}</span>
      </div>
    </div>
  );
}

function ContinentCard({ title, countries, description, img, colSpan = "md:col-span-1" }: { title: string, countries: string, description: string, img: string, colSpan?: string }) {
  return (
    <div className={`${colSpan} group relative overflow-hidden rounded-3xl bg-surface-container-low border border-outline-variant/10 hover:shadow-2xl transition-all duration-500`}>
      <div className="aspect-[16/9] overflow-hidden">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-500"></div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white translate-y-6 group-hover:translate-y-0 transition-all duration-500">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-px bg-primary/60"></div>
          <span className="font-label text-[10px] uppercase tracking-[0.3em] font-bold text-primary-container/90">{countries}</span>
        </div>
        <h3 className="font-cjk text-3xl font-bold mb-4 tracking-tight">{title}</h3>
        <p className="font-body text-sm text-white/70 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed max-w-md">
          {description}
        </p>
      </div>
    </div>
  );
}

function AlbumCard({ colSpan, aspect, img, title, quote, offset = "" }: { colSpan: string, aspect: string, img: string, title: string, quote: string, offset?: string }) {
  return (
    <div className={`${colSpan} group cursor-pointer ${offset}`}>
      <div className={`relative ${aspect} overflow-hidden rounded-xl bg-surface-container-low mb-6`}>
        <img alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={img} referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="font-cjk text-2xl font-bold text-on-surface">{title}</h3>
        <p className="font-body italic text-lg text-on-surface-variant">"{quote}"</p>
      </div>
    </div>
  );
}
