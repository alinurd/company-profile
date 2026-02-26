import { query } from '@/lib/db';
import { formatApiResponse, buildIncludedRelationships } from '@/lib/apiFormatter';

export async function GET(request) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const categoryId = searchParams.get('category');
    const published = searchParams.get('published');
    const includeCategory = searchParams.get('include')?.includes('category');

    let sql = 'SELECT * FROM posts WHERE 1=1';
    const values = [];

    // Filtering published - untuk admin panel bisa lihat semua
    if (published !== null && published !== 'all') {
      sql += ' AND published = ?';
      values.push(published === 'true' ? 1 : 0);
    } else if (published === null) {
      // Default hanya published posts di public API
      sql += ' AND published = 1';
    }

    // Filtering category
    if (categoryId) {
      sql += ' AND category_id = ?';
      values.push(parseInt(categoryId));
    }

    sql += ' ORDER BY created_at DESC';

    const posts = await query(sql, values);

    let included = [];

    // Include category relationship jika diminta
    if (includeCategory && posts.length > 0) {
      const categoryIds = [...new Set(posts.map(p => p.category_id))];
      if (categoryIds.length > 0) {
        const placeholders = categoryIds.map(() => '?').join(',');
        const categorySql = `SELECT * FROM categories WHERE id IN (${placeholders})`;
        const categories = await query(categorySql, categoryIds);
        included = buildIncludedRelationships(categories);
      }
    }

    const response = formatApiResponse(posts, 'posts', included);

    return new Response(JSON.stringify(response), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({
        error: 'Failed to fetch posts',
        message: error.message,
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, slug, content, image, category_id, published } = body;

    if (!title || !slug || !content || !category_id) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const sql = `
      INSERT INTO posts (title, slug, content, image, published, category_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const result = await query(sql, [
      title,
      slug,
      content,
      image || null,
      published ? 1 : 0,
      parseInt(category_id),
    ]);

    // Get the created post
    const [newPost] = await query('SELECT * FROM posts WHERE id = ?', [result.insertId]);

    // Format response consistently
    const response = formatApiResponse(newPost, 'posts');

    return new Response(JSON.stringify(response), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to create post', message: error.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}