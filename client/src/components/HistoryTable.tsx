import React from 'react';
import { Globe, MessageSquare, TrendingUp, Smile, Frown, Meh, Clock } from 'lucide-react';

interface HistoryItem {
  _id: string;
  transcription: string;
  language: string;
  sentiment_score: number;
  timestamp: string;
}

interface HistoryTableProps {
  history: HistoryItem[];
}

const HistoryTable: React.FC<HistoryTableProps> = ({ history }) => {
  const getSentimentColor = (score: number) => {
    if (score >= 0.3) return 'text-green-600';
    if (score <= -0.3) return 'text-red-600';
    return 'text-yellow-600';
  };

  const getSentimentIcon = (score: number) => {
    if (score >= 0.3) return <Smile className="w-4 h-4" />;
    if (score <= -0.3) return <Frown className="w-4 h-4" />;
    return <Meh className="w-4 h-4" />;
  };

  const getSentimentLabel = (score: number) => {
    if (score >= 0.7) return 'Very Positive';
    if (score >= 0.3) return 'Positive';
    if (score <= -0.7) return 'Very Negative';
    if (score <= -0.3) return 'Negative';
    return 'Neutral';
  };

  const formatLanguage = (lang: string) => {
    const languageMap: { [key: string]: string } = {
      'en': 'English',
      'es': 'Spanish',
      'fr': 'French',
      'de': 'German',
      'it': 'Italian',
      'pt': 'Portuguese',
      'ru': 'Russian',
      'zh': 'Chinese',
      'ja': 'Japanese',
      'ko': 'Korean',
      'ar': 'Arabic',
      'hi': 'Hindi',
    };
    return languageMap[lang] || lang.toUpperCase();
  };

  const formatDate = (timestamp: string) => {
    try {
      const date = new Date(timestamp);
      return date.toLocaleString();
    } catch {
      return 'Invalid date';
    }
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (history.length === 0) {
    return (
      <div className="text-center py-8">
        <History className="w-12 h-12 text-gray-400 mx-auto mb-2" />
        <p className="text-gray-500">No analysis history available</p>
        <p className="text-gray-400 text-sm">Record and analyze audio to see history here</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Time
              </div>
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Transcription
              </div>
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Language
              </div>
            </th>
            <th className="text-left py-3 px-4 font-semibold text-gray-700">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Sentiment
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {history.map((item, index) => (
            <tr
              key={item._id}
              className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                index === 0 ? 'bg-purple-50' : ''
              }`}
            >
              <td className="py-3 px-4">
                <div className="text-sm text-gray-600">
                  {formatDate(item.timestamp)}
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="max-w-xs">
                  <p className="text-sm text-gray-700" title={item.transcription}>
                    {truncateText(item.transcription, 80)}
                  </p>
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="text-sm text-gray-700">
                  {formatLanguage(item.language)}
                </div>
                <div className="text-xs text-gray-500">
                  {item.language.toUpperCase()}
                </div>
              </td>
              <td className="py-3 px-4">
                <div className="flex items-center gap-2">
                  <div className={`flex items-center gap-1 ${getSentimentColor(item.sentiment_score)}`}>
                    {getSentimentIcon(item.sentiment_score)}
                    <span className="text-sm font-medium">
                      {item.sentiment_score.toFixed(2)}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">
                    {getSentimentLabel(item.sentiment_score)}
                  </div>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {history.length > 0 && (
        <div className="mt-4 text-sm text-gray-500 text-center">
          Showing {history.length} most recent analyses
        </div>
      )}
    </div>
  );
};

export default HistoryTable;
