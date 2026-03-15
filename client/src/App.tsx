import React, { useState, useRef } from 'react';
import { Mic, MicOff, Upload, History, Globe, MessageSquare, TrendingUp } from 'lucide-react';
import axios from 'axios';
import RecordingControls from './components/RecordingControls';
import MetricCards from './components/MetricCards';
import HistoryTable from './components/HistoryTable';

interface AnalysisResult {
  transcription: string;
  language: string;
  sentiment_score: number;
  log_id: string;
}

interface HistoryItem {
  _id: string;
  transcription: string;
  language: string;
  sentiment_score: number;
  timestamp: string;
}

function App() {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('/api/history');
      setHistory(response.data.logs);
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  };

  React.useEffect(() => {
    fetchHistory();
  }, []);

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result);
    setIsProcessing(false);
    setError(null);
    fetchHistory(); // Refresh history after successful analysis
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Multilingual Sentiment Analysis
          </h1>
          <p className="text-white/80">
            Record audio or upload a file to analyze sentiment in multiple languages
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recording Section */}
          <div className="metric-card rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <Mic className="w-6 h-6 text-purple-600" />
              Audio Recording
            </h2>
            
            <RecordingControls
              isRecording={isRecording}
              isProcessing={isProcessing}
              onRecordingStart={() => setIsRecording(true)}
              onRecordingStop={() => setIsRecording(false)}
              onProcessingStart={() => setIsProcessing(true)}
              onAnalysisComplete={handleAnalysisComplete}
              onError={handleError}
            />

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="metric-card rounded-2xl p-6">
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-purple-600" />
              Analysis Results
            </h2>
            
            {analysisResult ? (
              <MetricCards result={analysisResult} />
            ) : (
              <div className="text-center py-8 text-gray-400">
                <MessageSquare className="w-12 h-12 mx-auto mb-2" />
                <p>Record audio to see analysis results</p>
              </div>
            )}
          </div>
        </div>

        {/* History Section */}
        <div className="history-table rounded-2xl p-6">
          <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <History className="w-6 h-6 text-purple-600" />
            Analysis History
          </h2>
          
          <HistoryTable history={history} />
        </div>
      </div>
    </div>
  );
}

export default App;
