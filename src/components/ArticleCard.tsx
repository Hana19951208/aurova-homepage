import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface ArticleCardProps {
  title: string;
  image: string;
  href: string;
}

export function ArticleCard({ title, image, href }: ArticleCardProps) {
  const { theme } = useTheme();
  
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -4 }}
      className={`block rounded-2xl overflow-hidden transition-all duration-300 ${
        theme === 'dark'
          ? 'bg-white/5 border border-white/10 hover:bg-white/[0.08] hover:border-white/20'
          : 'bg-black/5 border border-black/10 hover:bg-black/[0.08] hover:border-black/20'
      }`}
    >
      <div className="aspect-video overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4">
        <h3 className={`text-base font-medium mb-2 line-clamp-2 transition-colors ${
          theme === 'dark'
            ? 'text-white group-hover:text-[#4ADE80]'
            : 'text-black group-hover:text-[#16A34A]'
        }`}>
          {title}
        </h3>
        <div className={`flex items-center gap-1 text-sm ${
          theme === 'dark' ? 'text-[#4ADE80]' : 'text-[#16A34A]'
        }`}>
          <span>点击查看</span>
          <ExternalLink size={14} />
        </div>
      </div>
    </motion.a>
  );
}
