import { ScrollReveal } from '@/components/ScrollReveal';
import { ArticleCard } from '@/components/ArticleCard';
import { useTheme } from '@/contexts/ThemeContext';

const articles = [
  {
    title: '大模型真的会"偷"你的想法吗？🤔',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=340&fit=crop',
    href: 'https://www.xiaohongshu.com/discovery/item/6962828b000000000a03ffbe',
  },
  {
    title: '我不信AI的嘴！如何让大模型不要胡说八道',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&h=340&fit=crop',
    href: 'https://www.xiaohongshu.com/explore/696ca5e1000000001a027292',
  },
  {
    title: '世上本没有"AI产品经理"',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=340&fit=crop',
    href: 'https://www.xiaohongshu.com/explore/6974e6f1000000000e00d8f6',
  },
];

export function Latest() {
  const { theme } = useTheme();
  
  return (
    <section id="latest" className={`relative py-24 md:py-32 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-black' : 'bg-white'
    }`}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300 ${
              theme === 'dark' ? 'text-white' : 'text-black'
            }`}>
              最新动态
            </h2>
          </div>
        </ScrollReveal>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, index) => (
            <ScrollReveal key={article.title} delay={index * 0.1}>
              <ArticleCard
                title={article.title}
                image={article.image}
                href={article.href}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
