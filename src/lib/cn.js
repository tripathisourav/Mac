/**
 * Join conditional class names.
 * @param {...(string | false | null | undefined)} parts
 * @returns {string}
 */
export const cn = (...parts) => parts.filter(Boolean).join(' ')
