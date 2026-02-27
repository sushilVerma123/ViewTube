import { Sparkles, Scissors, Volume2, Subtitles, Wand2, Crop, Image, Play, Download } from 'lucide-react';
import { useState } from 'react';

export function AIEditorPage() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);

  const features = [
    {
      id: 'highlights',
      icon: Scissors,
      title: 'Auto-cut Highlights',
      description: 'Automatically detect and extract the best moments from your video',
      color: 'from-red-500 to-pink-500',
    },
    {
      id: 'noise',
      icon: Volume2,
      title: 'Noise Removal',
      description: 'Remove background noise and enhance audio quality',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'captions',
      icon: Subtitles,
      title: 'Auto Captions',
      description: 'Generate accurate subtitles and captions automatically',
      color: 'from-purple-500 to-indigo-500',
    },
    {
      id: 'summary',
      icon: Wand2,
      title: 'Video Summarization',
      description: 'Create short summaries of longer videos',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      id: 'crop',
      icon: Crop,
      title: 'Aspect Ratio Conversion',
      description: 'Convert landscape videos to vertical format for shorts',
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 'thumbnail',
      icon: Image,
      title: 'Thumbnail Generation',
      description: 'AI-powered thumbnail suggestions for better CTR',
      color: 'from-pink-500 to-rose-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-950 dark:to-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full mb-4">
            <Sparkles className="w-5 h-5" />
            <span className="font-semibold">AI-Powered</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Video Editor</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Transform your videos with cutting-edge AI technology. Edit faster, smarter, and create professional content in minutes.
          </p>
        </div>

        {/* Video Upload Area */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 mb-8 border-2 border-dashed border-gray-300 dark:border-gray-700">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 rounded-full mb-4">
              <Play className="w-10 h-10 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Upload Your Video</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">Drop your video here or click to browse</p>
            <button className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 font-medium">
              Select Video File
            </button>
          </div>
        </div>

        {/* AI Features Grid */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">AI Editing Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.id}
                onClick={() => setSelectedFeature(feature.id)}
                className={`bg-white dark:bg-gray-900 rounded-xl p-6 cursor-pointer transition-all hover:shadow-xl border-2 ${
                  selectedFeature === feature.id
                    ? 'border-purple-500 shadow-lg'
                    : 'border-gray-200 dark:border-gray-800'
                }`}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br ${feature.color} rounded-lg mb-4`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                
                {selectedFeature === feature.id && (
                  <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 font-medium">
                    Apply Feature
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Preview */}
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-bold mb-4">Video Timeline</h3>
          <div className="bg-gray-100 dark:bg-gray-800 rounded-lg p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-full h-2 bg-gray-300 dark:bg-gray-700 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-gradient-to-r from-purple-500 to-blue-500"></div>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
              <span>0:00</span>
              <span>0:45 / 2:15</span>
              <span>2:15</span>
            </div>
          </div>

          {/* AI Suggestions */}
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium">AI Suggestion</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Cut from 0:15 to 0:18 (silent pause detected)</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-purple-600 text-white rounded text-sm hover:bg-purple-700">
                  Apply
                </button>
                <button className="px-3 py-1 border border-gray-300 dark:border-gray-700 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-800">
                  Ignore
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium">AI Suggestion</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Add captions at 0:30 (speech detected)</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700">
                  Apply
                </button>
                <button className="px-3 py-1 border border-gray-300 dark:border-gray-700 rounded text-sm hover:bg-gray-100 dark:hover:bg-gray-800">
                  Ignore
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4">
          <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 font-medium flex items-center gap-2">
            <Wand2 className="w-5 h-5" />
            Edit with AI
          </button>
          <button className="px-8 py-3 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 font-medium flex items-center gap-2">
            <Download className="w-5 h-5" />
            Export Video
          </button>
        </div>
      </div>
    </div>
  );
}
