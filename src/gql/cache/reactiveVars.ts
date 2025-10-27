import { makeVar } from '@apollo/client';

// A simple reactive variable to track dark mode state
export const isDarkModeVar = makeVar(false);

// Example: selected user
export const selectedUserIdVar = makeVar<string | null>(null);
