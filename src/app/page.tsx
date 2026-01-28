import { Calculator } from '@/components/calculator';
import { UnitConverter } from '@/components/unit-converter';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calculator as CalculatorIcon, Scale } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 font-body">
      <div className="w-full max-w-sm">
        <h1 className="text-4xl font-bold text-center mb-2 text-primary font-headline">mama kasun</h1>
        <p className="text-center text-muted-foreground mb-6">Your everyday calculation companion.</p>
        <Tabs defaultValue="calculator" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="calculator">
              <CalculatorIcon className="w-4 h-4 mr-2" />
              Calculator
            </TabsTrigger>
            <TabsTrigger value="converter">
              <Scale className="w-4 h-4 mr-2" />
              Unit Converter
            </TabsTrigger>
          </TabsList>
          <TabsContent value="calculator">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <Calculator />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="converter">
            <Card>
              <CardContent className="p-6">
                <UnitConverter />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
