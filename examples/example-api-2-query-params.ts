// EXAMPLE 2: GET with Query Parameters
// Location: src/app/api/search/route.ts
// Access: GET /api/search?q=javascript&limit=10

export async function GET(request: Request) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get("q") || "no query";
  const limit = searchParams.get("limit") || "10";

  // Sample data
  const results = [
    { id: 1, title: "Understanding JavaScript" },
    { id: 2, title: "JavaScript async/await" },
    { id: 3, title: "JavaScript closures" },
  ];

  return Response.json({
    query,
    limit: parseInt(limit),
    results: results.slice(0, parseInt(limit)),
    total: results.length,
  });
}
