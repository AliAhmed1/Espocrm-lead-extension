Espo.define('autocrm:views/lead/record/detail', 'crm:views/lead/record/detail', function (Dep) {

    return Dep.extend({

        setupActionItems() {
            Dep.prototype.setupActionItems.call(this);

            // Use dropdownItemList in EspoCRM 9.x
            if (!this.dropdownItemList) {
                this.dropdownItemList = [];
            }

            this.dropdownItemList.push({
                name: 'findContacts',
                label: 'Find Contacts',
                action: 'findContacts'
            });
        },

        actionFindContacts: function () {
            const email = this.model.get('emailAddress');

            if (!email) {
                Espo.Ui.notify('No email address found.', 'warning');
                return;
            }

            Espo.Ui.notify('Searching contacts...', 'info');

            // Properly load the collection factory
            this.getCollectionFactory().create('Contact', function (collection) {
                collection.where = [
                    { type: 'equals', attribute: 'emailAddress', value: email }
                ];

                collection.fetch().then(() => {
                    if (!collection.models.length) {
                        Espo.Ui.notify('No contacts found.', 'warning');
                        return;
                    }

                    const contacts = collection.models.map(m =>
                        `${m.get('firstName') || ''} ${m.get('lastName') || ''}`.trim()
                    );

                    Espo.Ui.notify(`Found contacts:\n${contacts.join('\n')}`, 'success');
                    console.log('Found contacts:', contacts);
                }).catch(() => {
                    Espo.Ui.notify('Error fetching contacts.', 'error');
                });
            });
        }
    });
});
