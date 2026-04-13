import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ContentGenerator } from './components/ContentGenerator';
import { Category } from './types';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('social');

  return (
    <div className="dark flex min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      <Sidebar 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />
      
      <main className="flex-1 overflow-y-auto">
        <ContentGenerator category={activeCategory} />
      </main>

      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}
