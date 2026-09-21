// resources/js/pages/seguridad/usuarios/components/Dialogs/RolesSection.tsx

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Search, X, Shield } from 'lucide-react';
import { Role } from '../../types';

interface Props {
    selectedRoles: number[];
    onToggle: (id: number) => void;
    roles: Role[];
    error?: string;
    disabled?: boolean;
}

export function RolesSection({ selectedRoles, onToggle, roles, error, disabled }: Props) {
    const [search, setSearch] = useState('');

    const filteredRoles = roles.filter(
        (r) =>
            r.name.toLowerCase().includes(search.toLowerCase()) ||
            (r.label ?? '').toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section className="border-t pt-5">
            <div className="flex items-center gap-2 mb-4">
                <Shield className="size-4 text-muted-foreground" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Roles asignados
                </h3>
            </div>

            <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Buscar roles..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                    disabled={disabled}
                />
            </div>

            <div className="border rounded-md p-3 h-40 overflow-y-auto">
                {filteredRoles.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                        No se encontraron roles
                    </p>
                ) : (
                    <div className="grid grid-cols-2 gap-1">
                        {filteredRoles.map((role) => (
                            <div
                                key={role.id}
                                className="flex items-center space-x-2 p-1 hover:bg-muted/50 rounded"
                            >
                                <Checkbox
                                    id={`role-${role.id}`}
                                    checked={selectedRoles.includes(role.id)}
                                    onCheckedChange={() => onToggle(role.id)}
                                    disabled={disabled}
                                />
                                <Label
                                    htmlFor={`role-${role.id}`}
                                    className="text-sm font-normal cursor-pointer select-none"
                                >
                                    {role.label ?? role.name}
                                </Label>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {selectedRoles.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                    {selectedRoles.map((id) => {
                        const role = roles.find((r) => r.id === id);
                        return role ? (
                            <Badge
                                key={id}
                                variant="secondary"
                                className="flex items-center gap-1 text-xs"
                            >
                                {role.label ?? role.name}
                                <button
                                    type="button"
                                    onClick={() => onToggle(id)}
                                    className="ml-1 hover:text-destructive"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ) : null;
                    })}
                </div>
            )}

            {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
        </section>
    );
}