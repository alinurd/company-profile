import { query } from '@/lib/db';

export async function GET(request) {
  try {
    const sql = 'SELECT * FROM categories ORDER BY name ASC';
    const categories = await query(sql, []);

    return new Response(
      JSON.stringify({
        data: categories.map(cat => ({
          id: cat.id,
          type: 'categories',
          attributes: {
            name: cat.name,
          },
        })),
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to fetch categories' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
