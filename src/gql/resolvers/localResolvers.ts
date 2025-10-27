import { makeVar } from '@apollo/client';

// 1️⃣ Create reactive variable
export const isUserFormOpenVar = makeVar(false);

// 2️⃣ Client resolvers
export const localResolvers = {
    Query: {
        uiState: () => ({
            isUserFormOpen: isUserFormOpenVar(),
            __typename: 'UIState',
        }),
    },
    Mutation: {
        toggleUserForm: () => {
            const current = isUserFormOpenVar();
            isUserFormOpenVar(!current);
            return !current;
        },
    },
};
