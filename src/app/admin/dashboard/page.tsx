'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminDashboardPage() {
    return (
        <div className="container mx-auto py-12">
            <h1 className="font-display text-3xl lg:text-4xl font-semibold mb-8">
              Admin Dashboard
            </h1>
            <Card>
                <CardHeader>
                    <CardTitle>Welcome, Admin!</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-12 text-muted-foreground">
                        Your admin dashboard content goes here.
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
