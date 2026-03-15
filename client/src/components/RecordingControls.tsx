import React, { useState, useRef } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';
import axios from 'axios';

interface RecordingControlsProps {
  isRecording: boolean;
  isProcessing: boolean;
  onRecordingStart: () => void;
  onRecordingStop: () => void;
  onProcessingStart: () => void;
  onAnalysisComplete: (result: any) => void;
  onError: (error: string) => void;
}

const RecordingControls: React.FC<RecordingControlsProps> = ({
  isRecording,
  isProcessing,
  onRecordingStart,
  onRecordingStop,
  onProcessingStart,
  onAnalysisComplete,
  onError,
}) => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await sendAudioForAnalysis(audioBlob);
        
        // Stop all tracks to release the microphone
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      onRecordingStart();
    } catch (error) {
      console.error('Error accessing microphone:', error);
      onError('Failed to access microphone. Please check permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      onRecordingStop();
      onProcessingStart();
    }
  };

  const sendAudioForAnalysis = async (audioBlob: Blob) => {
    try {
      const formData = new FormData();
      formData.append('audio_file', audioBlob, 'recording.webm');

      const response = await axios.post('/api/analyze-audio', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      onAnalysisComplete(response.data);
    } catch (error: any) {
      console.error('Analysis error:', error);
      const errorMessage = error.response?.data?.error || 'Failed to analyze audio. Please try again.';
      onError(errorMessage);
    }
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Recording Button */}
      <button
        onClick={isRecording ? stopRecording : startRecording}
        disabled={isProcessing}
        className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 ${
          isRecording
            ? 'bg-red-500 hover:bg-red-600 recording-pulse'
            : 'bg-purple-600 hover:bg-purple-700'
        } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {isProcessing ? (
          <Loader2 className="w-8 h-8 text-white animate-spin" />
        ) : isRecording ? (
          <MicOff className="w-8 h-8 text-white" />
        ) : (
          <Mic className="w-8 h-8 text-white" />
        )}
      </button>

      {/* Status Text */}
      <div className="text-center">
        {isProcessing ? (
          <p className="text-gray-600 font-medium">Processing audio...</p>
        ) : isRecording ? (
          <p className="text-red-600 font-medium">Recording... Click to stop</p>
        ) : (
          <p className="text-gray-600">Click to start recording</p>
        )}
      </div>

      {/* Instructions */}
      <div className="text-sm text-gray-500 text-center max-w-xs">
        <p>Allow microphone access when prompted.</p>
        <p>Speak clearly and click stop when finished.</p>
      </div>
    </div>
  );
};

export default RecordingControls;
