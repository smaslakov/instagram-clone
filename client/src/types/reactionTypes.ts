export type EntityType = 'post' | 'comment';

export type ReactionType = 'like';

export interface ReactionPayload {
  reactionType: ReactionType;
} 