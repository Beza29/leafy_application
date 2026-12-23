import { validateName } from './validators';

// Only the name can be edited (the email is the login, so it stays fixed).
export const validateProfile = (values) => ({
  name: validateName(values.name),
});

export const hasProfileErrors = (errors) => Object.values(errors).some(Boolean);

// Merges the saved changes over the account data.
export const withProfile = (user, profile) =>
  profile && profile.name ? { ...user, name: profile.name } : user;
