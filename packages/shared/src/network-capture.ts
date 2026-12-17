const CAPTURABLE_CONTENT_TYPE_PATTERN = /^(?:application\/(?:json|x-ndjson|event-stream|[a-z0-9!#$&^_.+-]+\+json)|text\/(?:json|event-stream|x-ndjson))$/i;
const CAPTURABLE_PATH_PATTERN = /(conversation|completion|stream|generate)/i;

export function isLikelyCapturableNetworkResponse(url: string, contentType: string): boolean {
  const mediaType = contentType.split(";", 1)[0]?.trim() ?? "";

  if (!CAPTURABLE_CONTENT_TYPE_PATTERN.test(mediaType)) {
    return false;
  }

  const path = readUrlPath(url);

  return path ? CAPTURABLE_PATH_PATTERN.test(path) : false;
}

function readUrlPath(url: string): string | undefined {
  try {
    return new URL(url).pathname.toLowerCase();
  } catch {
    return undefined;
  }
}
