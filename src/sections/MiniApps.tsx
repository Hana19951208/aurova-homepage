import { ScrollReveal } from '@/components/ScrollReveal';
import { ToolCard } from '@/components/ToolCard';
import { useTheme } from '@/contexts/ThemeContext';

const miniApps = [
  {
    name: '图灵闪电抠图',
    description: '一个抠图、换背景、压缩、去水印的小工具',
    tags: ['微信小程序', '图片处理', '工具'],
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V5h14v14z"/>
        <path d="M7.5 15.5h9v-1h-9v1zm0-4h9v-1h-9v1zm0-4h9v-1h-9v1z"/>
      </svg>
    ),
    href: '#',
  },
];

export function MiniApps() {
  const { theme } = useTheme();
  
  return (
    <section id="miniapps" className={`relative py-24 md:py-32 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-black' : 'bg-white'
    }`}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300 ${
              theme === 'dark' ? 'text-white' : 'text-black'
            }`}>
              我vibe的小工具
            </h2>
            <p className={`max-w-2xl mx-auto transition-colors duration-300 ${
              theme === 'dark' ? 'text-white/60' : 'text-black/60'
            }`}>
              这些是我使用vibe coding开发的一些实用小工具，希望能帮助到你
            </p>
          </div>
        </ScrollReveal>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {miniApps.map((app, index) => (
            <ScrollReveal key={app.name} delay={index * 0.1}>
              <ToolCard
                name={app.name}
                description={app.description}
                tags={app.tags}
                icon={app.icon}
                href={app.href}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
