'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { analyzeSoil, type AnalyzeSoilOutput } from '@/ai/flows/analyze-soil';
import { Loader2, Camera, FlaskConical, Lightbulb, Layers } from 'lucide-react';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';

export function SoilAnalyzer() {
  const { toast } = useToast();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeSoilOutput | null>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast({
          variant: 'destructive',
          title: 'Camera Not Supported',
          description: 'Your browser does not support camera access.',
        });
        setHasCameraPermission(false);
        return;
      }

      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasCameraPermission(true);
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
      }
    };

    getCameraPermission();

    return () => {
      // Cleanup: stop the camera stream when the component unmounts
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnalyzeSoil = async () => {
    if (!videoRef.current || !canvasRef.current) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Component not initialized correctly.',
      });
      return;
    }

    setIsAnalyzing(true);
    setAnalysisResult(null);

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) return;

    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Draw current video frame to canvas
    context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);

    // Get image data from canvas
    const photoDataUri = canvas.toDataURL('image/jpeg');

    try {
      const result = await analyzeSoil({ photoDataUri });
      setAnalysisResult(result);
    } catch (error) {
      console.error('Analysis failed:', error);
      toast({
        variant: 'destructive',
        title: 'Analysis Failed',
        description: 'The AI analysis could not be completed. Please try again.',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Soil Camera</CardTitle>
          <CardDescription>Point your camera at a soil sample and click analyze.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative aspect-video w-full overflow-hidden rounded-md border bg-muted">
            <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline />
            <canvas ref={canvasRef} className="hidden" />
             {hasCameraPermission === false && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 p-4 text-center text-white">
                  <Camera className="mb-2 h-12 w-12" />
                  <p className="font-semibold">Camera access is required.</p>
                  <p className="text-sm">Please allow camera permissions to use this feature.</p>
                </div>
              )}
          </div>
           <Button onClick={handleAnalyzeSoil} disabled={!hasCameraPermission || isAnalyzing} className="mt-4 w-full">
            {isAnalyzing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <FlaskConical className="mr-2 h-4 w-4" />
                Analyze Soil
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Analysis Results</CardTitle>
          <CardDescription>AI-powered insights about your soil sample.</CardDescription>
        </CardHeader>
        <CardContent>
          {isAnalyzing && (
             <div className="flex h-64 flex-col items-center justify-center text-muted-foreground">
                <Loader2 className="mb-4 h-10 w-10 animate-spin" />
                <p className="font-semibold">Analyzing soil sample...</p>
                <p className="text-sm">This may take a moment.</p>
            </div>
          )}
          {analysisResult && (
            <div className="space-y-6">
                <div>
                  <h3 className="flex items-center gap-2 font-semibold text-lg"><Layers className="h-5 w-5 text-primary"/>Soil Type</h3>
                  <Badge variant="secondary" className="mt-2 text-base">{analysisResult.soilType}</Badge>
                </div>
                <Separator/>
                <div>
                    <h3 className="font-semibold text-lg">Suitability Analysis</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{analysisResult.suitability}</p>
                </div>
                <Separator/>
                <div>
                  <h3 className="flex items-center gap-2 font-semibold text-lg"><Lightbulb className="h-5 w-5 text-accent"/>Recommendations</h3>
                  <ul className="mt-2 list-disc list-inside space-y-2 text-sm text-muted-foreground">
                    {analysisResult.recommendations.map((rec, i) => <li key={i}>{rec}</li>)}
                  </ul>
                </div>
            </div>
          )}
          {!isAnalyzing && !analysisResult && (
            <div className="flex h-64 flex-col items-center justify-center p-4 text-center text-muted-foreground">
                <FlaskConical className="mb-4 h-12 w-12" />
                <p className="font-semibold">Your analysis results will appear here.</p>
                <p className="text-sm">Capture a clear, well-lit image of the soil for the best results.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
