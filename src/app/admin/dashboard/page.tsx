'use client';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { DollarSign, Users, CreditCard, Package } from 'lucide-react';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useFirestore } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useMemo } from 'react';

// Mock data for the chart
const chartData = [
  { month: 'January', revenue: 1860 },
  { month: 'February', revenue: 3050 },
  { month: 'March', revenue: 2370 },
  { month: 'April', revenue: 7300 },
  { month: 'May', revenue: 2090 },
  { month: 'June', revenue: 3140 },
];

const chartConfig = {
  revenue: {
    label: 'Revenue',
    color: 'hsl(var(--primary))',
  },
};


export default function AdminDashboardPage() {
    const firestore = useFirestore();

    const usersQuery = useMemo(() => collection(firestore, 'users'), [firestore]);
    const { data: users, loading: usersLoading } = useCollection(usersQuery);

    const productsQuery = useMemo(() => collection(firestore, 'products'), [firestore]);
    const { data: products, loading: productsLoading } = useCollection(productsQuery);
    
    const ordersQuery = useMemo(() => collection(firestore, 'orders'), [firestore]);
    const { data: orders, loading: ordersLoading } = useCollection<{totalPrice: number}>(ordersQuery);

    const totalRevenue = useMemo(() => {
        if (!orders) return 0;
        return orders.reduce((acc, order) => acc + (order.totalPrice || 0), 0);
    }, [orders]);

    const loading = usersLoading || productsLoading || ordersLoading;

    return (
        <div className="container mx-auto py-12">
            <h1 className="font-display text-3xl lg:text-4xl font-semibold mb-8">
              Admin Dashboard
            </h1>
            
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            ${loading ? '...' : totalRevenue.toFixed(2)}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            All-time revenue from all orders
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Orders</CardTitle>
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {loading ? '...' : `+${orders?.length || 0}`}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Total number of orders placed
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                           {loading ? '...' : `+${users?.length || 0}`}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Total registered users
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Products</CardTitle>
                        <Package className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {loading ? '...' : `+${products?.length || 0}`}
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Total products in store
                        </p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Revenue Overview</CardTitle>
                    <CardDescription>Monthly revenue for the last 6 months.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[300px] w-full">
                        <BarChart data={chartData} accessibilityLayer>
                            <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                tickFormatter={(value) => value.slice(0, 3)}
                            />
                             <YAxis />
                            <Tooltip
                                cursor={false}
                                content={<ChartTooltipContent indicator="dot" />}
                            />
                            <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    );
}
