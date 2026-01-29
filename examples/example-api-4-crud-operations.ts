// EXAMPLE 4: Dynamic Route - GET, UPDATE, DELETE
// Location: src/app/api/users/[id]/route.ts
// Access: GET /api/users/1, PUT /api/users/1, DELETE /api/users/1

interface Params {
  params: {
    id: string;
  };
}

// Mock database
const users: Record<string, { id: string; name: string; email: string }> = {
  "1": { id: "1", name: "Alice", email: "alice@example.com" },
  "2": { id: "2", name: "Bob", email: "bob@example.com" },
  "3": { id: "3", name: "Charlie", email: "charlie@example.com" },
};

// GET - Fetch single user
export async function GET(request: Request, { params }: Params) {
  const user = users[params.id];

  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }

  return Response.json({ user });
}

// PUT - Update entire user
export async function PUT(request: Request, { params }: Params) {
  const user = users[params.id];

  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }

  try {
    const body = await request.json();

    // Update user
    users[params.id] = {
      ...user,
      name: body.name || user.name,
      email: body.email || user.email,
    };

    return Response.json({
      message: "User updated",
      user: users[params.id],
    });
  } catch (error) {
    return Response.json(
      { error: "Invalid JSON in request body" },
      { status: 400 }
    );
  }
}

// DELETE - Remove user
export async function DELETE(request: Request, { params }: Params) {
  const user = users[params.id];

  if (!user) {
    return Response.json({ error: "User not found" }, { status: 404 });
  }

  // Delete user
  delete users[params.id];

  return Response.json({ message: "User deleted successfully" });
}
