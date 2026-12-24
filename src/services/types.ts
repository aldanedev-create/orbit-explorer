export interface NasaMediaItem {
  id: string
  title: string
  description: string
  thumbnailUrl: string | null
  creator: string | null
  dateCreated: string | null
  sourceUrl: string
  fetchedAt: string
}

export interface IssPosition {
  latitude: number
  longitude: number
  altitude: number
  velocity: number
  visibility: string
  /** Unix seconds — timestamp from the source, not fetch time */
  timestamp: number
  fetchedAt: string
  sourceUrl: string
}
