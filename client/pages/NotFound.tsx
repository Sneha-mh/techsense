import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-6xl font-bold text-primary">404</h1>
            <p className="text-2xl font-semibold text-foreground">
              Page Not Found
            </p>
          </div>

          <p className="text-lg text-muted-foreground max-w-md mx-auto">
            The page you're looking for doesn't exist. This might be a page we're
            still building. Let us know if you'd like to customize it!
          </p>

          <Link to="/">
            <Button className="bg-accent text-white hover:bg-accent/90">
              <Home className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
