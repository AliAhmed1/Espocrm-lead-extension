define('custom:views/lead/record/detail', ['views/record/detail', 'ajax'], function (RecordDetailView, Ajax) {

    const LeadDetailView = RecordDetailView.extend({

        setup: function () {
            RecordDetailView.prototype.setup.call(this);

            this.addDropdownItem({
                name: 'findContacts',
                label: 'Find Contacts',
                action: 'findContacts'
            });
        },

        actionFindContacts: function () {
            const email = this.model.get('emailAddress');

            if (!email) {
                Espo.Ui.error('This Lead has no email address.');
                return;
            }

            // ✅ Use Espo Ajax API instead of this.ajaxPostRequest
            Ajax.postRequest('Autocrm/Lead/action/findContacts', { email: email })
                .then(response => {
                    if (response.success && response.contacts.length > 0) {
                        const names = response.contacts.map(c => `${c.firstName} ${c.lastName}`).join(', ');
                        Espo.Ui.success(`Found contacts: ${names}`);
                        console.log('Contacts:', response.contacts);
                    } else {
                        Espo.Ui.warning('No matching contacts found.');
                    }
                })
                .catch(() => {
                    Espo.Ui.error('Error searching for contacts.');
                });
        }

    });

    return LeadDetailView;
});
