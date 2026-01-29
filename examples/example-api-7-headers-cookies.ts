// EXAMPLE 7: Request with Headers and Cookies
// Location: src/app/api/secure/route.ts
// Demonstrates accessing headers and cookies

export async function POST(request: Request) {
  // Get headers
  const contentType = request.headers.get("content-type");
  const authorization = request.headers.get("authorization");
  const userAgent = request.headers.get("user-agent");

  // Get cookies
  const cookies = request.cookies;
  const sessionId = cookies.get("sessionId")?.value;

  // Parse body
  const body = await request.json();

  // Check authorization
  if (!authorization || !authorization.startsWith("Bearer ")) {
    return Response.json(
      { error: "Unauthorized - Missing or invalid token" },
      { status: 401 }
    );
  }

  // Verify token (simplified)
  const token = authorization.substring(7); // Remove "Bearer "
  if (token !== "valid-token-12345") {
    return Response.json(
      { error: "Unauthorized - Invalid token" },
      { status: 401 }
    );
  }

  return Response.json({
    message: "Authorized request",
    headers: {
      contentType,
      userAgent,
    },
    sessionId: sessionId || "no session",
    data: body,
  });
}


