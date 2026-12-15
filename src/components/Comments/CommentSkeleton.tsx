import React from 'react';
import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0%, 100% { opacity: 0.45; }
  50% { opacity: 0.85; }
`;

const SkeletonList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`;

const SkeletonRow = styled.div`
  display: flex;
  gap: 0.75rem;
  padding: 0.9rem;
  border-radius: 10px;
  background: rgba(13, 23, 38, 0.55);
  border: 1px solid var(--global-border-color, rgba(255, 255, 255, 0.08));
`;

const AvatarBone = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 999px;
  background: rgba(124, 179, 225, 0.16);
  flex-shrink: 0;
  animation: ${pulse} 1.4s ease-in-out infinite;
`;

const BodyBones = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const LineBone = styled.div<{ $w: string; $h?: string }>`
  width: ${({ $w }) => $w};
  height: ${({ $h }) => $h ?? '12px'};
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  animation: ${pulse} 1.4s ease-in-out infinite;
`;

export const CommentSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => (
  <SkeletonList aria-busy='true' aria-label='Loading comments'>
    {Array.from({ length: count }, (_, idx) => (
      <SkeletonRow key={idx}>
        <AvatarBone />
        <BodyBones>
          <LineBone $w='140px' $h='11px' />
          <LineBone $w='92%' />
          <LineBone $w='65%' />
        </BodyBones>
      </SkeletonRow>
    ))}
  </SkeletonList>
);

export default CommentSkeleton;
