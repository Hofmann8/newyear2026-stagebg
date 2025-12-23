/**
 * Lucky Draw Utility
 * Generates random integers for the lucky draw feature
 */

/**
 * Error thrown when lucky draw input validation fails
 */
export class LuckyDrawValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LuckyDrawValidationError';
  }
}

/**
 * Validates the maximum value for lucky draw
 * @param max - The maximum value (X) for the draw range
 * @returns true if valid
 * @throws LuckyDrawValidationError if validation fails
 */
export const validateLuckyDrawMax = (max: unknown): max is number => {
  if (typeof max !== 'number') {
    throw new LuckyDrawValidationError('Maximum value must be a number');
  }
  if (!Number.isInteger(max)) {
    throw new LuckyDrawValidationError('Maximum value must be an integer');
  }
  if (max < 1) {
    throw new LuckyDrawValidationError('Maximum value must be at least 1');
  }
  if (!Number.isFinite(max)) {
    throw new LuckyDrawValidationError('Maximum value must be a finite number');
  }
  return true;
};

/**
 * Generates a random integer between 1 and max (inclusive)
 * @param max - The maximum value (X) for the draw range, must be >= 1
 * @returns A random integer N where 1 <= N <= max
 * @throws LuckyDrawValidationError if max is invalid
 * 
 * Requirements: 6.1, 6.4
 */
export const generateLuckyNumber = (max: number): number => {
  validateLuckyDrawMax(max);
  
  // Generate random integer between 1 and max (inclusive)
  // Math.random() returns [0, 1), so Math.floor(Math.random() * max) gives [0, max-1]
  // Adding 1 shifts the range to [1, max]
  return Math.floor(Math.random() * max) + 1;
};
