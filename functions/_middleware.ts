// Send www.yessealants.co.uk to the main address so search engines only see one copy of the site.
export async function onRequest(context: { request: Request; next: () => Promise<Response> }) {
  const url = new URL(context.request.url)
  if (url.hostname === 'www.yessealants.co.uk') {
    url.hostname = 'yessealants.co.uk'
    return Response.redirect(url.toString(), 301)
  }
  return context.next()
}
