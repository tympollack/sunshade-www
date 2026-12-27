import { z } from 'zod';

const nonNegativeNumber = z.number().finite().nonnegative().catch(0);

export const HorizonSchema = z.object({
  id: z.string().default('unknown'),
  label: z.string().default('Horizon'),
  completionPercent: z.number().min(0).max(100).catch(0),
  completedItems: nonNegativeNumber,
  totalItems: nonNegativeNumber
});

export const PulseSchema = z.object({
  generatedAt: z.string().optional(),
  metrics: z.object({
    deliverablesShipped: nonNegativeNumber,
    engineeringHoursReclaimed: nonNegativeNumber,
    civicHazardsRemediated: nonNegativeNumber,
    activeContributors: nonNegativeNumber,
    activeGames: nonNegativeNumber,
    platformCostUsd: nonNegativeNumber
  }),
  horizons: z.array(HorizonSchema).default([])
});

export const ServiceStatusSchema = z.object({
  id: z.string(),
  name: z.string(),
  domain: z.string().url(),
  category: z.enum(['Core Platform', 'Civic & Social', 'Arcade PWAs']),
  status: z.enum(['operational', 'degraded']),
  latencyMs: nonNegativeNumber,
  checkedAt: z.string()
});

export const StatusMatrixSchema = z.object({
  overallStatus: z.enum(['operational', 'degraded']),
  services: z.array(ServiceStatusSchema).default([]),
  generatedAt: z.string().optional()
});

export const LeaderboardEntrySchema = z.object({
  rank: z.number().int().positive(),
  username: z.string(),
  displayName: z.string(),
  avatarUrl: z.string().url().nullable().optional(),
  publicBio: z.string().nullable().optional(),
  publicLinks: z.record(z.string(), z.string()).default({}),
  featuredAchievementIds: z.array(z.string()).default([]),
  totalPatronageCredits: nonNegativeNumber,
  hoursSponsored: nonNegativeNumber,
  ladderTier: z.string().default('leaf_contributor'),
  unlockedAchievementsCount: nonNegativeNumber,
  achievementPoints: nonNegativeNumber,
  verifiedCivicNodesCount: nonNegativeNumber,
  arcadeChaptersCompleted: nonNegativeNumber,
  arcadeCartridgesPlayed: nonNegativeNumber,
  arcadeBestScore: nonNegativeNumber
});

export const LeaderboardSchema = z.object({
  category: z.enum(['all', 'builders', 'civic', 'arcade']),
  entries: z.array(LeaderboardEntrySchema).default([]),
  generatedAt: z.string().optional()
});

export const PublicAchievementSchema = z.object({
  key: z.string(),
  name: z.string(),
  description: z.string().default(''),
  appId: z.string().default('hub'),
  points: nonNegativeNumber,
  icon: z.string().nullable().optional(),
  unlockedAt: z.string(),
  featured: z.boolean().default(false)
});

export const PublicProfileSchema = z.object({
  username: z.string(),
  displayName: z.string(),
  avatarUrl: z.string().url().nullable().optional(),
  publicBio: z.string().nullable().optional(),
  publicLinks: z.record(z.string(), z.string()).default({}),
  featuredAchievementIds: z.array(z.string()).default([]),
  ladderTier: z.string().default('leaf_contributor'),
  hoursSponsored: nonNegativeNumber,
  totalPatronageCredits: nonNegativeNumber,
  unlockedAchievementsCount: nonNegativeNumber,
  achievementPoints: nonNegativeNumber,
  verifiedCivicNodesCount: nonNegativeNumber,
  arcadeChaptersCompleted: nonNegativeNumber,
  arcadeCartridgesPlayed: nonNegativeNumber,
  arcadeBestScore: nonNegativeNumber,
  achievements: z.array(PublicAchievementSchema).default([])
});

export type Pulse = z.infer<typeof PulseSchema>;
export type StatusMatrix = z.infer<typeof StatusMatrixSchema>;
export type ServiceStatus = z.infer<typeof ServiceStatusSchema>;
export type Leaderboard = z.infer<typeof LeaderboardSchema>;
export type LeaderboardEntry = z.infer<typeof LeaderboardEntrySchema>;
export type PublicProfile = z.infer<typeof PublicProfileSchema>;
export type PublicAchievement = z.infer<typeof PublicAchievementSchema>;
