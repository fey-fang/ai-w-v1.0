import { Construction } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
  description?: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="min-h-full flex items-center justify-center p-8">
      <div className="text-center">
        <Construction size={64} className="text-[#3B82F6] mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-[#1F2937] mb-2">{title}</h1>
        {description && (
          <p className="text-sm text-[#6B7280]">{description}</p>
        )}
      </div>
    </div>
  );
}
