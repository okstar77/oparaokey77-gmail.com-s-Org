
export interface VisitLog {
  timestamp: number;
  location: string;
  page: string;
}

export const trackVisit = async () => {
  try {
    // Try to get location from a free API
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    const location = `${data.city || 'Unknown City'}, ${data.country_name || 'Unknown Country'}`;
    
    const logs: VisitLog[] = JSON.parse(localStorage.getItem('cssg_visits') || '[]');
    logs.push({
      timestamp: Date.now(),
      location: location,
      page: window.location.hash || '/'
    });
    
    // Limit logs to last 100 for performance
    const limitedLogs = logs.slice(-100);
    localStorage.setItem('cssg_visits', JSON.stringify(limitedLogs));
  } catch (error) {
    console.error('Analytics error:', error);
    // Fallback if API fails or is blocked
    const logs: VisitLog[] = JSON.parse(localStorage.getItem('cssg_visits') || '[]');
    logs.push({
      timestamp: Date.now(),
      location: 'Anonymous Visitor',
      page: window.location.hash || '/'
    });
    localStorage.setItem('cssg_visits', JSON.stringify(logs.slice(-100)));
  }
};

export const getAnalyticsData = () => {
  const logs: VisitLog[] = JSON.parse(localStorage.getItem('cssg_visits') || '[]');
  
  const totalVisitors = logs.length;
  const uniqueLocations = Array.from(new Set(logs.map(l => l.location)));
  
  // Group by location for count
  const locationStats = logs.reduce((acc: Record<string, number>, log) => {
    acc[log.location] = (acc[log.location] || 0) + 1;
    return acc;
  }, {});

  return {
    totalVisitors,
    locationStats,
    recentLogs: logs.reverse(),
    uniqueLocationsCount: uniqueLocations.length
  };
};
