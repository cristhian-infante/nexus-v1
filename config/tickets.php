<?php

/*
|--------------------------------------------------------------------------
| Mesa de ayuda
|--------------------------------------------------------------------------
|
| Los tiempos por prioridad (SLA), las zonas y la cobertura de los técnicos se editan desde
| Nexus (Mesa de ayuda → Catálogos). Aquí queda lo que casi nunca cambia.
|
*/

return [

    /*
    | Cierre por silencio (comando tickets:cerrar-resueltos, cada noche).
    | Resolver no es cerrar: cierra quien reportó al confirmar. Si nunca confirma, a los
    | `dias_recordatorio` se le recuerda y a los `dias_cierre` se cierra solo, pero solo si el
    | recordatorio lleva al menos `dias_gracia`: nadie se queda sin ticket sin haber sido avisado.
    */
    'cierre' => [
        'dias_recordatorio' => (int) env('TICKETS_DIAS_RECORDATORIO', 3),
        'dias_cierre' => (int) env('TICKETS_DIAS_CIERRE', 7),
        'dias_gracia' => (int) env('TICKETS_DIAS_GRACIA', 3),
    ],

];
