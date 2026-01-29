import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { useTheme } from '@/contexts/ThemeContext';

interface ToolCardProps {
  name: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  href: string;
}

export function ToolCard({ name, description, tags, icon, href }: ToolCardProps) {
  const { theme } = useTheme();
  
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -4 }}
      className={`group block p-6 rounded-2xl bg-card border border-border/40 transition-all duration-300 ease-in-out hover:bg-accent/5 hover:shadow-lg`}
    >
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
          theme === 'dark' ? 'bg-white/10 text-white group-hover:bg-primary' : 'bg-black/10 text-black group-hover:bg-primary'
        }`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className={`text-lg font-semibold mb-1 transition-colors ${
            theme === 'dark'
              ? 'text-white group-hover:text-primary-foreground'
              : 'text-black group-hover:text-primary-foreground'
          }`}>
            {name}
          </h3>
          <p className={`text-sm mb-3 line-clamp-2 ${
            theme === 'dark' ? 'text-white/60' : 'text-black/60'
          }`}>{description}</p>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className={`text-xs border-0 ${
                  theme === 'dark'
                    ? 'bg-white/10 text-white/70'
                    : 'bg-black/10 text-black/70'
                }`}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  );
}
