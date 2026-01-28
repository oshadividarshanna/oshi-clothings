"use client";

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CONVERSION_CATEGORIES, performConversion } from '@/lib/constants';

export function UnitConverter() {
  const [category, setCategory] = useState(Object.keys(CONVERSION_CATEGORIES)[0]);
  const [inputValue, setInputValue] = useState('1');

  const units = useMemo(() => Object.keys(CONVERSION_CATEGORIES[category].units), [category]);
  
  const [fromUnit, setFromUnit] = useState(units[0]);
  const [toUnit, setToUnit] = useState(units[1] || units[0]);

  const outputValue = useMemo(() => {
    const inputNum = parseFloat(inputValue);
    if (isNaN(inputNum)) return '';
    return performConversion(category, fromUnit, toUnit, inputNum);
  }, [category, fromUnit, toUnit, inputValue]);

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    const newUnits = Object.keys(CONVERSION_CATEGORIES[newCategory].units);
    setFromUnit(newUnits[0]);
    setToUnit(newUnits[1] || newUnits[0]);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select value={category} onValueChange={handleCategoryChange}>
          <SelectTrigger id="category">
            <SelectValue placeholder="Select a category" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {Object.keys(CONVERSION_CATEGORIES).map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {CONVERSION_CATEGORIES[cat].name}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4 items-end">
        <div className="space-y-2">
          <Label htmlFor="fromValue">From</Label>
          <Input
            id="fromValue"
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter value"
          />
          <Select value={fromUnit} onValueChange={setFromUnit}>
            <SelectTrigger>
              <SelectValue placeholder="Unit" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {units.map((unit) => (
                  <SelectItem key={unit} value={unit}>
                    {unit}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="toValue">To</Label>
          <Input
            id="toValue"
            type="text"
            value={outputValue}
            readOnly
            className="font-bold bg-muted"
            placeholder="Result"
          />
          <Select value={toUnit} onValueChange={setToUnit}>
            <SelectTrigger>
              <SelectValue placeholder="Unit" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {units.map((unit) => (
                  <SelectItem key={unit} value={unit}>
                    {unit}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>
      <p className="text-center text-sm text-muted-foreground pt-4">
        {inputValue} {fromUnit} is equal to {outputValue} {toUnit}.
      </p>
    </div>
  );
}
