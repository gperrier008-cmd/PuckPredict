
export interface NHLPrediction {
  homeTeam: string;
  awayTeam: string;
  homeProb: number;
  awayProb: number;
  projectedScore: {
    home: number;
    away: number;
  };
  keyInsights: string[];
  recommendation: {
    bet: string;
    confidence: 'Low' | 'Medium' | 'High';
    odds_range: string;
  };
  stats: {
    category: string;
    home: number;
    away: number;
  }[];
  sources: { title: string; uri: string }[];
}

export interface UpcomingMatchup {
  id: string;
  homeTeam: string;
  awayTeam: string;
  startTime: string;
  status: string;
}

export interface FavoriteMatchup {
  id: string;
  homeTeam: string;
  awayTeam: string;
  timestamp: number;
}

export interface UserSubscription {
  status: 'free' | 'pro';
  nextBilling?: string;
}

export interface QueryLog {
  id: string;
  timestamp: string;
  query: string;
  user: string;
  status: 'Success' | 'Error';
}

export interface NotificationPreferences {
  gameStarts: boolean;
  scoreUpdates: boolean;
  importantNews: boolean;
  lineMovements: boolean;
}
