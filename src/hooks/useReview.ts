import { useEffect, useState } from 'react';
import type { Review } from '../types';

const BASE_URL = import.meta.env.VITE_DATA_BASE_URL || import.meta.env.BASE_URL || './';

/** The yearly review is optional: without its file the site works as usual and the tab stays hidden. */
export function useReview(): Review | null {
  const [review, setReview] = useState<Review | null>(null);

  useEffect(() => {
    fetch(`${BASE_URL}data/review_2026.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then(setReview)
      .catch(() => setReview(null));
  }, []);

  return review;
}
