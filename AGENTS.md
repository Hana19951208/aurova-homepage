# AGENTS.md

此文件为 OpenCode AI Agent 工作提供核心指引。

## 项目概览

这是一个 React + TypeScript + Vite 项目，复刻了 [aurova.top](https://www.aurova.top/) 网站的技术栈。

### 技术栈
- **框架**: React 19.2.0 + TypeScript 5.9.3
- **构建工具**: Vite 7.2.4
- **样式**: Tailwind CSS 3.4.19 + shadcn/ui
- **动画**: Framer Motion 12.29.2
- **图标**: Lucide React

---

## 开发命令

### 基础命令
```bash
# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 运行 ESLint
npm run lint

# 预览生产构建
npm run preview
```

### 测试
项目当前没有配置测试。

---

## 代码风格规范

### 导入规范

**顺序**:
1. React 核心（`import * as React from "react"`）
2. 第三方库
3. 内部 UI 组件（`@/components/ui/...`）
4. 自定义组件（`@/components/...`）
5. Hooks/Contexts（`@/hooks/...`、`@/contexts/...`）
6. Sections（`@/sections/...`）

**路径别名**:
- 使用 `@/` 作为 `src/` 的别名
- 示例: `import { Button } from '@/components/ui/button'`

**组件导入**:
```tsx
// ✅ 正确
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Hero } from '@/sections/Hero';

// ❌ 避免
import Button from '@/components/ui/button'; // 默认导出，UI组件应使用具名导出
```

### 组件风格

**命名规范**:
- 组件: PascalCase（`Hero`、`Navbar`、`ToolCard`）
- 自定义 Hooks: `use` 前缀（`useTheme`、`useIsMobile`）
- 函数/变量: camelCase（`scrollToSection`、`isScrolled`）
- 常量: camelCase（`containerVariants`、`itemVariants`）

**组件定义**:
```tsx
// ✅ 使用具名导出
export function MyComponent() {
  return <div>Hello</div>;
}

// ✅ 函数组件定义明确
export function Hero() {
  const { theme } = useTheme();

  return (
    <section className="...">
      {/* content */}
    </section>
  );
}
```

### 类型定义

**Props 接口定义**:
```tsx
interface ToolCardProps {
  name: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  href: string;
}

export function ToolCard({ name, description, tags, icon, href }: ToolCardProps) {
  // implementation
}
```

**解构 Props**:
```tsx
// ✅ 优先使用解构
function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("...", className)} {...props} />;
}
```

### 样式规范

**使用 cn() 工具函数合并类名**:
```tsx
import { cn } from '@/lib/utils';

// ✅ 正确
<div className={cn(
  "bg-card text-card-foreground",
  isDark && "bg-black",
  className
)} />

// ❌ 避免
<div className={`bg-card ${isDark ? 'bg-black' : ''} ${className}`} />
```

**Tailwind 类名组织**:
```tsx
// ✅ 推荐顺序: 布局 → 间距 → 尺寸 → 颜色 → 效果 → 状态
<div className="
  flex items-center justify-between     // 布局
  p-6 gap-4                          // 间距
  w-12 h-12                           // 尺寸
  bg-white/10 text-white               // 颜色
  rounded-xl border                    // 效果
  hover:bg-white/20                   // 状态
">
```

**主题适配**:
```tsx
const { theme } = useTheme();

// ✅ 使用条件类名适配主题
<div className={theme === 'dark'
  ? 'bg-black/80 border-white/10'
  : 'bg-white/80 border-black/10'
}>
```

### 动画规范

**Framer Motion 使用**:
```tsx
// ✅ 使用 variants 定义动画状态
const variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

<motion.div
  variants={variants}
  initial="hidden"
  animate="visible"
>

// ✅ ScrollReveal 组件（已封装）
<ScrollReveal delay={0.2}>
  <div>内容</div>
</ScrollReveal>

// ✅ 悬停效果
<motion.div
  whileHover={{ y: -4 }}
  whileTap={{ scale: 0.98 }}
>

// ✅ Tab 切换动画
<AnimatePresence mode="wait">
  <motion.div
    key={activeTab}
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.2 }}
  >
    {/* content */}
  </motion.div>
</AnimatePresence>
```

### 错误处理

**Context Hook 使用**:
```tsx
// ✅ 在自定义 hook 中验证 context
export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
```

### 事件处理

**滚动导航**:
```tsx
const scrollToSection = (href: string) => {
  const element = document.querySelector(href);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// 使用
<a href="#about" onClick={(e) => {
  e.preventDefault();
  scrollToSection('#about');
}}>
```

**事件监听器清理**:
```tsx
useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50);
  };

  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

---

## 项目结构

```
src/
├── components/
│   ├── ui/           # shadcn/ui 组件（55 个）
│   ├── ParticleBackground.tsx
│   ├── Navbar.tsx
│   ├── ScrollReveal.tsx
│   ├── ToolCard.tsx
│   └── ArticleCard.tsx
├── sections/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Latest.tsx
│   ├── Learning.tsx
│   ├── Tools.tsx
│   ├── MiniApps.tsx
│   └── Footer.tsx
├── contexts/
│   └── ThemeContext.tsx
├── hooks/
│   └── use-mobile.ts
├── lib/
│   └── utils.ts      # cn() 工具函数
├── App.tsx
├── main.tsx
└── index.css        # CSS 变量和全局样式
```

---

## 关键约定

1. **所有代码注释使用中文**
2. **使用 `@/` 别名进行导入**
3. **使用 `cn()` 合并 Tailwind 类名**
4. **主题适配使用 `useTheme` hook**
5. **动画优先使用 `ScrollReveal` 组件**
6. **导航使用 `scrollIntoView({ behavior: 'smooth' })`**
7. **避免使用 `any`，TypeScript 严格模式已开启**
8. **组件导出使用具名导出 `export function`**

---

## TypeScript 配置

- `strict: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `noFallthroughCasesInSwitch: true`

## ESLint 配置

- 使用 `typescript-eslint` 推荐配置
- 使用 `eslint-plugin-react-hooks`
- 使用 `eslint-plugin-react-refresh`
