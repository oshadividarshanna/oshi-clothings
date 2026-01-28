'use client';
import { useRequireAdmin } from '@/hooks/use-require-admin';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, loading } = useRequireAdmin();

    if(loading || !user) {
        return <div className="container mx-auto py-12 text-center">Loading or redirecting...</div>;
    }
    
    return <>{children}</>;
}
