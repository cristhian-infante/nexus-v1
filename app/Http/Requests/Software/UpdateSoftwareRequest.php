<?php

namespace App\Http\Requests\Software;

class UpdateSoftwareRequest extends StoreSoftwareRequest
{
    protected function idIgnorado(): ?int
    {
        return $this->route('software')?->id;
    }
}
