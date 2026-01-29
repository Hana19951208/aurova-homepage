# Aurova 个人主页

基于 React + TypeScript + Vite 构建的现代化个人主页，复刻了 [aurova.top](https://www.aurova.top/) 网站。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19.2.0-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.19-38bdf8.svg)

## ✨ 特性

- 🎨 **精美粒子动画** - 基于 Canvas 的高性能粒子背景动画，支持鼠标交互和涟漪效果
- 🌓 **深色/浅色主题** - 完整的主题切换功能，支持系统偏好自动检测
- 📱 **响应式设计** - 完美适配桌面端和移动端
- 🎬 **流畅动画** - 使用 Framer Motion 实现丰富的过渡动画
- 🚀 **高性能** - Vite 提供极速的开发体验和生产构建
- ♿ **可访问性** - 语义化 HTML 和键盘导航支持

## 🛠️ 技术栈

### 核心框架
- **React 19.2.0** - UI 框架
- **TypeScript 5.9.3** - 类型安全
- **Vite 7.2.4** - 构建工具

### 样式与 UI
- **Tailwind CSS 3.4.19** - 原子化 CSS 框架
- **shadcn/ui** - 高质量 UI 组件库
- **Framer Motion 12.29.2** - 动画库
- **Lucide React** - 图标库

### 主要依赖
- @radix-ui/* - 无障碍基础组件
- class-variance-authority - 组件变体管理
- clsx & tailwind-merge - 类名合并工具

## 📦 安装

### 克隆项目

```bash
git clone <repository-url>
cd app
```

### 安装依赖

```bash
npm install
```

## 🚀 开发

### 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:5173](http://localhost:5173) 查看效果。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 📁 项目结构

```
app/
├── src/
│   ├── components/           # 组件目录
│   │   ├── ui/             # shadcn/ui 组件（55 个）
│   │   ├── ParticleBackground.tsx    # 粒子动画背景
│   │   ├── Navbar.tsx               # 导航栏
│   │   ├── ScrollReveal.tsx        # 滚动显示动画
│   │   ├── ToolCard.tsx             # 工具卡片
│   │   └── ArticleCard.tsx          # 文章卡片
│   ├── sections/            # 页面区块
│   │   ├── Hero.tsx         # 首屏区域
│   │   ├── About.tsx        # 关于我
│   │   ├── Latest.tsx       # 最新动态
│   │   ├── Learning.tsx     # 学习资源
│   │   ├── Tools.tsx        # AI 工具推荐
│   │   ├── MiniApps.tsx     # 小工具
│   │   └── Footer.tsx      # 页脚
│   ├── contexts/            # React Context
│   │   └── ThemeContext.tsx # 主题管理
│   ├── hooks/               # 自定义 Hooks
│   │   └── use-mobile.ts   # 移动端检测
│   ├── lib/                 # 工具函数
│   │   └── utils.ts        # cn() 类名合并
│   ├── App.tsx              # 主应用组件
│   ├── main.tsx             # 入口文件
│   └── index.css            # 全局样式
├── public/                  # 静态资源
├── index.html               # HTML 模板
├── tailwind.config.js       # Tailwind 配置
├── vite.config.ts           # Vite 配置
├── tsconfig.json            # TypeScript 配置
└── package.json            # 项目配置

```

## 🎨 主要功能

### 1. 粒子动画背景

- 基于 Canvas API 实现
- 粒子形成侧面人脸轮廓
- 支持鼠标交互（吸引效果）
- 点击产生涟漪波纹
- 主题色自动适配

### 2. 主题切换

- 支持深色/浅色两种主题
- 自动保存用户偏好到 localStorage
- 支持系统主题自动检测
- 所有组件均完美适配

### 3. 导航功能

- 固定顶部导航栏
- 滚动时背景模糊效果
- 平滑滚动到对应区块
- 主题切换按钮

### 4. 页面区块

- **Hero** - 首屏展示，包含标题、副标题和社交媒体链接
- **About** - 个人简介
- **Latest** - 最新动态展示
- **Learning** - 学习资源推荐，支持 Tab 切换
- **Tools** - AI 工具推荐，分类展示
- **MiniApps** - 小工具展示

### 5. 动画效果

- 页面加载时元素依次入场动画
- 滚动到视口时元素淡入显示
- 卡片悬停上浮效果
- Tab 切换平滑过渡

## 🎯 shadcn/ui 组件使用

项目使用了 55 个 shadcn/ui 组件，包括：

- Button - 按钮
- Card - 卡片
- Tabs - 标签页
- Badge - 标签
- Accordion - 手风琴
- Dialog - 对话框
- Toast - 消息提示
- ...以及更多

所有组件已按照项目主题进行定制，支持深色/浅色模式。

## 🌈 主题配色

### 深色主题（默认）
- 背景: `#000000`
- 主色: `#4ADE80`（青绿色）
- 次色: `#22D3EE`（青色）
- 文字: `#FFFFFF`

### 浅色主题
- 背景: `#FFFFFF`
- 主色: `#16A34A`（深绿色）
- 次色: `#0891B2`（深青色）
- 文字: `#000000`

## 📝 代码规范

- 使用 TypeScript 严格模式
- 所有注释使用中文
- 使用 `@/` 别名导入
- 使用 `cn()` 工具函数合并类名
- 组件使用具名导出

详细规范请查看 [AGENTS.md](./AGENTS.md)。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- [shadcn/ui](https://ui.shadcn.com/) - 优秀的 UI 组件库
- [Framer Motion](https://www.framer.com/motion/) - 强大的动画库
- [Tailwind CSS](https://tailwindcss.com/) - 实用的 CSS 框架
- [Lucide](https://lucide.dev/) - 精美的图标库

---

Made with ❤️ using vibe coding
