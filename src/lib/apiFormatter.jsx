// Format response sesuai JSON:API standard
export function formatApiResponse(data, type = 'posts', included = []) {
  if (Array.isArray(data)) {
    return {
      data: data.map(item => formatSingleItem(item, type)),
      included,
    };
  }
  return {
    data: formatSingleItem(data, type),
    included,
  };
}

function formatSingleItem(item, type) {
  return {
    type,
    id: String(item.id),
    attributes: {
      title: item.title,
      slug: item.slug,
      content: item.content,
      image: item.image,
      published: item.published,
      createdAt: item.created_at,
      updatedAt: item.updated_at,
    },
    relationships: item.category_id ? {
      category: {
        data: {
          type: 'categories',
          id: String(item.category_id),
        },
      },
    } : undefined,
  };
}

export function formatCategoryResponse(categories) {
  return categories.map(cat => ({
    type: 'categories',
    id: String(cat.id),
    attributes: {
      name: cat.name,
    },
  }));
}

export function buildIncludedRelationships(categories) {
  return categories.map(cat => ({
    type: 'categories',
    id: String(cat.id),
    attributes: {
      name: cat.name,
    },
  }));
}
