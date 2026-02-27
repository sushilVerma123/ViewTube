import { Eye, Clock, Play, ThumbsUp, Share2, Bookmark, MoreVertical } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface Video {
  id: number;
  thumbnail: string;
  title: string;
  channel: string;
  channelAvatar: string;
  views: string;
  uploadTime: string;
  duration: string;
}

export function VideoGrid() {
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);

  const videos: Video[] = [
    {
      id: 1,
      thumbnail: 'https://images.unsplash.com/photo-1658124974726-d96bc44783cf?w=800',
      title: 'Building Modern Web Applications with React and TypeScript',
      channel: 'TechGuru',
      channelAvatar: 'https://images.unsplash.com/photo-1658124974726-d96bc44783cf?w=100',
      views: '1.2M',
      uploadTime: '2 days ago',
      duration: '15:42',
    },
    {
      id: 2,
      thumbnail: 'https://images.unsplash.com/photo-1635661988046-306631057df3?w=800',
      title: '10 Easy & Delicious Recipes for Busy Weeknights',
      channel: 'FoodieLife',
      channelAvatar: 'https://images.unsplash.com/photo-1635661988046-306631057df3?w=100',
      views: '856K',
      uploadTime: '1 week ago',
      duration: '12:18',
    },
    {
      id: 3,
      thumbnail: 'https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?w=800',
      title: 'Full Body Workout - No Equipment Needed at Home',
      channel: 'FitnessPro',
      channelAvatar: 'https://images.unsplash.com/photo-1584827386916-b5351d3ba34b?w=100',
      views: '2.3M',
      uploadTime: '3 days ago',
      duration: '22:35',
    },
    {
      id: 4,
      thumbnail: 'https://images.unsplash.com/photo-1667871322521-2943eb5cb5ac?w=800',
      title: 'Epic Mountain Adventure - Hiking the Swiss Alps',
      channel: 'TravelVlog',
      channelAvatar: 'https://images.unsplash.com/photo-1667871322521-2943eb5cb5ac?w=100',
      views: '3.5M',
      uploadTime: '5 days ago',
      duration: '18:24',
    },
    {
      id: 5,
      thumbnail: 'https://images.unsplash.com/photo-1767969457898-51d5e9cf81d2?w=800',
      title: 'Live Concert Performance - Behind the Scenes',
      channel: 'MusicBeats',
      channelAvatar: 'https://images.unsplash.com/photo-1767969457898-51d5e9cf81d2?w=100',
      views: '5.2M',
      uploadTime: '1 day ago',
      duration: '45:12',
    },
    {
      id: 6,
      thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800',
      title: 'Pro Gaming Setup Tour 2026 - Ultimate Battle Station',
      channel: 'GameZone',
      channelAvatar: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=100',
      views: '1.8M',
      uploadTime: '4 days ago',
      duration: '14:56',
    },
    {
      id: 7,
      thumbnail: 'https://images.unsplash.com/photo-1712898281217-d9a6905516f4?w=800',
      title: 'Spring Fashion Trends 2026 - Style Guide',
      channel: 'FashionForward',
      channelAvatar: 'https://images.unsplash.com/photo-1712898281217-d9a6905516f4?w=100',
      views: '945K',
      uploadTime: '6 days ago',
      duration: '11:23',
    },
    {
      id: 8,
      thumbnail: 'https://images.unsplash.com/photo-1721468184185-214871ec4411?w=800',
      title: 'Learn JavaScript in 2026 - Complete Beginners Guide',
      channel: 'CodeAcademy',
      channelAvatar: 'https://images.unsplash.com/photo-1721468184185-214871ec4411?w=100',
      views: '678K',
      uploadTime: '2 weeks ago',
      duration: '32:45',
    },
    {
      id: 9,
      thumbnail: 'https://images.unsplash.com/photo-1759486999883-4797c4e28c90?w=800',
      title: 'Digital Art Tutorial - Creating Stunning Portraits',
      channel: 'ArtStudio',
      channelAvatar: 'https://images.unsplash.com/photo-1759486999883-4797c4e28c90?w=100',
      views: '432K',
      uploadTime: '1 week ago',
      duration: '25:18',
    },
    {
      id: 10,
      thumbnail: 'https://images.unsplash.com/photo-1604674725989-52c312835516?w=800',
      title: 'Stand Up Comedy Special - Hilarious Moments',
      channel: 'LaughFactory',
      channelAvatar: 'https://images.unsplash.com/photo-1604674725989-52c312835516?w=100',
      views: '1.1M',
      uploadTime: '3 days ago',
      duration: '38:52',
    },
    {
      id: 11,
      thumbnail: 'https://images.unsplash.com/photo-1762341118920-0b65e8d88aa2?w=800',
      title: 'Business Success Stories - Top Entrepreneurs Share Tips',
      channel: 'BizTalk',
      channelAvatar: 'https://images.unsplash.com/photo-1762341118920-0b65e8d88aa2?w=100',
      views: '789K',
      uploadTime: '5 days ago',
      duration: '28:14',
    },
    {
      id: 12,
      thumbnail: 'https://images.unsplash.com/photo-1490108474814-221f6198acc5?w=800',
      title: 'Best Soccer Goals of the Season - Compilation',
      channel: 'SportsZone',
      channelAvatar: 'https://images.unsplash.com/photo-1490108474814-221f6198acc5?w=100',
      views: '4.1M',
      uploadTime: '2 days ago',
      duration: '16:33',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
      {videos.map((video) => (
        <motion.div
          key={video.id}
          whileHover={{ scale: 1.02 }}
          onMouseEnter={() => setHoveredVideo(video.id)}
          onMouseLeave={() => setHoveredVideo(null)}
          className="cursor-pointer"
        >
          <Link to={`/watch/${video.id}`}>
            <div className="relative rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-video group">
              <img 
                src={video.thumbnail} 
                alt={video.title}
                className="w-full h-full object-cover"
              />
              
              {/* Duration Badge */}
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                {video.duration}
              </div>

              {/* Hover Overlay */}
              {hoveredVideo === video.id && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-black/60 flex items-center justify-center"
                >
                  <Play className="w-16 h-16 text-white" fill="white" />
                </motion.div>
              )}

              {/* Hover Actions */}
              {hoveredVideo === video.id && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-2 right-2 flex gap-2"
                >
                  <button 
                    onClick={(e) => { e.preventDefault(); }}
                    className="p-2 bg-black/80 rounded-full hover:bg-black/90 transition-colors"
                  >
                    <ThumbsUp className="w-4 h-4 text-white" />
                  </button>
                  <button 
                    onClick={(e) => { e.preventDefault(); }}
                    className="p-2 bg-black/80 rounded-full hover:bg-black/90 transition-colors"
                  >
                    <Bookmark className="w-4 h-4 text-white" />
                  </button>
                  <button 
                    onClick={(e) => { e.preventDefault(); }}
                    className="p-2 bg-black/80 rounded-full hover:bg-black/90 transition-colors"
                  >
                    <Share2 className="w-4 h-4 text-white" />
                  </button>
                </motion.div>
              )}
            </div>
          </Link>

          {/* Video Info */}
          <div className="mt-3 flex gap-3">
            <img 
              src={video.channelAvatar}
              alt={video.channel}
              className="w-9 h-9 rounded-full flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold line-clamp-2 mb-1">
                {video.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {video.channel}
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5" />
                  <span>{video.views} views</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{video.uploadTime}</span>
                </div>
              </div>
            </div>
            <button 
              onClick={(e) => { e.preventDefault(); }}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
