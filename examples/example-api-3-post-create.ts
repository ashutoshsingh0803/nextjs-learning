// EXAMPLE 3: POST Request - Create Data
// Location: src/app/api/users/route.ts
// Access: POST /api/users with JSON body

export async function GET() {
  // List all users
  const users = [
    { id: 1, name: "Alice", email: "alice@example.com" },
    { id: 2, name: "Bob", email: "bob@example.com" },
    { id: 3, name: "Charlie", email: "charlie@example.com" },
  ];

  return Response.json({ users });
}

export async function POST(request: Request) {
  try {
    // Parse incoming JSON body
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.email) {
      return Response.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Create new user (mock - normally save to database)
    const newUser = {
      id: 4, // In real app, generate from database
      name: body.name,
      email: body.email,
      createdAt: new Date().toISOString(),
    };

    // Return 201 Created status
    return Response.json(
      { message: "User created successfully", user: newUser },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { error: "Invalid JSON in request body" },
      { status: 400 }
    );
  }
}
