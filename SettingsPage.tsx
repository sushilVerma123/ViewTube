import { StatusSection } from '../components/StatusSection';
import { VideoGrid } from '../components/VideoGrid';

export function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <StatusSection />
      <VideoGrid />
    </div>
  );
}
