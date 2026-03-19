import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

function App() {
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTestBackend = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('http://localhost:3000/');
      if (!res.ok) throw new Error('Network response was not ok');
      const data = await res.json();
      setResponse(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch from backend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-border shadow-lg">
        <CardHeader>
          <CardTitle>Frontend Demo</CardTitle>
          <CardDescription>Test communication with the NestJS backend.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label>Backend API Endpoint</Label>
            <Input value="http://localhost:3000/" readOnly className="bg-muted text-muted-foreground" />
          </div>
          <Button onClick={handleTestBackend} disabled={loading} className="w-full">
            {loading ? 'Sending Request...' : 'Trigger API Request'}
          </Button>

          {error && (
            <div className="p-3 bg-destructive/10 text-destructive border border-destructive/20 rounded-md text-sm">
              {error}
            </div>
          )}

          {response && (
            <div className="space-y-2">
              <Label>Response Payload</Label>
              <pre className="p-3 bg-muted border border-border rounded-md text-xs overflow-auto text-primary">
                {JSON.stringify(response, null, 2)}
              </pre>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default App;
