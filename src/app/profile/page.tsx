'use client';

import { useAuth } from '@/contexts/AuthContext';
import { ProfilePage } from '@/components/ui/templates/profile-page';
import { Button } from '@/components/ui/atoms/button';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function ProfilePageRoute() {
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
      <ProfilePage 
        user={user}
        onUpdateProfile={async (data) => {
          console.log('Update profile:', data);
        }}
        onUpdatePreferences={async (preferences) => {
          console.log('Update preferences:', preferences);
        }}
        onChangePassword={() => {
          console.log('Change password');
        }}
        onUploadAvatar={async (file) => {
          console.log('Upload avatar:', file.name);
          return 'https://example.com/avatar.jpg';
        }}
      />
    </div>
  );
}
