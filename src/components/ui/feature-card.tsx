import { ReactNode } from "react";
import { Card } from "@/components/ui/card";

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300 hover:scale-105 border-border bg-card">
      <div className="text-primary mb-4 flex justify-center">{icon}</div>
      <h3 className="text-xl font-serif font-semibold mb-3 text-center">{title}</h3>
      <p className="text-sm text-muted-foreground text-center leading-relaxed">{description}</p>
    </Card>
  );
}
