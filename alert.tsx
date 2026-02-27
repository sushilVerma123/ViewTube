import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Sidebar } from './components/Sidebar';
import { HomePage } from './pages/HomePage';
import { ShortsPage } from './pages/ShortsPage';
import { WatchPage } from './pages/WatchPage';
import { UploadPage } from './pages/UploadPage';
import { StudioPage } from './pages/StudioPage';
import { AIEditorPage } from './pages/AIEditorPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <Navigation onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        
        <div className="flex pt-16">
          <Sidebar isOpen={sidebarOpen} />
          
          <main className={`flex-1 transition-all duration-300 ${
            sidebarOpen ? 'md:ml-64' : 'md:ml-20'
          }`}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shorts" element={<ShortsPage />} />
              <Route path="/watch/:id" element={<WatchPage />} />
              <Route path="/upload" element={<UploadPage />} />
              <Route path="/studio" element={<StudioPage />} />
              <Route path="/ai-editor" element={<AIEditorPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/subscriptions" element={<HomePage />} />
              <Route path="/history" element={<HomePage />} />
              <Route path="/liked" element={<HomePage />} />
              <Route path="/playlists" element={<HomePage />} />
              <Route path="/trending" element={<HomePage />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
