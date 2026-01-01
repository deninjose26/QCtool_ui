import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const statusBadgeVariants = cva(
  "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
  {
    variants: {
      variant: {
        approved: "bg-success/10 text-success",
        rejected: "bg-destructive/10 text-destructive",
        pending: "bg-warning/10 text-warning",
        active: "bg-info/10 text-info",
        inactive: "bg-muted text-muted-foreground",
        uploading: "bg-info/10 text-info",
        completed: "bg-success/10 text-success",
        failed: "bg-destructive/10 text-destructive",
        waiting: "bg-muted text-muted-foreground",
        paused: "bg-warning/10 text-warning",
      },
    },
    defaultVariants: {
      variant: "pending",
    },
  }
);

export interface StatusBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusBadgeVariants> {
  children: React.ReactNode;
}

export const StatusBadge = ({ className, variant, children, ...props }: StatusBadgeProps) => {
  return (
    <span className={cn(statusBadgeVariants({ variant }), className)} {...props}>
      {children}
    </span>
  );
};

// Helper to map common status strings to variants
export const getStatusVariant = (status: string): StatusBadgeProps['variant'] => {
  const statusMap: Record<string, StatusBadgeProps['variant']> = {
    approved: 'approved',
    rejected: 'rejected',
    pending: 'pending',
    active: 'active',
    inactive: 'inactive',
    disabled: 'inactive',
    uploading: 'uploading',
    uploaded: 'completed',
    completed: 'completed',
    ready_for_qc: 'pending',
    qc_in_progress: 'active',
    qc_completed: 'completed',
    failed: 'failed',
    waiting: 'waiting',
    paused: 'paused',
  };
  return statusMap[status] || 'pending';
};

// Format status for display
export const formatStatus = (status: string): string => {
  return status
    .replace(/_/g, ' ')
    .replace(/\b\w/g, l => l.toUpperCase());
};
