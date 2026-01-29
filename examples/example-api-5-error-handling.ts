// EXAMPLE 5: Error Handling
// Location: src/app/api/posts/route.ts
// Demonstrates proper error handling and status codes

export async function POST(request: Request) {
  try {
    // Parse JSON
    const body = await request.json();

    // Validation
    if (!body.title || !body.content) {
      return Response.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    if (body.title.length < 3) {
      return Response.json(
        { error: "Title must be at least 3 characters" },
        { status: 400 }
      );
    }

    // Create post
    const newPost = {
      id: Date.now(),
      title: body.title,
      content: body.content,
      createdAt: new Date().toISOString(),
    };

    return Response.json(
      { message: "Post created", post: newPost },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
