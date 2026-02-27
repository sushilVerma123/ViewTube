import { Plus, Play } from 'lucide-react';
import { useState } from 'react';

interface Status {
  id: number;
  username: string;
  avatar: string;
  thumbnail: string;
  isViewed: boolean;
}

export function StatusSection() {
  const [hoveredStatus, setHoveredStatus] = useState<number | null>(null);

  const statuses: Status[] = [
    {
      id: 0,
      username: 'Your Status',
      avatar: '',
      thumbnail: '',
      isViewed: false,
    },
    {
      id: 1,
      username: 'TechGuru',
      avatar: 'https://images.unsplash.com/photo-1658124974726-d96bc44783cf?w=100',
      thumbnail: 'https://images.unsplash.com/photo-1658124974726-d96bc44783cf?w=300',
      isViewed: false,
    },
    {
      id: 2,
      username: 'FoodieLife',
      avatar: 'https://images.unsplash.com/photo-1635661988046-306631057df3?w=100',
      thumbnail: 'https://images.unsplash.com/photo-1635661988046-306631057df3?w=300',
      isViewed: true,
    },
    {
      id: 3,
      username: 'FitnessPro',
      avatar: 'https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?w=100',
      thumbnail: 'https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?w=300',
      isViewed: false,
    },
    {
      id: 4,
      username: 'TravelVlog',
      avatar: 'https://images.unsplash.com/photo-1667871322521-2943eb5cb5ac?w=100',
      thumbnail: 'https://images.unsplash.com/photo-1667871322521-2943eb5cb5ac?w=300',
      isViewed: false,
    },
    {
      id: 5,
      username: 'MusicBeats',
      avatar: 'https://images.unsplash.com/photo-1767969457898-51d5e9cf81d2?w=100',
      thumbnail: 'https://images.unsplash.com/photo-1767969457898-51d5e9cf81d2?w=300',
      isViewed: true,
    },
  ];

  return (
    <div className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
      <div className="px-4 py-4 overflow-x-auto">
        <div className="flex gap-4 min-w-max">
          {statuses.map((status) => (
            <div
              key={status.id}
              className="flex flex-col items-center gap-2 cursor-pointer"
              onMouseEnter={() => setHoveredStatus(status.id)}
              onMouseLeave={() => setHoveredStatus(null)}
            >
              <div className="relative">
                {status.id === 0 ? (
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center border-2 border-gray-300 dark:border-gray-600">
                    <Plus className="w-8 h-8 text-gray-600 dark:text-gray-300" />
                  </div>
                ) : (
                  <div className={`w-20 h-20 rounded-xl overflow-hidden border-3 ${
                    status.isViewed 
                      ? 'border-gray-300 dark:border-gray-700' 
                      : 'border-gradient border-red-500'
                  } relative`}>
                    <div className={`absolute inset-0 rounded-xl ${
                      status.isViewed 
                        ? 'ring-2 ring-gray-300 dark:ring-gray-700' 
                        : 'ring-3 ring-red-500'
                    }`}></div>
                    <img 
                      src={status.thumbnail} 
                      alt={status.username}
                      className="w-full h-full object-cover"
                    />
                    {hoveredStatus === status.id && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Play className="w-6 h-6 text-white" fill="white" />
                      </div>
                    )}
                  </div>
                )}
              </div>
              <span className="text-xs font-medium text-center max-w-[80px] truncate">
                {status.username}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
