<?php

namespace App\Models;

use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Carbon;
use Laravel\Fortify\TwoFactorAuthenticatable;
use Spatie\Permission\Traits\HasRoles;

/**
 * @property int $id
 * @property string $name
 * @property string $email
 * @property string|null $entra_object_id Cuenta de Microsoft Entra vinculada (inmutable)
 * @property Carbon|null $entra_ultimo_login_at
 * @property Carbon|null $email_verified_at
 * @property string|null $password Null en las cuentas que entran con Microsoft
 * @property string|null $two_factor_secret
 * @property string|null $two_factor_recovery_codes
 * @property Carbon|null $two_factor_confirmed_at
 * @property string|null $remember_token
 * @property int|null $persona_id
 * @property bool $estado
 * @property bool $must_change_password
 * @property Carbon|null $password_changed_at
 * @property int|null $creado_por
 * @property int|null $actualizado_por
 * @property int|null $eliminado_por
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['name', 'email', 'password', 'persona_id', 'estado', 'must_change_password', 'password_changed_at'])]
#[Hidden(['password', 'two_factor_secret', 'two_factor_recovery_codes', 'remember_token', 'entra_object_id'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, HasRoles, Notifiable, SoftDeletes,TwoFactorAuthenticatable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'persona_id',
        'estado',
        'must_change_password',
        'password_changed_at',
        'area_ad',
        'jefe_ad_nombre',
        'jefe_ad_correo',
        'creado_por',
        'actualizado_por',
        'eliminado_por',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'two_factor_confirmed_at' => 'datetime',
            'estado' => 'boolean',
            'must_change_password' => 'boolean',
            'password_changed_at' => 'datetime',
            'entra_ultimo_login_at' => 'datetime',
            'deleted_at' => 'datetime',
        ];
    }

    public function persona()
    {
        return $this->belongsTo(Persona::class);
    }

    public function creador()
    {
        return $this->belongsTo(User::class, 'creado_por');
    }

    public function actualizador()
    {
        return $this->belongsTo(User::class, 'actualizado_por');
    }

    public function eliminador()
    {
        return $this->belongsTo(User::class, 'eliminado_por');
    }

    public function firmaUsuario()
    {
        return $this->hasOne(FirmaUsuario::class)->where('activo', true);
    }

    /** Cobertura para la asignación automática de tickets (solo técnicos). */
    public function perfilTecnico(): HasOne
    {
        return $this->hasOne(PerfilTecnico::class);
    }
}
