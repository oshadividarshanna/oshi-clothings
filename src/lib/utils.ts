import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function safeEval(expression: string): number {
  try {
    // Sanitize to prevent malicious code injection.
    // Allow numbers, basic operators, parentheses, dots, and 'e' for scientific notation.
    const sanitizedExpression = expression.replace(/[^-()\d/*+.\se]/g, '');

    // The Function constructor provides a scope sandbox, safer than eval().
    const result = new Function('return ' + sanitizedExpression)();

    if (typeof result !== 'number' || !isFinite(result)) {
        throw new Error('Invalid calculation result');
    }
    
    return result;
  } catch (error) {
    console.error('Error evaluating expression:', error);
    // Return NaN to indicate an error that can be checked with isNaN()
    return NaN;
  }
}
