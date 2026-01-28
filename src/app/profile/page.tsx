'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/firebase';
import { signOutUser } from '@/firebase/auth/auth';
import { toast } from 'sonner';
import { useUserProfile } from '@/hooks/use-user-profile';

export default function ProfilePage() {
  const { user, loading } = useUserProfile();
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
    if (!loading && user?.role === 'admin') {
      router.replace('/admin/dashboard');
    }
  }, [user, loading, router]);

  const handleLogout = async () => {
    try {
      await signOutUser(auth);
      toast.success('Logged out successfully');
      router.push('/');
    } catch (error: any) {
      toast.error('Failed to log out');
    }
  }

  if (loading || !user || user.role === 'admin') {
    return <div className="container mx-auto py-12 text-center">Loading...</div>;
  }
  
  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    const names = name.split(' ');
    return names
      .map((n) => n[0])
      .slice(0, 2)
      .join('');
  };

  return (
    <div className="container mx-auto py-12 max-w-2xl">
      <Card>
        <CardHeader className="text-center">
          <Avatar className="h-24 w-24 mx-auto mb-4">
            <AvatarImage src={user.photoURL || ''} alt={user.displayName || ''} />
            <AvatarFallback className="text-3xl">{getInitials(user.displayName)}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl">{user.displayName}</CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
           {/* Add more profile details here later */}
          <Button variant="destructive" className="w-full" onClick={handleLogout}>
            Log Out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
