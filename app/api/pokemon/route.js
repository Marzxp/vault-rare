export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')

  if (!query) return Response.json({ data: [] })

  const res = await fetch(
    `https://api.pokemontcg.io/v2/cards?q=name:"${query}"&pageSize=8&orderBy=-set.releaseDate`,
    { headers: { 'X-Api-Key': process.env.NEXT_PUBLIC_POKEMON_TCG_API_KEY } }
  )

  const data = await res.json()
  return Response.json(data)
}