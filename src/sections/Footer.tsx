import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

// Custom icons for social platforms
function XiaohongshuIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
    </svg>
  );
}

function WechatIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.047c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.27-.027-.407-.032zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  );
}

export function Footer() {
  const { theme } = useTheme();
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`relative py-12 transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-black border-t border-white/10' 
        : 'bg-white border-t border-black/10'
    }`}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-8">
          <a
            href="https://www.xiaohongshu.com/user/profile/65b60f67000000000e025c7a"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${
              theme === 'dark'
                ? 'text-white/50 hover:text-[#4ADE80]'
                : 'text-black/50 hover:text-[#16A34A]'
            }`}
            aria-label="小红书"
          >
            <XiaohongshuIcon className="w-6 h-6" />
          </a>
          <a
            href="https://mp.weixin.qq.com/s/tfGkNjL9R2gjpHumzYHxiQ"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${
              theme === 'dark'
                ? 'text-white/50 hover:text-[#4ADE80]'
                : 'text-black/50 hover:text-[#16A34A]'
            }`}
            aria-label="微信公众号"
          >
            <WechatIcon className="w-6 h-6" />
          </a>
          <a
            href="https://x.com/Aiming_next"
            target="_blank"
            rel="noopener noreferrer"
            className={`transition-colors ${
              theme === 'dark'
                ? 'text-white/50 hover:text-[#4ADE80]'
                : 'text-black/50 hover:text-[#16A34A]'
            }`}
            aria-label="X"
          >
            <XIcon className="w-6 h-6" />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className={`text-sm mb-2 transition-colors duration-300 ${
            theme === 'dark' ? 'text-white/50' : 'text-black/50'
          }`}>
            © 2026 Aiming的下一行. All rights reserved.
          </p>
          <p className={`text-sm transition-colors duration-300 ${
            theme === 'dark' ? 'text-white/40' : 'text-black/40'
          }`}>
            用代码和像素，重构混乱的世界
          </p>
        </div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`fixed bottom-8 right-8 p-3 rounded-full backdrop-blur-sm transition-colors z-50 ${
          theme === 'dark'
            ? 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
            : 'bg-black/10 hover:bg-black/20 text-black border border-black/20'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  );
}
