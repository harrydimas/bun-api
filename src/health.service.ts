export function healthCheck() {
  return Response.json({
    status: 200,
    message: 'healthy',
    timestamp: new Date().toISOString(),
  })
}
