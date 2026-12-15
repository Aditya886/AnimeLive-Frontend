import React from 'react';
import CommunityReviews from '../Comments/CommunityReviews';
import CommentSkeleton from '../Comments/CommentSkeleton';

export type CommentsProps = {
  loading?: boolean;
  mediaId?: string | number | null;
  episodeNumber?: number;
  mediaFormat?: string;
  mediaStatus?: string;
  episodeCount?: number;
  mediaType?: string;
  forceInline?: boolean;
};

export const Comments: React.FC<CommentsProps> = ({
  loading = false,
  mediaId,
}) => {
  const numericId = Number(mediaId);
  const validId =
    mediaId != null && Number.isFinite(numericId) && numericId > 0
      ? String(numericId)
      : null;

  if (!loading && !validId) return null;

  return loading || !validId ? (
    <CommentSkeleton count={2} />
  ) : (
    <CommunityReviews animeId={validId} />
  );
};

export default Comments;
