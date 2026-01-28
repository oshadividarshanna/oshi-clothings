'use client';
import { useAuth } from '@/firebase';
import { signOutUser } from '@/firebase/auth/auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useRequireAuth } from '@/hooks/use-require-auth';
import { toast } from 'sonner';

export default function ProfilePage() {
  const { user, loading } = useRequireAuth();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOutUser(auth);
      toast.success('Logged out successfully');
      router.push('/');
    } catch (error: any) {
      toast.error('Failed to log out');
    }
  }

  if (loading) {
    return <div className="container mx-auto py-12 text-center">Loading...</div>;
  }
  
  if (!user) {
    return null; // or a redirect component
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
