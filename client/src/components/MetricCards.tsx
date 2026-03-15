import React from 'react';
import { MessageSquare, Globe, TrendingUp, Smile, Frown, Meh } from 'lucide-react';

interface AnalysisResult {
  transcription: string;
  language: string;
  sentiment_score: number;
  log_id: string;
}

interface MetricCardsProps {
  result: AnalysisResult;
}

const MetricCards: React.FC<MetricCardsProps> = ({ result }) => {
  const getSentimentColor = (score: number) => {
    if (score >= 0.3) return 'text-green-600';
    if (score <= -0.3) return 'text-red-600';
    return 'text-yellow-600';
  };

  const getSentimentIcon = (score: number) => {
    if (score >= 0.3) return <Smile className="w-6 h-6" />;
    if (score <= -0.3) return <Frown className="w-6 h-6" />;
    return <Meh className="w-6 h-6" />;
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

  return (
    <div className="space-y-4">
      {/* Transcription Card */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <MessageSquare className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-800">Transcription</h3>
        </div>
        <p className="text-gray-700 text-sm leading-relaxed">
          {result.transcription}
        </p>
      </div>

      {/* Language Card */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Globe className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-800">Language</h3>
        </div>
        <p className="text-gray-700 text-lg font-medium">
          {formatLanguage(result.language)}
        </p>
        <p className="text-gray-500 text-sm">
          Detected: {result.language.toUpperCase()}
        </p>
      </div>

      {/* Sentiment Score Card */}
      <div className="bg-gray-50 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-800">Sentiment Analysis</h3>
        </div>
        
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 ${getSentimentColor(result.sentiment_score)}`}>
            {getSentimentIcon(result.sentiment_score)}
            <span className="text-2xl font-bold">
              {result.sentiment_score.toFixed(2)}
            </span>
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-gray-700 mb-1">
              {getSentimentLabel(result.sentiment_score)}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  result.sentiment_score >= 0.3
                    ? 'bg-green-500'
                    : result.sentiment_score <= -0.3
                    ? 'bg-red-500'
                    : 'bg-yellow-500'
                }`}
                style={{
                  width: `${Math.abs(result.sentiment_score) * 100}%`,
                  marginLeft: result.sentiment_score < 0 ? 'auto' : '0',
                  marginRight: result.sentiment_score > 0 ? 'auto' : '0',
                }}
              />
            </div>
          </div>
        </div>

        <div className="mt-3 text-xs text-gray-500">
          Scale: -1.0 (Very Negative) to +1.0 (Very Positive)
        </div>
      </div>
    </div>
  );
};

export default MetricCards;
