'use client';

import { useAuth } from '@/contexts/AuthContext';
import { NotificationCenter } from '@/components/ui/templates/notification-center';
import { Button } from '@/components/ui/atoms/button';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function NotificationsPageRoute() {
  const { user } = useAuth();
  const router = useRouter();

  if (!user) {
    router.push('/auth');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Button 
              variant="ghost" 
              onClick={() => router.push('/')}
              className="text-green-600 hover:text-green-700 flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Tennis Courts
            </Button>
          </div>
        </div>
      </header>
      <NotificationCenter 
        notifications={[]}
        onMarkAsRead={(id) => console.log('Mark as read:', id)}
        onMarkAllAsRead={() => console.log('Mark all as read')}
        onDeleteNotification={(id) => console.log('Delete notification:', id)}
        onUpdateSettings={() => console.log('Update settings')}
      />
    </div>
  );
}
