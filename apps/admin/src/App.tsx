import { useAuth0 } from '@auth0/auth0-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function App() {
  const { isAuthenticated, loginWithRedirect, logout, user, isLoading } = useAuth0();

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-background text-foreground">
        Loading Auth0 Configuration...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8 font-sans text-foreground">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex justify-between items-center bg-card p-4 rounded-xl shadow-sm border border-border">
          <h1 className="text-3xl font-extrabold tracking-tight">Admin Portal</h1>
          {!isAuthenticated ? (
            <Button onClick={() => loginWithRedirect()}>Log in</Button>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground whitespace-nowrap font-medium">
                {user?.email || user?.name || "Admin User"}
              </span>
              <Button variant="outline" onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
                Log out
              </Button>
            </div>
          )}
        </div>

        {!isAuthenticated ? (
          <Card className="border-border shadow-md">
            <CardHeader>
              <CardTitle>Authentication Required</CardTitle>
              <CardDescription>You must log in to view the dashboard telemetry.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-6 bg-muted/50 rounded-lg text-center border border-dashed border-border text-muted-foreground">
                Please click the 'Log in' button above to access admin features.
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="shadow-md border-border transition-all hover:shadow-lg">
              <CardHeader>
                <CardTitle>Total API Requests</CardTitle>
                <CardDescription>Traffic in the last 24h</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-black text-primary">24,591</div>
                <p className="text-sm text-muted-foreground mt-2">+12% from yesterday</p>
              </CardContent>
            </Card>
            <Card className="shadow-md border-border transition-all hover:shadow-lg">
              <CardHeader>
                <CardTitle>Active Connections</CardTitle>
                <CardDescription>WebSockets & Active Sessions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-black text-primary">1,204</div>
                <p className="text-sm text-muted-foreground mt-2">Peak: 1,400 at 14:00</p>
              </CardContent>
            </Card>
            <Card className="shadow-md border-border transition-all hover:shadow-lg">
              <CardHeader>
                <CardTitle>Error Rate</CardTitle>
                <CardDescription>Average failure percentage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-black text-destructive">0.12%</div>
                <p className="text-sm text-muted-foreground mt-2">Below 1% threshold limit</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
