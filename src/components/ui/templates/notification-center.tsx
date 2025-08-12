"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../molecules/card';
import { Button } from '../atoms/button';
import { Badge } from '../atoms/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../organisms/tabs';
import { Bell, Mail, MessageSquare, Calendar, CloudRain, Gift, Settings, Check, X, Clock } from 'lucide-react';
import { Notification } from '@/types/auth';
import { formatTime, formatDate } from '@/lib/date-utils';

export interface NotificationCenterProps {
  notifications: Notification[];
  onMarkAsRead: (notificationId: string) => void;
  onMarkAllAsRead: () => void;
  onDeleteNotification: (notificationId: string) => void;
  onUpdateSettings: () => void;
  className?: string;
}

const NotificationIcon: React.FC<{ type: Notification['type'] }> = ({ type }) => {
  switch (type) {
    case 'booking_confirmation':
    case 'booking_reminder':
      return <Calendar className="w-4 h-4" />;
    case 'weather_alert':
      return <CloudRain className="w-4 h-4" />;
    case 'court_availability':
      return <Bell className="w-4 h-4" />;
    case 'promotional':
      return <Gift className="w-4 h-4" />;
    case 'system':
    default:
      return <Bell className="w-4 h-4" />;
  }
};

const NotificationCard: React.FC<{
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}> = ({ notification, onMarkAsRead, onDelete }) => {
  const getTypeColor = (type: Notification['type']) => {
    switch (type) {
      case 'booking_confirmation':
        return 'bg-green-100 text-green-600';
      case 'booking_reminder':
        return 'bg-blue-100 text-blue-600';
      case 'weather_alert':
        return 'bg-yellow-100 text-yellow-600';
      case 'court_availability':
        return 'bg-purple-100 text-purple-600';
      case 'promotional':
        return 'bg-pink-100 text-pink-600';
      case 'system':
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const formatNotificationType = (type: Notification['type']) => {
    return type.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <Card className={`${!notification.isRead ? 'border-l-4 border-l-primary' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <div className={`p-2 rounded-full ${getTypeColor(notification.type)}`}>
              <NotificationIcon type={notification.type} />
            </div>
            
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="font-medium text-sm">{notification.title}</h3>
                {!notification.isRead && (
                  <Badge variant="secondary" className="text-xs">New</Badge>
                )}
              </div>
              
              <p className="text-sm text-muted-foreground">{notification.message}</p>
              
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{formatDate(notification.createdAt)}</span>
                <span>{formatTime(notification.createdAt)}</span>
                <Badge variant="outline" className="text-xs">
                  {formatNotificationType(notification.type)}
                </Badge>
              </div>

              {/* Delivery Status */}
              {Object.keys(notification.deliveryStatus).length > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  {notification.deliveryStatus.email && (
                    <Badge 
                      variant={notification.deliveryStatus.email === 'delivered' ? 'default' : 'secondary'}
                      className="text-xs flex items-center gap-1"
                    >
                      <Mail className="w-3 h-3" />
                      Email {notification.deliveryStatus.email}
                    </Badge>
                  )}
                  {notification.deliveryStatus.sms && (
                    <Badge 
                      variant={notification.deliveryStatus.sms === 'delivered' ? 'default' : 'secondary'}
                      className="text-xs flex items-center gap-1"
                    >
                      <MessageSquare className="w-3 h-3" />
                      SMS {notification.deliveryStatus.sms}
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1">
            {!notification.isRead && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onMarkAsRead(notification.id)}
                className="h-8 w-8 p-0"
              >
                <Check className="w-4 h-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDelete(notification.id)}
              className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
  onDeleteNotification,
  onUpdateSettings,
  className
}) => {
  const [activeTab, setActiveTab] = useState('all');

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const filterNotifications = (type: string) => {
    if (type === 'all') return notifications;
    if (type === 'unread') return notifications.filter(n => !n.isRead);
    return notifications.filter(n => n.type === type);
  };

  const filteredNotifications = filterNotifications(activeTab);

  const notificationTypes = [
    { key: 'booking_confirmation', label: 'Bookings', count: notifications.filter(n => n.type === 'booking_confirmation').length },
    { key: 'weather_alert', label: 'Weather', count: notifications.filter(n => n.type === 'weather_alert').length },
    { key: 'promotional', label: 'Promotions', count: notifications.filter(n => n.type === 'promotional').length },
  ];

  return (
    <div className={`max-w-4xl mx-auto space-y-6 ${className}`}>
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notifications
              </CardTitle>
              {unreadCount > 0 && (
                <Badge variant="destructive">{unreadCount} new</Badge>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <Button variant="outline" onClick={onMarkAllAsRead}>
                  Mark all as read
                </Button>
              )}
              <Button variant="outline" onClick={onUpdateSettings}>
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Notification Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
          {notificationTypes.map(type => (
            <TabsTrigger key={type.key} value={type.key}>
              {type.label} ({type.count})
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4 mt-6">
          {filteredNotifications.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Bell className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No notifications</h3>
                <p className="text-muted-foreground">
                  {activeTab === 'unread' 
                    ? "You're all caught up! No unread notifications."
                    : "You don't have any notifications yet."}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map(notification => (
                <NotificationCard
                  key={notification.id}
                  notification={notification}
                  onMarkAsRead={onMarkAsRead}
                  onDelete={onDeleteNotification}
                />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};
