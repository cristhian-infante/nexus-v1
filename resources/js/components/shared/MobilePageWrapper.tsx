// resources/js/components/shared/MobilePageWrapper.tsx
import { ReactNode } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MobileList } from './MobileList';

interface MobilePageWrapperProps<T> {
    data: T[];
    searchTerm: string;
    onSearchChange: (value: string) => void;
    onPageChange: (page: number) => void;
    currentPage: number;
    lastPage: number;
    renderItem: (item: T) => ReactNode;
    searchPlaceholder?: string;
    emptyMessage?: string;
    desktopComponent: ReactNode;
}

export function MobilePageWrapper<T>({
    data,
    searchTerm,
    onSearchChange,
    onPageChange,
    currentPage,
    lastPage,
    renderItem,
    searchPlaceholder,
    emptyMessage,
    desktopComponent,
}: MobilePageWrapperProps<T>) {
    const isMobile = useIsMobile();

    if (isMobile) {
        return (
            <MobileList
                data={data}
                searchTerm={searchTerm}
                onSearchChange={onSearchChange}
                onPageChange={onPageChange}
                currentPage={currentPage}
                lastPage={lastPage}
                renderItem={renderItem}
                searchPlaceholder={searchPlaceholder}
                emptyMessage={emptyMessage}
            />
        );
    }

    return <>{desktopComponent}</>;
}