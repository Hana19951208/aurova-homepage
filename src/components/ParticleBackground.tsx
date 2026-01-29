import { useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  phase: number;
  layer: number;
  ripplePhase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
}

export function ParticleBackground() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, vx: 0, vy: 0 });
  const ripplesRef = useRef<Ripple[]>([]);
  const animationRef = useRef<number | null>(null);
  const timeRef = useRef(0);
  const lastMouseRef = useRef({ x: -1000, y: -1000 });
  const lastClickRef = useRef(0);

  // 根据主题获取颜色
  const getColors = () => {
    if (theme === 'dark') {
      return {
        primary: '#22D3EE',    // 青色
        secondary: '#4ADE80',  // 青绿色
        background: '#000000',
      };
    } else {
      return {
        primary: '#0891B2',    // 深青色
        secondary: '#16A34A',  // 深绿色
        background: '#FFFFFF',
      };
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const colors = getColors();

    // 生成侧面人脸轮廓的点阵
    const generateFaceOutline = (centerX: number, centerY: number, scale: number): { x: number; y: number; layer: number }[] => {
      const points: { x: number; y: number; layer: number }[] = [];
      
      // 人脸轮廓关键点（侧面轮廓）
      const facePoints = [
        // 额头
        { x: 0.15, y: -0.65 },
        { x: 0.35, y: -0.7 },
        { x: 0.55, y: -0.6 },
        // 鼻梁
        { x: 0.75, y: -0.35 },
        { x: 0.82, y: -0.1 },
        // 鼻尖
        { x: 0.88, y: 0.05 },
        { x: 0.85, y: 0.15 },
        // 上唇
        { x: 0.78, y: 0.25 },
        // 下唇
        { x: 0.8, y: 0.35 },
        { x: 0.75, y: 0.4 },
        // 下巴
        { x: 0.65, y: 0.55 },
        { x: 0.5, y: 0.7 },
        // 颈部
        { x: 0.25, y: 0.8 },
        { x: 0, y: 0.85 },
        { x: -0.2, y: 0.8 },
        // 后脑勺
        { x: -0.5, y: 0.6 },
        { x: -0.7, y: 0.3 },
        { x: -0.75, y: 0 },
        { x: -0.7, y: -0.3 },
        { x: -0.55, y: -0.55 },
        { x: -0.3, y: -0.7 },
        { x: -0.1, y: -0.72 },
      ];

      // 在轮廓点之间插值生成更多点
      for (let i = 0; i < facePoints.length; i++) {
        const current = facePoints[i];
        const next = facePoints[(i + 1) % facePoints.length];
        
        // 添加轮廓点
        points.push({
          x: centerX + current.x * scale,
          y: centerY + current.y * scale,
          layer: 0,
        });
        
        // 在两点之间插值
        for (let t = 0.1; t < 1; t += 0.08) {
          points.push({
            x: centerX + (current.x + (next.x - current.x) * t) * scale + (Math.random() - 0.5) * 12,
            y: centerY + (current.y + (next.y - current.y) * t) * scale + (Math.random() - 0.5) * 12,
            layer: 0,
          });
        }
      }
      
      // 面部内部填充（稀疏）
      const fillPoints = [
        { x: 0.3, y: -0.3 },
        { x: 0.5, y: -0.2 },
        { x: 0.4, y: 0.1 },
        { x: 0.2, y: 0.2 },
        { x: 0, y: 0.3 },
        { x: -0.2, y: 0.2 },
        { x: -0.3, y: 0 },
        { x: -0.2, y: -0.3 },
        { x: 0, y: -0.4 },
      ];
      
      fillPoints.forEach((point) => {
        for (let i = 0; i < 5; i++) {
          points.push({
            x: centerX + point.x * scale + (Math.random() - 0.5) * 25,
            y: centerY + point.y * scale + (Math.random() - 0.5) * 25,
            layer: 1,
          });
        }
      });
      
      // 眼睛位置
      for (let i = 0; i < 8; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.random() * 15;
        points.push({
          x: centerX + 0.45 * scale + Math.cos(angle) * r,
          y: centerY - 0.25 * scale + Math.sin(angle) * r,
          layer: 1,
        });
      }
      
      return points;
    };

    const initParticles = () => {
      const particles: Particle[] = [];
      const centerX = width * 0.72;
      const centerY = height * 0.48;
      const scale = Math.min(width, height) * 0.32;
      
      const facePoints = generateFaceOutline(centerX, centerY, scale);
      
      // 为每个形状点创建粒子
      facePoints.forEach((point) => {
        const particleCount = 4 + Math.floor(Math.random() * 4);
        for (let i = 0; i < particleCount; i++) {
          const offsetX = (Math.random() - 0.5) * 14;
          const offsetY = (Math.random() - 0.5) * 14;
          particles.push({
            x: point.x + offsetX,
            y: point.y + offsetY,
            originX: point.x + offsetX,
            originY: point.y + offsetY,
            vx: 0,
            vy: 0,
            size: 1 + Math.random() * 1.8,
            opacity: 0.35 + Math.random() * 0.4,
            color: point.layer === 0 ? colors.primary : colors.secondary,
            phase: Math.random() * Math.PI * 2,
            layer: point.layer,
            ripplePhase: 0,
          });
        }
      });
      
      // 背景漂浮粒子
      const bgParticleCount = 80;
      for (let i = 0; i < bgParticleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          originX: Math.random() * width,
          originY: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25,
          size: 0.5 + Math.random() * 0.7,
          opacity: 0.1 + Math.random() * 0.15,
          color: colors.primary,
          phase: Math.random() * Math.PI * 2,
          layer: 2,
          ripplePhase: 0,
        });
      }
      
      particlesRef.current = particles;
    };

    const animate = () => {
      // 根据主题更新背景色
      const currentColors = getColors();
      ctx.fillStyle = currentColors.background;
      ctx.fillRect(0, 0, width, height);
      
      const particles = particlesRef.current;
      const ripples = ripplesRef.current;
      const mouse = mouseRef.current;
      timeRef.current += 0.016;
      const time = timeRef.current;
      
      // 计算鼠标速度
      const mouseDx = mouse.x - lastMouseRef.current.x;
      const mouseDy = mouse.y - lastMouseRef.current.y;
      mouse.vx = mouseDx * 0.08;
      mouse.vy = mouseDy * 0.08;
      lastMouseRef.current = { x: mouse.x, y: mouse.y };
      
      // 更新涟漪
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.radius += 3;
        ripple.strength *= 0.95;
        if (ripple.radius > ripple.maxRadius || ripple.strength < 0.01) {
          ripples.splice(i, 1);
        }
      }
      
      // 更新和绘制粒子
      particles.forEach((particle) => {
        // 呼吸波动效果
        const breathFreq = particle.layer === 0 ? 0.7 : 0.5;
        const breathAmp = particle.layer === 0 ? 2.5 : 2;
        const breathX = Math.sin(time * breathFreq + particle.phase) * breathAmp;
        const breathY = Math.cos(time * breathFreq * 0.85 + particle.phase) * breathAmp;
        
        // 波浪流动效果
        const waveX = Math.sin(time * 0.35 + particle.originY * 0.008) * 1.2;
        const waveY = Math.cos(time * 0.3 + particle.originX * 0.008) * 1.2;
        
        // 目标位置
        let targetX = particle.originX + breathX + waveX;
        let targetY = particle.originY + breathY + waveY;
        
        // 涟漪效果
        let rippleForceX = 0;
        let rippleForceY = 0;
        ripples.forEach((ripple) => {
          const dx = particle.x - ripple.x;
          const dy = particle.y - ripple.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const rippleWidth = 30;
          
          if (Math.abs(distance - ripple.radius) < rippleWidth) {
            const force = (1 - Math.abs(distance - ripple.radius) / rippleWidth) * ripple.strength;
            const angle = Math.atan2(dy, dx);
            rippleForceX += Math.cos(angle) * force;
            rippleForceY += Math.sin(angle) * force;
          }
        });
        
        particle.vx += rippleForceX;
        particle.vy += rippleForceY;
        
        // 鼠标交互 - 柔和的吸引
        const dx = mouse.x - particle.x;
        const dy = mouse.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 180 && distance > 0) {
          const force = Math.pow(1 - distance / 180, 2) * 0.018;
          particle.vx += (dx / distance) * force + mouse.vx * 0.012;
          particle.vy += (dy / distance) * force + mouse.vy * 0.012;
        }
        
        // 回到目标位置的弹簧力
        const homeDx = targetX - particle.x;
        const homeDy = targetY - particle.y;
        const springStrength = particle.layer === 2 ? 0.005 : 0.012;
        particle.vx += homeDx * springStrength;
        particle.vy += homeDy * springStrength;
        
        // 阻尼
        const damping = particle.layer === 2 ? 0.965 : 0.935;
        particle.vx *= damping;
        particle.vy *= damping;
        
        // 更新位置
        particle.x += particle.vx;
        particle.y += particle.vy;
        
        // 背景粒子的自由漂移
        if (particle.layer === 2) {
          particle.x += Math.sin(time * 0.2 + particle.phase) * 0.15;
          particle.y += Math.cos(time * 0.18 + particle.phase) * 0.15;
          
          if (particle.x < -10) particle.x = width + 10;
          if (particle.x > width + 10) particle.x = -10;
          if (particle.y < -10) particle.y = height + 10;
          if (particle.y > height + 10) particle.y = -10;
        }
        
        // 动态透明度变化
        const opacityPulse = Math.sin(time * 1.2 + particle.phase) * 0.06;
        
        // 更新颜色（根据主题）
        const particleColor = particle.layer === 0 ? currentColors.primary : 
                             particle.layer === 1 ? currentColors.secondary : currentColors.primary;
        
        // 绘制粒子
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.globalAlpha = Math.max(0.1, particle.opacity + opacityPulse);
        ctx.fill();
      });
      
      ctx.globalAlpha = 1;
      
      // 绘制粒子间的连线
      const logoParticleCount = particles.length - 80;
      const connectionDistance = 50;
      
      for (let i = 0; i < logoParticleCount; i++) {
        let connections = 0;
        const maxConnections = particles[i].layer === 0 ? 3 : 2;
        
        for (let j = i + 1; j < logoParticleCount && connections < maxConnections; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < connectionDistance) {
            const opacity = (1 - dist / connectionDistance) * 0.22;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = currentColors.primary;
            ctx.globalAlpha = opacity;
            ctx.lineWidth = 0.5;
            ctx.stroke();
            connections++;
          }
        }
      }
      
      ctx.globalAlpha = 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    
    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };
    
    const handleClick = (e: MouseEvent) => {
      const now = Date.now();
      // 限制涟漪生成频率
      if (now - lastClickRef.current > 100) {
        ripplesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          radius: 0,
          maxRadius: 150,
          strength: 3,
        });
        lastClickRef.current = now;
      }
    };

    handleResize();
    animate();

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
