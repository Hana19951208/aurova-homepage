# Aurova 网站交互与动画优化方案

本文档详细记录了对原版 [aurova.top](https://www.aurova.top) 的视觉分析结果，并规划了相应的技术实现方案。我们将重点优化 Logo 交互、主题切换体验以及全局微交互动画。

## 1. 视觉分析与目标效果

### 1.1 Logo 灵动悬停效果
当前项目中 Logo 仅为静态 SVG。原网站的 Logo 在悬停时表现出极强的“物体感”和“弹性”。

- **观察到的效果**：
  - **旋转**：逆时针旋转约 **-10°**。
  - **缩放**：整体放大约 **1.1倍**。
  - **质感**：亮度微增，配合背景产生悬浮感。
  - **动效参数**：约 0.3s `ease-out` 缓动。

![Logo Hover Effect](./assets/logo_hover_effect.png)

**技术实现方案**：
使用 `framer-motion` 的 `motion.div` 包裹 Logo：
```tsx
<motion.div
  whileHover={{ 
    rotate: -10, 
    scale: 1.1,
    filter: "brightness(1.2)" 
  }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
>
  <LogoSVG />
</motion.div>
```

---

### 1.2 沉浸式主题切换
当前切换仅替换图标，缺乏过渡。原网站的主题切换是一场视觉盛宴。

- **观察到的效果**：
  - **按钮动画**：太阳/月亮图标执行“旋转 + 淡入淡出”的无缝切换。
  - **全局过渡**：背景色、文字颜色经历约 **0.3s** 的平滑流转，无生硬闪烁。
  - **粒子响应**：深色模式下粒子为**发光青色**，浅色模式下转为**低调深灰/蓝**。

![Light Mode Transition](./assets/light_mode_state.png)

**技术实现方案**：
1. **图标切换**：使用 `AnimatePresence` 实现图标进出场动画。
   ```tsx
   <AnimatePresence mode="wait">
     <motion.div
       key={theme}
       initial={{ opacity: 0, rotate: -90, scale: 0 }}
       animate={{ opacity: 1, rotate: 0, scale: 1 }}
       exit={{ opacity: 0, rotate: 90, scale: 0 }}
       transition={{ duration: 0.2 }}
     >
       {theme === 'dark' ? <Sun /> : <Moon />}
     </motion.div>
   </AnimatePresence>
   ```
2. **全局过渡**：在 `index.css` 或 `App.tsx` 中为根元素及其子元素添加 CSS 过渡：`transition-colors duration-300`。
3. **粒子同步**：在 `ParticleBackground.tsx` 中监听 `theme` 变化，通过 `useEffect` 动态更新 Canvas 绘图参数。

---

### 1.3 卡片悬浮与微交互
内容区域的卡片在交互时应反馈更明确的深度感。

- **观察到的效果**：
  - **上浮**：卡片向上平移 **4px - 8px**。
  - **光影**：底部阴影加深扩散，边框高亮。
  - **入场**：滚动时内容区块依次淡入上移（Scroll Reveal）。

![Card Hover Effect](./assets/card_hover_effect.png)

**技术实现方案**：
- **悬停**：
  ```tsx
  <motion.div
    whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.3)" }}
    className="border border-white/5 hover:border-primary/50"
  >
    {children}
  </motion.div>
  ```
- **入场**：
  复用已有的 `ScrollReveal` 组件，确保所有区块包裹在其中：
  ```tsx
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
  >
    {children}
  </motion.div>
  ```

## 2. 实施计划 (Implementation Steps)

我们将分三个阶段执行此优化：

1.  **基础架构升级** (预计 10min)
    - [ ] 确保 `framer-motion` 正确安装。
    - [ ] 在 `index.css` 中配置全局色彩过渡类。

2.  **Navbar 组件重构** (预计 20min)
    - [ ] 改造 Logo 区域为 `motion.a`。
    - [ ] 重写 Theme Toggle 按钮逻辑，引入 `AnimatePresence`。

3.  **微交互与细节打磨** (预计 15min)
    - [ ] 检查并优化所有 `Card` 组件的 Hover 状态。
    - [ ] 验证移动端的动画表现（确保不卡顿）。

## 3. 验收标准
- [ ] Logo 悬停时顺滑旋转并变亮。
- [ ] 点击主题切换，图标旋转更替，背景色平柔过渡。
- [ ] 粒子背景颜色随主题即时改变。
- [ ] 所有卡片具备统一的悬浮反馈。
