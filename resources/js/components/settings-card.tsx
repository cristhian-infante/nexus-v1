// resources/js/components/settings-card.tsx

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SettingsCardProps {
    title: string;
    description?: string;
    badge?: ReactNode;
    variant?: 'default' | 'danger';
    children: ReactNode;
    className?: string;
}

export function SettingsCard({
    title,
    description,
    badge,
    variant = 'default',
    children,
    className,
}: SettingsCardProps) {
    const isDanger = variant === 'danger';

    return (
        <section
            className={cn(
                'rounded-xl border bg-card shadow-sm',
                isDanger && 'border-destructive/30',
                className,
            )}
        >
            {/* Header */}
            <div className={cn(
                'flex flex-col gap-1 border-b px-5 py-4 md:px-6',
                isDanger && 'bg-destructive/5',
            )}>
                <div className="flex items-center justify-between gap-3">
                    <h2 className={cn(
                        'text-base font-semibold',
                        isDanger && 'text-destructive',
                    )}>
                        {title}
                    </h2>
                    {badge}
                </div>
                {description && (
                    <p className="text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>

            {/* Body */}
            <div className="p-5 md:p-6">
                {children}
            </div>
        </section>
    );
}