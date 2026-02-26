import { query } from '@/lib/db';
import { formatApiResponse } from '@/lib/apiFormatter';

export async function PUT(request, { params }) {
  try {
    const body = await request.json();
    const postId = params.id;

    // Jika hanya update published status
    if (Object.keys(body).length === 1 && 'published' in body) {
      const sql = 'UPDATE posts SET published = ? WHERE id = ?';
      await query(sql, [body.published ? 1 : 0, postId]);

      // Get updated post
      const [updatedPost] = await query('SELECT * FROM posts WHERE id = ?', [postId]);
      
      if (!updatedPost) {
        return new Response(JSON.stringify({ error: 'Post not found' }), {
          status: 404,
          headers: { 'Content-Type': 'application/json' },
        });
      }

      const response = formatApiResponse(updatedPost, 'posts');
      return new Response(JSON.stringify(response), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Full update
    const { title, slug, content, image, category_id, published } = body;

    const sql = `
      UPDATE posts 
      SET title = ?, slug = ?, content = ?, image = ?, category_id = ?, published = ?
      WHERE id = ?
    `;

    await query(sql, [
      title,
      slug,
      content,
      image || null,
      parseInt(category_id),
      published ? 1 : 0,
      postId,
    ]);

    // Get updated post
    const [updatedPost] = await query('SELECT * FROM posts WHERE id = ?', [postId]);
    
    if (!updatedPost) {
      return new Response(JSON.stringify({ error: 'Post not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const response = formatApiResponse(updatedPost, 'posts');
    return new Response(JSON.stringify(response), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to update post', message: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const postId = params.id;

    const sql = 'DELETE FROM posts WHERE id = ?';
    const result = await query(sql, [postId]);

    if (result.affectedRows === 0) {
      return new Response(JSON.stringify({ error: 'Post not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Post deleted',
      data: { id: postId }
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to delete post', message: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}