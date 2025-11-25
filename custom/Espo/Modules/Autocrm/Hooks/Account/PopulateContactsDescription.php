<?php

namespace Espo\Modules\Autocrm\Hooks\Account;

use Espo\ORM\Entity;
use Espo\Core\DI;

class PopulateContactsDescription
{
    protected $entityManager;

    public function __construct(\Espo\ORM\EntityManager $entityManager)
    {
        $this->entityManager = $entityManager;
    }

    public function beforeSave(Entity $entity, DI $di)
    {
        // Only proceed if the Account exists or will exist
        if (!$entity->id) {
            return;
        }

        $contactRepo = $this->entityManager->getRepository('Contact');

        // Fetch related contacts
        $contacts = $contactRepo->where([
            'account' => $entity->id
        ])->find();

        if (!$contacts) {
            $entity->set('description', '');
            return;
        }

        $lines = [];
        foreach ($contacts as $c) {
            $name = trim($c->get('firstName') . ' ' . $c->get('lastName'));
            $role = $c->get('accountRole') ?: 'No role';
            $lines[] = $name . ' - ' . $role;
        }

        $entity->set('description', implode("\n", $lines));
    }
}
