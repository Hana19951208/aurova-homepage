import { motion } from 'framer-motion';
import { ScrollReveal } from '@/components/ScrollReveal';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

const steps = [
  {
    number: '01',
    title: '通识入门 · 找 Karpathy',
    description:
      'Andrej Karpathy是OpenAI的创始成员，但他能把技术讲得像白开水一样通透。强推他三小时的科普《Deep Dive into LLMs》，看完你对Token、训练原理这些概念就全懂了，瞬间通透。',
    resource: {
      name: 'Deep Dive into LLMs like ChatGPT',
      author: 'Andrej Karpathy',
      tags: ['入门', '原理', '必看'],
      description: '最好的LLM入门科普视频，没有之一。解释了语言模型是如何训练的，以及ChatGPT是如何构建的。',
      links: [
        { label: 'Youtube', href: 'https://www.youtube.com/watch?v=7xTGNNLPyMI' },
        { label: 'Bilibili (搬运)', href: 'https://www.bilibili.com/video/BV19ZN8eVEsS' },
      ],
    },
  },
  {
    number: '02',
    title: '深度钻研 · 看李宏毅',
    description:
      '台大的李宏毅老师。他的《生成式人工智能导论》一定要看。他幽默得像个段子手，能让你像追剧一样把枯燥的底层逻辑刷完。',
    resource: {
      name: '生成式人工智能导论',
      author: '李宏毅 (Hung-yi Lee)',
      tags: ['进阶', '理论', '全套课程'],
      description: '深入浅出地讲解生成式AI的原理与应用，非常适合想要深入了解AI产品的学习者。',
      links: [
        { label: 'Youtube Channel', href: 'https://www.youtube.com/@HungyiLeeNTU' },
        { label: 'Bilibili Channel', href: 'https://b23.tv/lRukXEw' },
      ],
    },
  },
];

const newsletters = [
  {
    name: '数字生命卡兹克',
    type: '公众号',
    description: '实操技巧非常多，经常分享最新的AI工具和落地案例。',
    link: 'https://mp.weixin.qq.com/s/Ne7zwBVJLu12OOR_S7vTXw',
  },
  {
    name: '十字路口',
    type: '公众号',
    description: '行业访谈很有深度，探讨AI对各行各业的深远影响。',
    link: 'https://mp.weixin.qq.com/s/nD-s3AnUg73Iy9YLLYppQw',
  },
  {
    name: '机器之心',
    type: '公众号',
    description: '国内AI媒体之一，覆盖学术界和产业界的前沿资讯。',
    link: 'https://mp.weixin.qq.com/s/rPhrpvubjoz6IA5hS2DFvA',
  },
];

