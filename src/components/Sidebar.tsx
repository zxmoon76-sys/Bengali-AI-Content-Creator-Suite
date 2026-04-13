import React from 'react';
import { 
  LayoutDashboard, 
  Share2, 
  FileText, 
  Mail, 
  Youtube, 
  Megaphone, 
  Wrench,
  Settings,
  HelpCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Category } from '../types';

interface SidebarProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const menuItems: { id: Category; label: string; icon: React.ElementType }[] = [
  { id: 'social', label: 'Social Media', icon: Share2 },
  { id: 'blog', label: 'Blog Generator', icon: FileText },
  { id: 'email', label: 'Email Templates', icon: Mail },
  { id: 'youtube', label: 'YouTube Script', icon: Youtube },
  { id: 'marketing', label: 'Marketing Copy', icon: Megaphone },
  { id: 'utility', label: 'Utility Tools', icon: Wrench },
];

export function Sidebar({ activeCategory, onCategoryChange }: SidebarProps) {
  return (
    <div className="w-64 bg-zinc-950 border-r border-zinc-800 flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <LayoutDashboard className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-bold text-lg text-zinc-100 leading-tight">
            Bengali AI<br />
            <span className="text-zinc-500 text-sm font-medium">Content Suite</span>
          </h1>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <p className="px-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">
          Categories
        </p>
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onCategoryChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
              activeCategory === item.id
                ? "bg-indigo-600/10 text-indigo-400 border border-indigo-600/20"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5",
              activeCategory === item.id ? "text-indigo-400" : "text-zinc-500 group-hover:text-zinc-300"
            )} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>
        <button className="w-full flex items-center gap-3 px-4 py-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm">
          <HelpCircle className="w-4 h-4" />
          <span>Support</span>
        </button>
      </div>
    </div>
  );
}
