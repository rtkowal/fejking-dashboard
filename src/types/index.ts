export interface Verdict {
  claim: string;
  verdict: VerdictType;
  evidence_summary: string;
}

export interface TopFakePost {
  text: string;
  url: string;
  views: number;
  verdicts: Verdict[];
}

export interface SubScores {
  falsehood: number;
  technique: number;
  reach: number;
  repeat: number;
  community_notes: number;
}

export type VerdictType =
  | 'TRUE'
  | 'MOSTLY_TRUE'
  | 'UNVERIFIABLE'
  | 'MISLEADING'
  | 'MOSTLY_FALSE'
  | 'FALSE';

export type VerdictsSummary = Partial<Record<VerdictType, number>>;

export interface ProfileData {
  handle: string;
  rank: number;
  score: number;
  sub_scores: SubScores;
  total_posts: number;
  flagged_posts: number;
  total_views: number;
  total_rts: number;
  community_notes_count: number;
  top_fake: TopFakePost;
  techniques: string[];
  verdicts_summary: VerdictsSummary;
}

export type Category = 'journalist' | 'influencer' | 'media' | 'politician';

export interface EnrichedProfile extends ProfileData {
  category: Category;
  avatarUrl: string;
}

export interface WeekSnapshot {
  date: string;
  profiles: EnrichedProfile[];
}

export type TabId = 'dashboard' | 'timeseries' | 'profiles' | 'review' | 'names';

/** A screenshot of the post with the fake, or of a verifier's correction. */
export interface ReviewShot {
  image: string;
  width: number;
  height: number;
  account: string;
  original: boolean;
  date: string;
  url: string;
}

export interface ReviewFake {
  title: string;
  when: string;
  story: string;
  truth: string;
  shot: ReviewShot;
  sources: { name: string; url: string }[];
}

export interface ReviewShare {
  label: string;
  share: number;
}

/** The yearly review of fakes, written by review_2026.py in the pipeline repo. */
export interface Review {
  draft: boolean;
  title: string;
  intro: string;
  rule: string;
  fakes: ReviewFake[];
  numbers: { posts: number; accounts: number; ukraine: number };
  topics: ReviewShare[];
  methods: ReviewShare[];
  how: string[];
  names_title: string;
  names_intro: string;
  names_limits: string;
  names_note: string;
  names: { place: number; name: string; handle: string | null; claims: { by: string; url: string; text: string }[] }[];
}
