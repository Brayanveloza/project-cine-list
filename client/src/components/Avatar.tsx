import type { SyntheticEvent } from 'react';
import defaultAvatar from '../images/fotoCara.jpeg';

interface AvatarProps {
  alt: string;
  src?: string;
  className?: string;
}

function Avatar({ alt, src, className }: AvatarProps) {
  const handleError = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.src = defaultAvatar;
  };

  return <img className={className} src={src || defaultAvatar} alt={alt} onError={handleError} />;
}

export default Avatar;