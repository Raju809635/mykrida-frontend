export const isValidEmail = (value: string): boolean => /\S+@\S+\.\S+/.test(value);

export const minLength = (value: string, min: number): boolean => value.trim().length >= min;
