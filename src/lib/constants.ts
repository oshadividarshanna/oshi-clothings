import { Delete } from 'lucide-react';
import type { ComponentType, SVGProps } from 'react';

type ButtonType = 'operator' | 'number' | 'function' | 'memory' | 'equals';

export interface CalculatorButton {
  label: string;
  value: string;
  type: ButtonType;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
}

export const calculatorButtons: CalculatorButton[][] = [
  [
    { label: 'AC', value: 'AC', type: 'function', className: 'bg-secondary hover:bg-secondary/80 text-destructive' },
    { label: '(', value: '(', type: 'function', className: 'bg-secondary hover:bg-secondary/80' },
    { label: ')', value: ')', type: 'function', className: 'bg-secondary hover:bg-secondary/80' },
    { label: '⌫', value: 'backspace', icon: Delete, type: 'function', className: 'bg-secondary hover:bg-secondary/80 text-accent' },
  ],
  [
    { label: 'MC', value: 'MC', type: 'memory', className: 'bg-secondary hover:bg-secondary/80' },
    { label: 'MR', value: 'MR', type: 'memory', className: 'bg-secondary hover:bg-secondary/80' },
    { label: 'M-', value: 'M-', type: 'memory', className: 'bg-secondary hover:bg-secondary/80' },
    { label: 'M+', value: 'M+', type: 'memory', className: 'bg-secondary hover:bg-secondary/80' },
  ],
  [
    { label: '7', value: '7', type: 'number' },
    { label: '8', value: '8', type: 'number' },
    { label: '9', value: '9', type: 'number' },
    { label: '÷', value: '/', type: 'operator', className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
  ],
  [
    { label: '4', value: '4', type: 'number' },
    { label: '5', value: '5', type: 'number' },
    { label: '6', value: '6', type: 'number' },
    { label: '×', value: '*', type: 'operator', className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
  ],
  [
    { label: '1', value: '1', type: 'number' },
    { label: '2', value: '2', type: 'number' },
    { label: '3', value: '3', type: 'number' },
    { label: '−', value: '-', type: 'operator', className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
  ],
  [
    { label: '0', value: '0', type: 'number', className: 'col-span-2' },
    { label: '.', value: '.', type: 'function' },
    { label: '+', value: '+', type: 'operator', className: 'bg-accent text-accent-foreground hover:bg-accent/90' },
  ],
  [
    { label: '%', value: '%', type: 'function', className: 'bg-secondary hover:bg-secondary/80' },
    { label: '±', value: '+/-', type: 'function', className: 'bg-secondary hover:bg-secondary/80' },
    { label: '=', value: '=', type: 'equals', className: 'col-span-2 bg-primary text-primary-foreground hover:bg-primary/90' },
  ],
];


// Unit Conversion Constants

type ConversionData = {
  [key: string]: {
    name: string;
    units: {
      [key: string]: number;
    };
    base: string;
    formulas?: {
      [key: string]: (val: number) => number;
    }
  };
};

export const CONVERSION_CATEGORIES: ConversionData = {
  length: {
    name: 'Length',
    units: {
      Meters: 1,
      Kilometers: 1000,
      Miles: 1609.34,
      Feet: 0.3048,
    },
    base: 'Meters',
  },
  weight: {
    name: 'Weight',
    units: {
      Grams: 1,
      Kilograms: 1000,
      Pounds: 453.592,
      Ounces: 28.3495,
    },
    base: 'Grams',
  },
  temperature: {
    name: 'Temperature',
    units: {
        Celsius: 0,
        Fahrenheit: 0,
        Kelvin: 0,
    },
    base: 'Celsius',
    formulas: {
        'Celsius_to_Fahrenheit': (c: number) => c * 9/5 + 32,
        'Celsius_to_Kelvin': (c: number) => c + 273.15,
        'Fahrenheit_to_Celsius': (f: number) => (f - 32) * 5/9,
        'Fahrenheit_to_Kelvin': (f: number) => (f - 32) * 5/9 + 273.15,
        'Kelvin_to_Celsius': (k: number) => k - 273.15,
        'Kelvin_to_Fahrenheit': (k: number) => (k - 273.15) * 9/5 + 32,
    }
  },
};

export const performConversion = (
  category: string,
  from: string,
  to: string,
  value: number
): string => {
  if (from === to) return String(value);

  const catData = CONVERSION_CATEGORIES[category];

  if (catData.formulas) {
      const formulaKey = `${from}_to_${to}`;
      const formula = catData.formulas[formulaKey];
      if(formula) {
        return formula(value).toFixed(4);
      }
      // Handle reverse if direct formula not found
      const revFormulaKey = `${to}_to_${from}`;
      const revFormula = Object.entries(catData.formulas).find(([key, _]) => key === revFormulaKey);
      if(revFormula) {
        // This is complex, let's assume direct formulas for simplicity of example.
      }
      return value.toString(); // Fallback for same unit conversion in temp
  }

  const fromRate = catData.units[from];
  const toRate = catData.units[to];
  const baseValue = value * fromRate;
  const result = baseValue / toRate;
  
  return result.toFixed(4);
};
