import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Search, MapPin } from 'lucide-react';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
      <div className="text-center p-8 animate-fade-in">
        <div className="mb-8">
          <MapPin className="h-24 w-24 text-neutral-400 mx-auto mb-4" />
          <h1 className="text-6xl font-bold text-neutral-900 mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-neutral-700 mb-2">Page Not Found</h2>
          <p className="text-neutral-600 max-w-md mx-auto">
            Looks like you've taken a wrong turn. The page you're looking for doesn't exist.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => navigate('/')}
            className="flex items-center justify-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            <Home className="h-5 w-5" />
            <span>Go Home</span>
          </button>
          
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center space-x-2 bg-neutral-100 text-neutral-700 px-6 py-3 rounded-lg hover:bg-neutral-200 transition-colors duration-200"
          >
            <Search className="h-5 w-5" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  );
}