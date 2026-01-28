"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { calculatorButtons } from '@/lib/constants';
import { safeEval } from '@/lib/utils';

export function Calculator() {
  const [expression, setExpression] = useState('');
  const [display, setDisplay] = useState('0');
  const [memory, setMemory] = useState(0);
  const [isResult, setIsResult] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (expression === '') {
      setDisplay('0');
    } else {
      const lastEntry = expression.split(/(\s[+\-*/]\s)/).pop();
      if (lastEntry && !lastEntry.match(/[+\-*/]/)) {
        setDisplay(lastEntry);
      }
    }
  }, [expression]);

  const handleClear = () => {
    setExpression('');
    setDisplay('0');
    setIsResult(false);
  };

  const handleNumber = (value: string) => {
    if (isResult) {
      setExpression(value);
      setIsResult(false);
    } else {
      setExpression((prev) => (prev === '0' ? value : prev + value));
    }
  };

  const handleOperator = (value: string) => {
    setIsResult(false);
    setExpression((prev) => {
      const trimmed = prev.trim();
      if (trimmed === '' || trimmed.endsWith('(')) return prev;
      if (['+', '-', '*', '/'].includes(trimmed.slice(-1))) {
        return `${trimmed.slice(0, -1)} ${value} `;
      }
      return `${trimmed} ${value} `;
    });
  };

  const handleEquals = () => {
    if (expression.trim() === '') return;
    try {
      let evalExpr = expression;
      // Handle trailing operators
      if (['+', '-', '*', '/'].includes(evalExpr.trim().slice(-1))) {
        evalExpr = evalExpr.trim().slice(0, -1);
      }

      const result = safeEval(evalExpr);
      if (isNaN(result)) {
        throw new Error('Invalid calculation');
      }

      const formattedResult = String(Number(result.toPrecision(15)));
      setExpression(formattedResult);
      setDisplay(formattedResult);
      setIsResult(true);
    } catch (error) {
      setDisplay('Error');
      setExpression('');
      toast({
        title: "Calculation Error",
        description: "The expression is invalid. Please check your input.",
        variant: "destructive"
      });
    }
  };

  const handleFunction = (value: string) => {
    setIsResult(false);
    switch (value) {
      case 'AC':
        handleClear();
        break;
      case 'backspace':
        if(isResult) {
            handleClear();
            return;
        }
        setExpression((prev) => prev.trim().slice(0, -1).trim());
        break;
      case '+/-':
        setExpression(prev => {
          const match = prev.match(/(-?\d+\.?\d*)$/);
          if (match) {
            const lastNum = match[0];
            const newNum = lastNum.startsWith('-') ? lastNum.substring(1) : `-${lastNum}`;
            return prev.substring(0, prev.length - lastNum.length) + newNum;
          }
          return prev;
        });
        break;
      case '%':
         setExpression(prev => {
          const match = prev.match(/(\d+\.?\d*)$/);
           if (match) {
             const lastNum = match[0];
             const newNum = (parseFloat(lastNum) / 100).toString();
             return prev.substring(0, prev.length - lastNum.length) + newNum;
           }
           return prev;
        });
        break;
      case '.':
        setExpression(prev => {
           const parts = prev.split(/(\s[+\-*/]\s)/);
           const lastPart = parts[parts.length - 1];
           if (lastPart && !lastPart.includes('.')) {
             return prev + '.';
           }
           return prev;
        });
        break;
      case '(':
      case ')':
        setExpression(prev => prev + value);
        break;
    }
  };
  
  const handleMemory = (value: string) => {
    const currentVal = parseFloat(display);
    if (isNaN(currentVal) && value !== 'MR' && value !== 'MC') return;

    switch (value) {
      case 'M+':
        setMemory(prev => prev + currentVal);
        toast({ title: 'Memory Updated', description: `${currentVal} added to memory.` });
        break;
      case 'M-':
        setMemory(prev => prev - currentVal);
        toast({ title: 'Memory Updated', description: `${currentVal} subtracted from memory.` });
        break;
      case 'MR':
        handleNumber(String(memory));
        break;
      case 'MC':
        setMemory(0);
        toast({ title: 'Memory Cleared' });
        break;
    }
  };

  const handleClick = (btn: { type: string; value: string; }) => {
    switch (btn.type) {
      case 'number':
        handleNumber(btn.value);
        break;
      case 'operator':
        handleOperator(btn.value);
        break;
      case 'equals':
        handleEquals();
        break;
      case 'function':
        handleFunction(btn.value);
        break;
      case 'memory':
        handleMemory(btn.value);
        break;
    }
  };

  return (
    <div className="flex flex-col bg-card">
      <div className="p-6 text-right space-y-2">
        <div className="h-8 text-muted-foreground truncate" title={expression || '0'}>{expression || '0'}</div>
        <div className="text-5xl font-bold text-foreground" title={display}>{display}</div>
      </div>
      <div className="p-2 bg-muted/50 grid grid-cols-4 gap-2">
        {calculatorButtons.flat().map((btn) => (
          <Button
            key={btn.value}
            onClick={() => handleClick(btn)}
            className={`h-16 text-xl rounded-lg transition-transform duration-100 ease-in-out active:scale-95 ${btn.className || ''}`}
            aria-label={btn.label}
          >
            {btn.value === 'backspace' ? <btn.icon className="w-6 h-6" /> : btn.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
