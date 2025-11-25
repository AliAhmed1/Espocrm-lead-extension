// client/custom/src/views/contact/record/list.js
define('custom:views/contact/record/list', ['views/record/list'], function (ListView) {

    return ListView.extend({

        setup: function () {
            console.log('[Custom List] setup called');

            // Ensure filterDefs exists
            this.filterDefs = this.filterDefs || {};

            // Add Has Phone filter
            this.filterDefs.hasPhone = {
                label: 'Has Phone',
                type: 'bool',
                create: function () {
                    console.log('[Custom List] Creating hasPhone filter');
                    return { value: null };
                }
            };

            console.log('[Custom List] filterDefs:', this.filterDefs);

            // Call parent setup
            ListView.prototype.setup.call(this);

            console.log('[Custom List] setup complete');
        },

        setupFilters: function () {
            console.log('[Custom List] setupFilters called');

            // Call parent setupFilters first
            ListView.prototype.setupFilters.call(this);

            if (!this.filters.hasPhone) {
                this.filters.hasPhone = {
                    label: this.translate('Has Phone', 'labels'),
                    name: 'hasPhone',
                    type: 'bool',
                };
                console.log('[Custom List] Added hasPhone filter to this.filters:', this.filters.hasPhone);
            }
        },

        applyFilter: function (filter) {
            console.log('[Custom List] applyFilter called for filter:', filter);

            if (filter.name === 'hasPhone') {
                this.collection.filter = function (model) {
                    const phone = model.get('phoneNumber');
                    if (filter.value === true) {
                        return phone && phone.length > 0;
                    } else if (filter.value === false) {
                        return !phone || phone.length === 0;
                    }
                    return true;
                };

                console.log('[Custom List] hasPhone filter applied with value:', filter.value);
                this.render();
                return;
            }

            // Default behavior for other filters
            ListView.prototype.applyFilter.call(this, filter);
        }

    });

});
