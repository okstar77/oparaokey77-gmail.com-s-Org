
import React from 'react';
import { Twitter, Facebook, Youtube, Instagram } from 'lucide-react';

export const MEETINGS = [
  { location: 'Surrey', day: 'Thursdays', time: '6:00 PM' },
  { location: 'Burnaby', day: 'Saturdays', time: '11:00 AM' },
  { location: 'Vancouver', day: 'Sundays', time: '1:00 PM' },
  { location: 'Coquitlam', day: 'Mondays', time: '6:00 PM' },
  { location: 'Langley', day: 'Saturdays', time: '1:00 PM' },
  { location: 'Richmond', day: 'Mondays', time: '9:00 PM' },
];

export const SOCIAL_LINKS = [
  { name: 'Twitter', icon: <Twitter className="w-5 h-5" />, href: '#' },
  { name: 'Facebook', icon: <Facebook className="w-5 h-5" />, href: '#' },
  { name: 'YouTube', icon: <Youtube className="w-5 h-5" />, href: '#' },
  { name: 'Instagram', icon: <Instagram className="w-5 h-5" />, href: '#' },
  { 
    name: 'TikTok', 
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.37a6.9 6.9 0 0 1-1.32-1.07v6.11c0 2.32-.39 4.67-1.8 6.51-1.4 1.83-3.69 2.8-5.91 2.78-2.22.01-4.51-.97-5.91-2.8-1.41-1.83-1.8-4.19-1.8-6.51.01-2.22.97-4.51 2.8-5.91 1.83-1.4 4.19-1.8 6.51-1.8.18 0 .36.01.53.02v4.03c-.18-.01-.35-.02-.53-.02-1.31 0-2.61.01-3.91.01-.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79l.01-13.34z"/>
      </svg>
    ), 
    href: '#' 
  },
];
