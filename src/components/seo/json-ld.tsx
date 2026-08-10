type JsonLdProps = {
  /** Objet ou tableau d'objets schema.org à sérialiser. */
  data: object | object[];
};

/**
 * Injecte un bloc de données structurées schema.org.
 *
 * Les chevrons sont échappés en `<` : une chaîne contenant `</script>`
 * — un titre d'article, une réponse de FAQ — refermerait sinon la balise et
 * exposerait le reste du JSON comme du HTML.
 */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
