# Aurova 网站技术规划

## 组件清单

### shadcn/ui 组件
- Button - 按钮组件
- Card - 卡片组件
- Tabs - Tab切换组件
- Badge - 标签组件

### 自定义组件

| 组件名 | 用途 | 位置 |
|--------|------|------|
| ParticleBackground | 粒子动画背景 | components/ParticleBackground.tsx |
| Navbar | 导航栏 | components/Navbar.tsx |
| Hero | 首屏区域 | sections/Hero.tsx |
| About | 关于我 | sections/About.tsx |
| Latest | 最新动态 | sections/Latest.tsx |
| Learning | 学习资源 | sections/Learning.tsx |
| Tools | AI工具推荐 | sections/Tools.tsx |
| MiniApps | 小工具 | sections/MiniApps.tsx |
| Footer | 页脚 | sections/Footer.tsx |
| ScrollReveal | 滚动显示动画包装器 | components/ScrollReveal.tsx |
| ToolCard | 工具卡片 | components/ToolCard.tsx |
| ArticleCard | 文章卡片 | components/ArticleCard.tsx |

## 动画实现规划

| 动画 | 库 | 实现方式 | 复杂度 |
|------|-----|----------|--------|
| 粒子背景 | Canvas + 自定义Hook | useParticles hook + Canvas渲染 | 高 |
| Hero文字入场 | Framer Motion | motion.div + stagger | 中 |
| 滚动显示动画 | Framer Motion | whileInView + viewport | 中 |
| 导航栏背景变化 | React State + CSS | useScroll hook + 条件样式 | 低 |
| 卡片悬停效果 | Framer Motion | whileHover | 低 |
| Tab切换动画 | Framer Motion | AnimatePresence | 中 |
| 按钮悬停 | Tailwind CSS | hover: 类 | 低 |
| 平滑滚动 | CSS | scroll-behavior: smooth | 低 |

## 项目结构

```
app/
├── src/
│   ├── components/
│   │   ├── ParticleBackground.tsx
│   │   ├── Navbar.tsx
│   │   ├── ScrollReveal.tsx
│   │   ├── ToolCard.tsx
│   │   └── ArticleCard.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Latest.tsx
│   │   ├── Learning.tsx
│   │   ├── Tools.tsx
│   │   ├── MiniApps.tsx
│   │   └── Footer.tsx
│   ├── hooks/
│   │   └── useScrollPosition.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── images/
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 依赖清单

### 核心依赖
- react
- react-dom
- typescript
- vite

### UI依赖
- tailwindcss
- @radix-ui/react-* (shadcn依赖)
- class-variance-authority
- clsx
- tailwind-merge
- lucide-react

### 动画依赖
- framer-motion

### 开发依赖
- @types/react
- @types/react-dom
- autoprefixer
- postcss

## 颜色配置 (tailwind.config.js)

```javascript
colors: {
  background: '#000000',
  foreground: '#FFFFFF',
  primary: {
    DEFAULT: '#4ADE80',
    foreground: '#000000',
  },
  secondary: {
    DEFAULT: '#22D3EE',
    foreground: '#000000',
  },
  muted: {
    DEFAULT: 'rgba(255, 255, 255, 0.05)',
    foreground: 'rgba(255, 255, 255, 0.6)',
  },
  accent: {
    DEFAULT: '#4ADE80',
    foreground: '#000000',
  },
  card: {
    DEFAULT: 'rgba(255, 255, 255, 0.05)',
    foreground: '#FFFFFF',
  },
  border: 'rgba(255, 255, 255, 0.1)',
}
```

## 关键实现细节

### 粒子动画
- 使用Canvas API渲染
- 粒子对象包含: x, y, vx, vy, size, opacity, color
- 动画循环: requestAnimationFrame
- 鼠标交互: 监听mousemove，计算粒子与鼠标距离
- 连线: 遍历粒子，距离小于阈值时绘制线条

### 滚动动画
- 使用Framer Motion的whileInView
- viewport: { once: true, amount: 0.2 }
- 动画变体: hidden (opacity: 0, y: 40) -> visible (opacity: 1, y: 0)

### 导航栏
- 使用useScrollPosition hook监听滚动
- 滚动超过50px时添加背景和模糊效果
- 使用scrollIntoView实现平滑滚动

### Tab切换
- 使用shadcn Tabs组件
- AnimatePresence包裹内容区域
- exit动画: opacity: 0, y: -10
