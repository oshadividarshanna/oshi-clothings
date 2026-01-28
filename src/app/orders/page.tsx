'use client';
import { useRequireAuth } from '@/hooks/use-require-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function OrdersPage() {
    const { user, loading } = useRequireAuth();

    if (loading || !user) {
        return <div className="container mx-auto py-12 text-center">Loading...</div>;
    }

    return (
        <div className="container mx-auto py-12">
            <h1 className="font-display text-3xl lg:text-4xl font-semibold mb-8">
              My Orders
            </h1>
            <Card>
                <CardHeader>
                    <CardTitle>Order History</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-center py-12 text-muted-foreground">
                        You have not placed any orders yet.
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
