export type LoginState = {
  error?: string;
};

export type ResourceFormState = {
  error?: string;
  fieldErrors?: Record<string, string>;
};
