return [
    'Account' => [
        'beforeSave' => [
            'Espo\Modules\Autocrm\Hooks\Account\PopulateContactsDescription'
        ]
    ]
];
