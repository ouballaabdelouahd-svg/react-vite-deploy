import { LucideIcon } from 'lucide-react';

interface ValueCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const ValueCard = ({ icon: Icon, title, description }: ValueCardProps) => {
  return (
    <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card hover:shadow-md transition-all duration-300 group">
      <div className="p-4 bg-accent/10 rounded-full mb-4 group-hover:bg-accent/20 transition-colors">
        <Icon className="h-8 w-8 text-accent" />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
};

export default ValueCard;