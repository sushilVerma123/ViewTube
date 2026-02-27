import { Home, Flame, Video, Clock, ThumbsUp, Folder, TrendingUp, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Sidebar({ isOpen }: { isOpen: boolean }) {
  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Flame, label: 'Shorts', path: '/shorts' },
    { icon: Video, label: 'Subscriptions', path: '/subscriptions' },
  ];

  const libraryItems = [
    { icon: Clock, label: 'History', path: '/history' },
    { icon: ThumbsUp, label: 'Liked Videos', path: '/liked' },
    { icon: Folder, label: 'Playlists', path: '/playlists' },
  ];

  const exploreItems = [
    { icon: TrendingUp, label: 'Trending', path: '/trending' },
    { icon: Sparkles, label: 'AI Editor', path: '/ai-editor' },
  ];

  return (
    <aside 
      className={`fixed left-0 top-16 bottom-0 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 z-40 ${
        isOpen ? 'w-64' : 'w-0 md:w-20'
      } overflow-hidden`}
    >
      <div className="py-3">
        {/* Main Menu */}
        <div className="space-y-1 px-3 mb-4">
          {menuItems.map((item) => (
            <Link 
              key={item.path}
              to={item.path}
              className="flex items-center gap-4 px-3 py-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <item.icon className="w-6 h-6 flex-shrink-0" />
              <span className={`${!isOpen && 'md:hidden'} text-sm font-medium`}>{item.label}</span>
            </Link>
          ))}
        </div>

        <hr className="border-gray-200 dark:border-gray-800 my-3" />

        {/* Library */}
        <div className="space-y-1 px-3 mb-4">
          <h3 className={`px-3 text-sm font-semibold text-gray-500 mb-2 ${!isOpen && 'md:hidden'}`}>Library</h3>
          {libraryItems.map((item) => (
            <Link 
              key={item.path}
              to={item.path}
              className="flex items-center gap-4 px-3 py-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <item.icon className="w-6 h-6 flex-shrink-0" />
              <span className={`${!isOpen && 'md:hidden'} text-sm font-medium`}>{item.label}</span>
            </Link>
          ))}
        </div>

        <hr className="border-gray-200 dark:border-gray-800 my-3" />

        {/* Explore */}
        <div className="space-y-1 px-3">
          <h3 className={`px-3 text-sm font-semibold text-gray-500 mb-2 ${!isOpen && 'md:hidden'}`}>Explore</h3>
          {exploreItems.map((item) => (
            <Link 
              key={item.path}
              to={item.path}
              className="flex items-center gap-4 px-3 py-2.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <item.icon className="w-6 h-6 flex-shrink-0" />
              <span className={`${!isOpen && 'md:hidden'} text-sm font-medium`}>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
