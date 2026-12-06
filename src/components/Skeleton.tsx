import React from 'react';
import { Package } from 'lucide-react';

export const Skeleton: React.FC<{ className?: string }> = ({ className = 'h-4 w-full' }) => {
  return (
    <div 
      className={`animate-pulse bg-warm-surface-3 rounded-xl ${className}`} 
      aria-hidden="true" 
    />
  );
};

export const ShipmentCardSkeleton: React.FC = () => {
  return (
    <div className="p-5 rounded-2xl border border-warm bg-warm-surface space-y-4 shadow-warm-sm animate-pulse">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-warm-surface-3" />
          <div className="space-y-1.5">
            <div className="w-32 h-4 bg-warm-surface-3 rounded-md" />
            <div className="w-20 h-3 bg-warm-surface-3 rounded-md" />
          </div>
        </div>
        <div className="w-24 h-6 bg-warm-surface-3 rounded-full" />
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="space-y-1">
          <div className="w-16 h-3 bg-warm-surface-3 rounded-md" />
          <div className="w-28 h-4 bg-warm-surface-3 rounded-md" />
        </div>
        <div className="space-y-1">
          <div className="w-16 h-3 bg-warm-surface-3 rounded-md" />
          <div className="w-28 h-4 bg-warm-surface-3 rounded-md" />
        </div>
      </div>

      <div className="h-2 w-full bg-warm-surface-3 rounded-full mt-3" />
    </div>
  );
};

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 4 }) => {
  return (
    <div className="space-y-3 animate-pulse">
      {Array.from({ length: rows }).map((_, i) => (
        <div 
          key={i} 
          className="p-4 rounded-xl border border-warm bg-warm-surface flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3 w-1/3">
            <div className="w-8 h-8 rounded-lg bg-warm-surface-3 shrink-0" />
            <div className="space-y-1 w-full">
              <div className="h-3.5 bg-warm-surface-3 rounded-md w-3/4" />
              <div className="h-2.5 bg-warm-surface-3 rounded-md w-1/2" />
            </div>
          </div>
          <div className="h-4 bg-warm-surface-3 rounded-md w-24 hidden sm:block" />
          <div className="h-4 bg-warm-surface-3 rounded-md w-20" />
          <div className="h-7 bg-warm-surface-3 rounded-lg w-20 shrink-0" />
        </div>
      ))}
    </div>
  );
};

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction
}) => {
  return (
    <div className="text-center py-12 px-6 rounded-3xl border border-dashed border-warm bg-warm-surface-2 flex flex-col items-center justify-center max-w-lg mx-auto space-y-3 shadow-warm-sm">
      <div className="w-14 h-14 rounded-2xl bg-warm-primary-soft text-warm-primary flex items-center justify-center shadow-2xs">
        {icon || <Package className="w-7 h-7" />}
      </div>
      <h3 className="text-base font-bold text-warm tracking-tight">
        {title}
      </h3>
      <p className="text-xs text-warm-muted max-w-sm leading-relaxed">
        {description}
      </p>
      {(actionLabel || secondaryActionLabel) && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {actionLabel && onAction && (
            <button
              onClick={onAction}
              className="px-4 py-2 btn-terracotta text-xs font-bold rounded-xl shadow-warm-sm"
            >
              {actionLabel}
            </button>
          )}
          {secondaryActionLabel && onSecondaryAction && (
            <button
              onClick={onSecondaryAction}
              className="px-4 py-2 btn-terracotta-outline text-xs font-semibold rounded-xl"
            >
              {secondaryActionLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
