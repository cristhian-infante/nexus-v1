import { CheckCircle2, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export const BooleanBadge = ({ value }: { value: boolean | undefined }) => {
    const isActive = value ?? false;

    return (
        <Badge
            variant="outline"
            className={`
                text-[10px] px-2 py-0 h-5 font-medium border
                ${isActive
                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                    : 'bg-gray-50 text-gray-500 border-gray-200'
                }
            `}
        >
            {isActive ? (
                <>
                    <CheckCircle2 className="h-3 w-3 mr-1 text-blue-500" />
                    Sí
                </>
            ) : (
                <>
                    <XCircle className="h-3 w-3 mr-1 text-gray-400" />
                    No
                </>
            )}
        </Badge>
    );
};