export function Learning() {
  const { theme } = useTheme();
  
  return (
    <section id="learning" className={`relative py-24 md:py-32 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-black' : 'bg-white'
    }`}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 transition-colors duration-300 ${
              theme === 'dark' ? 'text-white' : 'text-black'
            }`}>
              学习资源
            </h2>
            <p className={`max-w-2xl mx-auto transition-colors duration-300 ${
              theme === 'dark' ? 'text-white/60' : 'text-black/60'
            }`}>
              极简AI学习路径，从入门到精通，帮你建立完整的知识体系。
            </p>
          </div>
        </ScrollReveal>

        {/* Steps */}
        <div className="space-y-16 mb-16">
          {steps.map((step, index) => (
            <ScrollReveal key={step.number} delay={index * 0.1}>
              <div className="grid md:grid-cols-[120px_1fr] gap-6 md:gap-8">
                {/* Step Number */}
                <div className="flex md:flex-col items-center md:items-start gap-4">
                  <span className={`text-5xl md:text-6xl font-bold ${
                    theme === 'dark' ? 'text-[#4ADE80]' : 'text-[#16A34A]'
                  }`}>
                    {step.number}
                  </span>
                  <div className={`hidden md:block w-full h-px mt-4 ${
                    theme === 'dark' ? 'bg-white/10' : 'bg-black/10'
                  }`} />
                </div>

                {/* Step Content */}
                <div>
                  <h3 className={`text-xl md:text-2xl font-semibold mb-4 transition-colors duration-300 ${
                    theme === 'dark' ? 'text-white' : 'text-black'
                  }`}>
                    {step.title}
                  </h3>
                  <p className={`mb-6 leading-relaxed transition-colors duration-300 ${
                    theme === 'dark' ? 'text-white/70' : 'text-black/70'
                  }`}>
                    {step.description}
                  </p>

                  {/* Resource Card */}
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    className={`p-6 rounded-2xl transition-colors ${
                      theme === 'dark'
                        ? 'bg-white/5 border border-white/10 hover:border-white/20'
                        : 'bg-black/5 border border-black/10 hover:border-black/20'
                    }`}
                  >
                    <div className="flex flex-wrap gap-2 mb-3">
                      {step.resource.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className={`text-xs ${
                            theme === 'dark'
                              ? 'border-[#4ADE80]/50 text-[#4ADE80]'
                              : 'border-[#16A34A]/50 text-[#16A34A]'
                          }`}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h4 className={`text-lg font-medium mb-1 transition-colors duration-300 ${
                      theme === 'dark' ? 'text-white' : 'text-black'
                    }`}>
                      {step.resource.name}
                    </h4>
                    <p className={`text-sm mb-2 transition-colors duration-300 ${
                      theme === 'dark' ? 'text-white/50' : 'text-black/50'
                    }`}>
                      By {step.resource.author}
                    </p>
                    <p className={`text-sm mb-4 transition-colors duration-300 ${
                      theme === 'dark' ? 'text-white/60' : 'text-black/60'
                    }`}>
                      {step.resource.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {step.resource.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-sm hover:underline ${
                            theme === 'dark' ? 'text-[#4ADE80]' : 'text-[#16A34A]'
                          }`}
                        >
                          {link.label}
                          <ExternalLink size={14} />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </ScrollReveal>
          ))}

          {/* Step 3 - Newsletters */}
          <ScrollReveal delay={0.2}>
            <div className="grid md:grid-cols-[120px_1fr] gap-6 md:gap-8">
              <div className="flex md:flex-col items-center md:items-start gap-4">
                <span className={`text-5xl md:text-6xl font-bold ${
                  theme === 'dark' ? 'text-[#4ADE80]' : 'text-[#16A34A]'
                }`}>
                  03
                </span>
                <div className={`hidden md:block w-full h-px mt-4 ${
                  theme === 'dark' ? 'bg-white/10' : 'bg-black/10'
                }`} />
              </div>

              <div>
                <h3 className={`text-xl md:text-2xl font-semibold mb-4 transition-colors duration-300 ${
                  theme === 'dark' ? 'text-white' : 'text-black'
                }`}>
                  保持前沿 · 刷资讯
                </h3>
                <p className={`mb-6 transition-colors duration-300 ${
                  theme === 'dark' ? 'text-white/70' : 'text-black/70'
                }`}>
                  推荐几个我常看的优质信息源
                </p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {newsletters.map((item) => (
                    <motion.a
                      key={item.name}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -2 }}
                      className={`p-4 rounded-xl transition-all ${
                        theme === 'dark'
                          ? 'bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/[0.08]'
                          : 'bg-black/5 border border-black/10 hover:border-black/20 hover:bg-black/[0.08]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className={`font-medium ${
                          theme === 'dark' ? 'text-white' : 'text-black'
                        }`}>{item.name}</h4>
                        <ExternalLink size={14} className={
                          theme === 'dark' ? 'text-white/40' : 'text-black/40'
                        } />
                      </div>
                      <p className={`text-xs mb-2 ${
                        theme === 'dark' ? 'text-white/50' : 'text-black/50'
                      }`}>{item.type}</p>
                      <p className={`text-sm ${
                        theme === 'dark' ? 'text-white/60' : 'text-black/60'
                      }`}>{item.description}</p>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
