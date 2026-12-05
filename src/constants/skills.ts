import {
  Atom,
  Boxes,
  Braces,
  Cloud,
  CodeXml,
  DatabaseZap,
  FileCode,
  FileDatabase,
  GitBranch,
  Palette,
  PenTool,
  Plug,
  Sparkles,
  Zap,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

export interface Skill {
  name: string;
  icon: LucideIcon;
  color: string;
}

export const SKILLS: readonly Skill[] = [
  { name: 'HTML5', icon: CodeXml, color: '#e34f26' },
  { name: 'SCSS Modules', icon: Palette, color: '#cc6699' },
  { name: 'JavaScript', icon: Braces, color: '#f7df1e' },
  { name: 'TypeScript', icon: FileCode, color: '#3178c6' },
  { name: 'React', icon: Atom, color: '#61dafb' },
  { name: 'Zustand', icon: Boxes, color: '#e2b57a' },
  { name: 'Vite', icon: Zap, color: '#9d7bff' },
  { name: 'REST API', icon: Plug, color: '#f0abfc' },
  { name: 'SQL', icon: FileDatabase, color: '#a78bfa' },
  { name: 'Supabase', icon: DatabaseZap, color: '#3ecf8e' },
  { name: 'Git & GitHub Actions', icon: GitBranch, color: '#f05032' },
  { name: 'Vercel & Cloudflare', icon: Cloud, color: '#f38020' },
  { name: 'Figma', icon: PenTool, color: '#ff7262' },
  { name: 'Claude Code', icon: Sparkles, color: '#d97757' },
];
