import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Project {
  title: string;
  category: string;
  color: string;
  image: string;
  video?: string;
  description: string;
  details: string[];
}

export const PROJECTS: Project[] = [
  {
    title: '霓虹动能',
    category: 'IP设计',
    color: '#0038FF', // 克莱因蓝
    image: 'https://picsum.photos/seed/kinetic/1200/1600',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-abstract-motion-of-a-blue-liquid-surface-42218-large.mp4',
    description: '后互联网时代运动与数字身份的视觉探索。',
    details: [
      'https://picsum.photos/seed/kinetic1/800/1000',
      'https://picsum.photos/seed/kinetic2/800/1000',
      'https://picsum.photos/seed/kinetic3/800/1000',
    ]
  },
  {
    title: '哑光 noir',
    category: '包装设计',
    color: '#FF4D00', // 爱马仕橙
    image: 'https://picsum.photos/seed/noir/1200/1600',
    description: '通过极简触觉体验和大胆排版重新定义奢华。',
    details: [
      'https://picsum.photos/seed/noir1/800/1000',
      'https://picsum.photos/seed/noir2/800/1000',
    ]
  },
  {
    title: '赛博绿色',
    category: '插画设计',
    color: '#00FF41', // 赛博绿
    image: 'https://picsum.photos/seed/cyber/1200/1600',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-a-green-grid-42219-large.mp4',
    description: '有机形式与合成结构在高对比度景观中的融合。',
    details: [
      'https://picsum.photos/seed/cyber1/800/1000',
      'https://picsum.photos/seed/cyber2/800/1000',
    ]
  },
  {
    title: '芥末叛逆',
    category: '品牌设计',
    color: '#FFD700', // 芥末黄
    image: 'https://picsum.photos/seed/rebel/1200/1600',
    description: '通过激进的布局和原始纹理打破企业形象的规则。',
    details: [
      'https://picsum.photos/seed/rebel1/800/1000',
    ]
  },
  {
    title: '紫外光',
    category: 'IP设计',
    color: '#8A2BE2',
    image: 'https://picsum.photos/seed/violet/1200/1600',
    description: '深入研究色彩心理学及其对数字界面的影响。',
    details: [
      'https://picsum.photos/seed/violet1/800/1000',
    ]
  },
  {
    title: '水晶透明',
    category: '包装设计',
    color: '#00FFFF', // 青色
    image: 'https://picsum.photos/seed/crystal/1200/1600',
    description: '半透明包装设计，通过光影创造深度感。',
    details: [
      'https://picsum.photos/seed/crystal1/800/1000',
      'https://picsum.photos/seed/crystal2/800/1000',
    ]
  },
  {
    title: '黄金 rush',
    category: '品牌设计',
    color: '#FFD700', // 金色
    image: 'https://picsum.photos/seed/gold/1200/1600',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-gold-liquid-animation-3028-large.mp4',
    description: '带有金属质感和华丽排版的奢华品牌设计。',
    details: [
      'https://picsum.photos/seed/gold1/800/1000',
      'https://picsum.photos/seed/gold2/800/1000',
    ]
  },
  {
    title: '森林低语',
    category: '插画设计',
    color: '#228B22', // 森林绿
    image: 'https://picsum.photos/seed/forest/1200/1600',
    description: '灵感来自大自然隐藏之美的空灵插画。',
    details: [
      'https://picsum.photos/seed/forest1/800/1000',
      'https://picsum.photos/seed/forest2/800/1000',
      'https://picsum.photos/seed/forest3/800/1000',
    ]
  },
  {
    title: '城市边缘',
    category: 'IP设计',
    color: '#333333', // 深灰
    image: 'https://picsum.photos/seed/urban/1200/1600',
    description: '为城市生活方式品牌设计的街头风格标识。',
    details: [
      'https://picsum.photos/seed/urban1/800/1000',
      'https://picsum.photos/seed/urban2/800/1000',
    ]
  },
  {
    title: '银色边缘',
    category: '包装设计',
    color: '#C0C0C0', // 银色
    image: 'https://picsum.photos/seed/silver/1200/1600',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-silver-liquid-background-3027-large.mp4',
    description: '带有金属点缀和简洁线条的极简包装设计。',
    details: [
      'https://picsum.photos/seed/silver1/800/1000',
      'https://picsum.photos/seed/silver2/800/1000',
    ]
  },
  {
    title: '火焰呼吸',
    category: '插画设计',
    color: '#FF4500', // 橙红
    image: 'https://picsum.photos/seed/fire/1200/1600',
    description: '捕捉运动能量和激情的动态插画。',
    details: [
      'https://picsum.photos/seed/fire1/800/1000',
      'https://picsum.photos/seed/fire2/800/1000',
    ]
  },
  {
    title: '海洋深度',
    category: '品牌设计',
    color: '#1E90FF', // 道奇蓝
    image: 'https://picsum.photos/seed/ocean/1200/1600',
    description: '灵感来自海洋平静与深度的品牌设计。',
    details: [
      'https://picsum.photos/seed/ocean1/800/1000',
      'https://picsum.photos/seed/ocean2/800/1000',
      'https://picsum.photos/seed/ocean3/800/1000',
    ]
  }
];
