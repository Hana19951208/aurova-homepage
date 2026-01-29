import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { useTheme } from '@/contexts/ThemeContext';

const highlights = [
  'AI 工具的深度测评与实战指南',
  '产品经理的进阶心法与职场思考',
  '最新的科技资讯与行业洞察',
  '使用vibe coding让想法从0%变成100%',
];

export function About() {
  const { theme } = useTheme();
  
  return (
    <section id="about" className={`relative py-24 md:py-32 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-black' : 'bg-white'
    }`}>
      <div className="max-w-[800px] mx-auto px-6 lg:px-8">
        <ScrollReveal>
          {/* Section Label */}
          <motion.p
            className={`text-xs uppercase tracking-[0.2em] mb-8 text-center transition-colors duration-300 ${
              theme === 'dark' ? 'text-white/50' : 'text-black/50'
            }`}
          >
            关于我
          </motion.p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          {/* Main Text */}
          <div className={`text-lg md:text-xl leading-relaxed mb-8 space-y-6 transition-colors duration-300 ${
            theme === 'dark' ? 'text-white/90' : 'text-black/90'
          }`}>
            <p>
              我是Aiming的下一行，一名拥有11年产品经验的大厂产品经理。
            </p>
            <p>
              我专注于{' '}
              <span className={theme === 'dark' ? 'text-[#4ADE80]' : 'text-[#16A34A]'}>
                产品设计
              </span>
              {' '}与{' '}
              <span className={theme === 'dark' ? 'text-[#4ADE80]' : 'text-[#16A34A]'}>
                AI技术
              </span>
              {' '}的结合，致力于探索如何通过人工智能提升产品体验和工作效率。
            </p>
            <p className={theme === 'dark' ? 'text-white/70' : 'text-black/70'}>
              在我的社交媒体账号，我会分享：
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          {/* Highlights List */}
          <ul className="space-y-3 mb-8">
            {highlights.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex items-center gap-3 ${
                  theme === 'dark' ? 'text-white/80' : 'text-black/80'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                  theme === 'dark' ? 'bg-[#4ADE80]' : 'bg-[#16A34A]'
                }`} />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          {/* Closing */}
          <p className={`text-center transition-colors duration-300 ${
            theme === 'dark' ? 'text-white/70' : 'text-black/70'
          }`}>
            欢迎关注我，一起见证 AI 时代的无限可能。
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
