// EXAMPLE 6: Nested Routes
// Location: src/app/api/posts/[postId]/comments/route.ts
// Access: GET /api/posts/1/comments, POST /api/posts/1/comments

interface Params {
  params: {
    postId: string;
  };
}

// Mock comments data
const comments: Record<string, Array<{ id: string; text: string }>> = {
  "1": [
    { id: "1", text: "Great post!" },
    { id: "2", text: "Very helpful" },
  ],
  "2": [{ id: "3", text: "Thanks for sharing" }],
};

// GET - List comments for a post
export async function GET(request: Request, { params }: Params) {
  const postComments = comments[params.postId] || [];

  return Response.json({
    postId: params.postId,
    comments: postComments,
    count: postComments.length,
  });
}

// POST - Add comment to post
export async function POST(request: Request, { params }: Params) {
  try {
    const body = await request.json();

    if (!body.text) {
      return Response.json(
        { error: "Comment text is required" },
        { status: 400 }
      );
    }

    // Create comment
    const newComment = {
      id: Date.now().toString(),
      text: body.text,
    };

    // Add to comments
    if (!comments[params.postId]) {
      comments[params.postId] = [];
    }
    comments[params.postId].push(newComment);

    return Response.json(
      { message: "Comment added", comment: newComment },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
