// EXAMPLE 1: Simple GET API
// Location: src/app/api/hello/route.ts
// Access: GET /api/hello

export async function GET() {
  return Response.json({
    message: "Hello from Next.js API!",
    timestamp: new Date().toISOString(),
  });
}
