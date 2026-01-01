import { Shield, FileText, Users, BarChart3, Upload, CheckCircle } from 'lucide-react';

export const AppLogo = ({ className = "h-8 w-8" }: { className?: string }) => (
  <div className={`flex items-center justify-center rounded-lg bg-primary text-primary-foreground ${className}`}>
    <Shield className="h-5 w-5" />
  </div>
);

export const FeatureIcons = {
  Upload: Upload,
  QC: CheckCircle,
  Document: FileText,
  Users: Users,
  Reports: BarChart3,
  Security: Shield,
};
