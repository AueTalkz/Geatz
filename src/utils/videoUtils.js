/**
 * Parse a Google Drive file ID, Google Drive URL, YouTube URL, or direct video URL
 * into an embeddable player configuration plus an optional thumbnail URL.
 */
export function resolveVideoSource(rawSource) {
  if (!rawSource || typeof rawSource !== 'string') {
    return { type: 'empty', embedUrl: '', openUrl: '', thumbnailUrl: '' };
  }

  const trimmed = rawSource.trim();
  if (!trimmed) {
    return { type: 'empty', embedUrl: '', openUrl: '', thumbnailUrl: '' };
  }

  // Direct video file (.mp4, .webm, .ogg, .mov)
  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(trimmed)) {
    return {
      type: 'direct',
      embedUrl: trimmed,
      openUrl: trimmed,
      thumbnailUrl: '',
    };
  }

  // YouTube Shorts
  const ytShorts = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/i);
  if (ytShorts?.[1]) {
    const id = ytShorts[1];
    return {
      type: 'youtube',
      id,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`,
      openUrl: `https://www.youtube.com/shorts/${id}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  }

  // Standard YouTube / youtu.be / embed
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:watch\?.*v=|embed\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]+)/i
  );
  if (ytMatch?.[1]) {
    const id = ytMatch[1];
    return {
      type: 'youtube',
      id,
      embedUrl: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`,
      openUrl: `https://www.youtube.com/watch?v=${id}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    };
  }

  // Full Google Drive URL
  const driveUrl = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/i)
    || trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/i);
  if (driveUrl?.[1]) {
    const id = driveUrl[1];
    return {
      type: 'drive',
      id,
      embedUrl: `https://drive.google.com/file/d/${id}/preview`,
      openUrl: `https://drive.google.com/file/d/${id}/view`,
      thumbnailUrl: `https://drive.google.com/thumbnail?id=${id}&sz=w800`,
    };
  }

  // Bare Google Drive file ID (no protocol/slashes)
  if (!/^https?:\/\//i.test(trimmed) && /^[a-zA-Z0-9_-]{15,}$/.test(trimmed)) {
    return {
      type: 'drive',
      id: trimmed,
      embedUrl: `https://drive.google.com/file/d/${trimmed}/preview`,
      openUrl: `https://drive.google.com/file/d/${trimmed}/view`,
      thumbnailUrl: `https://drive.google.com/thumbnail?id=${trimmed}&sz=w800`,
    };
  }

  return {
    type: 'iframe',
    embedUrl: trimmed,
    openUrl: trimmed,
    thumbnailUrl: '',
  };
}
