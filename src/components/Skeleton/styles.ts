import styled, { keyframes } from 'styled-components'

const shimmer = keyframes`
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
`

export const SkeletonPulse = styled.div<{
  $width?: string
  $height?: string
  $radius?: string
}>`
  width: ${({ $width }) => $width || '100%'};
  height: ${({ $height }) => $height || '16px'};
  border-radius: ${({ $radius }) => $radius || '8px'};
  background: linear-gradient(90deg, #efe9e2 25%, #f7f4ef 50%, #efe9e2 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.4s ease-in-out infinite;
`
