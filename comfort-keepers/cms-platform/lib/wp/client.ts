export const WP_GRAPHQL_ENDPOINT = process.env.WP_GRAPHQL_ENDPOINT?.trim() ||
  (process.env.VERCEL === "1" ? "https://www.blog.aimarketingtechnology.com/graphql" : undefined);

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

export async function gql<T>(
  query: string,
  variables: Record<string, unknown> = {},
  revalidate = 600
): Promise<T> {
  if (!WP_GRAPHQL_ENDPOINT) {
    throw new Error("Missing WP_GRAPHQL_ENDPOINT environment variable");
  }

  const res = await fetch(WP_GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
    next: { revalidate },
  });

  if (!res.ok) {
    throw new Error(`WPGraphQL ${res.status} ${res.statusText}`);
  }

  const json = (await res.json()) as GraphQLResponse<T>;

  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }

  if (!json.data) {
    throw new Error("WPGraphQL response missing data");
  }

  return json.data;
}

// WPGraphQL ACF returns single-value selects as [string]. Normalize.
export const firstOf = <T>(value: T | T[] | null | undefined): T | null => {
  if (Array.isArray(value)) return value[0] ?? null;
  return (value ?? null) as T | null;
};
