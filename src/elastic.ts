const esHeaders = {
  'Content-Type': 'application/json',
  Authorization: `ApiKey ${Bun.env.ELASTIC_API_KEY}`,
}

export async function _index(index: string, doc: any) {
  await fetch(`${Bun.env.ELASTIC_URL}/${index}/_doc`, {
    method: 'POST',
    headers: esHeaders,
    body: JSON.stringify(doc),
  })
}

export async function _search(
  index: string,
  body: object,
) {
  const res = await fetch(`${Bun.env.ELASTIC_URL}/${index}/_search`, {
    method: "POST",
    headers: esHeaders,
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`ES search error: ${err}`);
  }

  const json: any = await res.json();

  return json.hits.hits.map((h: any) => console.log(h._source));
}
