import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Sparkles, 
  Copy, 
  Check, 
  RefreshCw,
  Languages,
  Type as ToneIcon,
  Info
} from 'lucide-react';
import { Category, Tone, Language, Variant } from '../types';
import { generateContent } from '../services/geminiService';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

interface ContentGeneratorProps {
  category: Category;
}

const tones: Tone[] = ['Funny', 'Professional', 'Emotional', 'Informative', 'Sales', 'Friendly'];
const languages: Language[] = ['Bengali', 'English', 'Both'];

export function ContentGenerator({ category }: ContentGeneratorProps) {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState<Tone>('Professional');
  const [language, setLanguage] = useState<Language>('Bengali');
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [variants, setVariants] = useState<Variant[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.error('Please enter a topic or input');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await generateContent({
        category,
        topic,
        tone,
        language,
        additionalInfo
      });
      setVariants(response.variants);
      toast.success('Content generated successfully!');
    } catch (error) {
      toast.error('Failed to generate content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (content: string, index: number) => {
    const cleanContent = content.replace('[COPY BUTTON]', '').trim();
    navigator.clipboard.writeText(cleanContent);
    setCopiedIndex(index);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const categoryLabels: Record<Category, string> = {
    social: 'Social Media Post',
    blog: 'Blog Content',
    email: 'Email Template',
    youtube: 'YouTube Script',
    marketing: 'Marketing Copy',
    utility: 'Utility Tool Output'
  };

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-8">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-indigo-400 mb-2">
          <Sparkles className="w-5 h-5" />
          <span className="text-sm font-bold uppercase tracking-widest">AI Engine Active</span>
        </div>
        <h2 className="text-4xl font-bold text-zinc-100 tracking-tight">
          Create {categoryLabels[category]}
        </h2>
        <p className="text-zinc-400 text-lg">
          Generate high-quality content in Bengali and English with AI precision.
        </p>
      </header>

      <Card className="bg-zinc-900/50 border-zinc-800 backdrop-blur-sm">
        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="text-zinc-300 flex items-center gap-2">
                <ToneIcon className="w-4 h-4" /> Tone
              </Label>
              <Select value={tone} onValueChange={(v) => setTone(v as Tone)}>
                <SelectTrigger className="bg-zinc-950 border-zinc-800 text-zinc-200">
                  <SelectValue placeholder="Select tone" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                  {tones.map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-zinc-300 flex items-center gap-2">
                <Languages className="w-4 h-4" /> Language
              </Label>
              <Select value={language} onValueChange={(v) => setLanguage(v as Language)}>
                <SelectTrigger className="bg-zinc-950 border-zinc-800 text-zinc-200">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-950 border-zinc-800 text-zinc-200">
                  {languages.map(l => (
                    <SelectItem key={l} value={l}>{l}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300">Topic or Main Input</Label>
            <Textarea 
              placeholder="What should I write about? (e.g., 'Benefits of green tea', 'New product launch')"
              className="bg-zinc-950 border-zinc-800 text-zinc-200 min-h-[120px] resize-none focus:ring-indigo-500"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-zinc-300 flex items-center gap-2">
              <Info className="w-4 h-4" /> Additional Context (Optional)
            </Label>
            <Input 
              placeholder="Keywords, target audience, or specific instructions..."
              className="bg-zinc-950 border-zinc-800 text-zinc-200"
              value={additionalInfo}
              onChange={(e) => setAdditionalInfo(e.target.value)}
            />
          </div>

          <Button 
            onClick={handleGenerate} 
            disabled={isGenerating}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-12 text-lg font-semibold transition-all duration-200"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                Generating Magic...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Generate 3 Variants
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {variants.map((variant, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-zinc-900 border-zinc-800 overflow-hidden group hover:border-indigo-500/50 transition-colors">
                <CardHeader className="bg-zinc-800/30 border-b border-zinc-800/50 flex flex-row items-center justify-between py-4">
                  <div className="space-y-1">
                    <Badge variant="outline" className="text-indigo-400 border-indigo-400/30 bg-indigo-400/5">
                      Variant {index + 1}
                    </Badge>
                    <CardTitle className="text-xl text-zinc-100">{variant.title}</CardTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleCopy(variant.content, index)}
                    className="text-zinc-400 hover:text-indigo-400 hover:bg-indigo-400/10"
                  >
                    {copiedIndex === index ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                  </Button>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="prose prose-invert max-w-none">
                    <p className="text-zinc-300 whitespace-pre-wrap leading-relaxed">
                      {variant.content.replace('[COPY BUTTON]', '')}
                    </p>
                  </div>
                  <div className="mt-6 pt-6 border-t border-zinc-800/50 flex items-center justify-between">
                    <span className="text-xs text-zinc-500 font-mono">
                      Generated with {tone} Tone • {language}
                    </span>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleCopy(variant.content, index)}
                      className="border-zinc-700 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
                    >
                      [COPY BUTTON]
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
