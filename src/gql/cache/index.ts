import { InMemoryCache } from '@apollo/client';
import { selectedUserIdVar } from './reactiveVars';
import { isUserFormOpenVar } from '../resolvers/localResolvers';

const cache = new InMemoryCache({
    typePolicies: {
        User: {
            fields: {
                isSelected: {
                    read(existing = false) {
                        return existing;
                    },
                },
            },
        },
        BillingAccount: {
            fields: {
                isExpanded: {
                    read(existing = false) {
                        return existing;
                    },
                },
            },
        },
        Product: {
            fields: {
                isSelected: {
                    read(existing = false) {
                        return existing;
                    },
                },
            },
        },
        Query: {
            fields: {
                selectedUserId: {
                    read() {
                        return selectedUserIdVar(); // expose as local field
                    },
                },
                uiState: {
                    read() {
                        return {
                            __typename: 'UIState',
                            isUserFormOpen: isUserFormOpenVar(),
                        };
                    },
                },
            },
        },
    },
});

export default cache;
