export function exractM3u8Url(url) {
   if (url === null) return null;
    const segments = url?.split('/');
     const lastSegment = segments[segments?.length - 1];
     const base = url?.replace(lastSegment, '');
    return {lastSegment, base};
  }