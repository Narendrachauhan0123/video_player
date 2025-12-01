/**
 * Utility function to call Moodle webservices
 */
export async function callMoodleWS(
  baseUrl: string,
  wstoken: string,
  wsfunction: string,
  params: Record<string, string>
) {
  const body = new URLSearchParams({
    wstoken,
    wsfunction,
    moodlewsrestformat: 'json',
    ...params,
  });

  const res = await fetch(`${baseUrl}/webservice/rest/server.php`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  const json = await res.json();

  if (!res.ok) {
    throw new Error(json?.message || 'WS error');
  }

  // Moodle may return exceptions as 200 with 'exception' property
  if (json?.exception) {
    throw new Error(json.message || json.errorcode || 'WS exception');
  }

  return json;
}

