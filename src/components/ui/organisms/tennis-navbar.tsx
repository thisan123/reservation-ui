import React from 'react';
import { Button } from '../atoms/button';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from './navigation-menu';
import { Calendar, Search, User, Settings, HelpCircle, Trophy } from 'lucide-react';

export interface TennisNavbarProps {
  currentUser?: {
    name: string;
    email: string;
  };
  onNavigate: (path: string) => void;
  onBookNow: () => void;
  onLogin: () => void;
  onLogout: () => void;
  className?: string;
}

export const TennisNavbar: React.FC<TennisNavbarProps> = ({
  currentUser,
  onNavigate,
  onBookNow,
  onLogin,
  onLogout,
  className
}) => {
  return (
    <header className={`border-b bg-background ${className}`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Trophy className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">CourtMaster</h1>
              <p className="text-xs text-muted-foreground">Tennis Court Booking</p>
            </div>
          </div>

          {/* Navigation */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger>Courts</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-48 p-2">
                    <NavigationMenuLink 
                      className="block px-3 py-2 rounded hover:bg-accent cursor-pointer"
                      onClick={() => onNavigate('/courts')}
                    >
                      <div className="flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        <span>Browse Courts</span>
                      </div>
                    </NavigationMenuLink>
                    <NavigationMenuLink 
                      className="block px-3 py-2 rounded hover:bg-accent cursor-pointer"
                      onClick={() => onNavigate('/courts/map')}
                    >
                      <div className="flex items-center gap-2">
                        <span>Court Map</span>
                      </div>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuLink 
                  className="px-4 py-2 rounded hover:bg-accent cursor-pointer"
                  onClick={() => onNavigate('/bookings')}
                >
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>My Bookings</span>
                  </div>
                </NavigationMenuLink>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger>More</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-48 p-2">
                    <NavigationMenuLink 
                      className="block px-3 py-2 rounded hover:bg-accent cursor-pointer"
                      onClick={() => onNavigate('/tournaments')}
                    >
                      <div className="flex items-center gap-2">
                        <Trophy className="w-4 h-4" />
                        <span>Tournaments</span>
                      </div>
                    </NavigationMenuLink>
                    <NavigationMenuLink 
                      className="block px-3 py-2 rounded hover:bg-accent cursor-pointer"
                      onClick={() => onNavigate('/help')}
                    >
                      <div className="flex items-center gap-2">
                        <HelpCircle className="w-4 h-4" />
                        <span>Help & Support</span>
                      </div>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button onClick={onBookNow} className="hidden sm:flex">
              Book Now
            </Button>
            
            {currentUser ? (
              <NavigationMenu>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span className="hidden sm:inline">{currentUser.name}</span>
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="w-48 p-2">
                        <div className="px-3 py-2 border-b mb-2">
                          <div className="font-medium">{currentUser.name}</div>
                          <div className="text-sm text-muted-foreground">{currentUser.email}</div>
                        </div>
                        <NavigationMenuLink 
                          className="block px-3 py-2 rounded hover:bg-accent cursor-pointer"
                          onClick={() => onNavigate('/profile')}
                        >
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4" />
                            <span>Profile</span>
                          </div>
                        </NavigationMenuLink>
                        <NavigationMenuLink 
                          className="block px-3 py-2 rounded hover:bg-accent cursor-pointer"
                          onClick={() => onNavigate('/settings')}
                        >
                          <div className="flex items-center gap-2">
                            <Settings className="w-4 h-4" />
                            <span>Settings</span>
                          </div>
                        </NavigationMenuLink>
                        <NavigationMenuLink 
                          className="block px-3 py-2 rounded hover:bg-accent cursor-pointer text-destructive"
                          onClick={onLogout}
                        >
                          <span>Sign Out</span>
                        </NavigationMenuLink>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            ) : (
              <Button variant="outline" onClick={onLogin}>
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
