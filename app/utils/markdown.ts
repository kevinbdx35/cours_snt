import { marked, type Tokens } from 'marked';

// Configuration de marked pour un rendu sécurisé (headerIds et mangle supprimés en v5+)
marked.setOptions({
  breaks: true,
  gfm: true,
});

// Renderer personnalisé pour les styles Carbon — API token-based (marked v5+)
const renderer = new marked.Renderer();

// Headers avec classes Carbon
renderer.heading = function({ tokens, depth }: Tokens.Heading) {
  const text = this.parser.parseInline(tokens);
  const classes: Record<number, string> = {
    1: 'cds--type-display-02',
    2: 'cds--type-heading-04',
    3: 'cds--type-heading-03',
    4: 'cds--type-heading-02',
    5: 'cds--type-heading-01',
    6: 'cds--type-heading-01'
  };
  const margins: Record<number, string> = {
    1: 'margin: 3rem 0 1.5rem 0;',
    2: 'margin: 2.5rem 0 1.25rem 0;',
    3: 'margin: 2rem 0 1rem 0;',
    4: 'margin: 1.5rem 0 0.75rem 0;',
    5: 'margin: 1rem 0 0.5rem 0;',
    6: 'margin: 1rem 0 0.5rem 0;'
  };
  return `<h${depth} class="${classes[depth] ?? ''}" style="${margins[depth] ?? ''} color: var(--snt-text-primary);">${text}</h${depth}>`;
};

// Paragraphes avec classes Carbon
renderer.paragraph = function({ tokens }: Tokens.Paragraph) {
  const text = this.parser.parseInline(tokens);
  return `<p class="cds--type-body-long-01" style="margin-bottom: 1rem; line-height: 1.6;">${text}</p>`;
};

// Listes avec styles Carbon
renderer.list = function(token: Tokens.List) {
  const tag = token.ordered ? 'ol' : 'ul';
  const body = token.items.map(item => this.listitem(item)).join('');
  return `<${tag} class="cds--type-body-long-01" style="margin-bottom: 1.5rem; padding-left: 2rem; line-height: 1.6;">${body}</${tag}>`;
};

renderer.listitem = function(item: Tokens.ListItem) {
  const text = this.parser.parseInline(item.tokens);
  return `<li style="margin-bottom: 0.75rem; padding-left: 0.5rem;">${text}</li>`;
};

// Code avec styles Carbon
renderer.code = function({ text }: Tokens.Code) {
  return `
    <pre style="background-color: #f4f4f4; padding: 1rem; border-radius: 4px; margin: 1rem 0; overflow-x: auto;">
      <code class="cds--type-mono-01">${text}</code>
    </pre>
  `;
};

renderer.codespan = function({ text }: Tokens.Codespan) {
  return `<code class="cds--type-mono-01" style="background-color: #f4f4f4; padding: 0.25rem 0.5rem; border-radius: 3px;">${text}</code>`;
};

// Liens avec styles Carbon
renderer.link = function({ href, title, tokens }: Tokens.Link) {
  const text = this.parser.parseInline(tokens);
  const titleAttr = title ? ` title="${title}"` : '';
  return `<a href="${href}"${titleAttr} class="cds--link" target="_blank" rel="noopener noreferrer">${text}</a>`;
};

// Emphases
renderer.strong = function({ tokens }: Tokens.Strong) {
  const text = this.parser.parseInline(tokens);
  return `<strong style="font-weight: 600;">${text}</strong>`;
};

renderer.em = function({ tokens }: Tokens.Em) {
  const text = this.parser.parseInline(tokens);
  return `<em style="font-style: italic;">${text}</em>`;
};

// Blockquotes
renderer.blockquote = function({ tokens }: Tokens.Blockquote) {
  const body = this.parser.parse(tokens);
  return `
    <blockquote style="
      border-left: 4px solid var(--snt-secondary);
      background-color: rgba(36, 161, 72, 0.05);
      padding: 1rem;
      margin: 1rem 0;
      font-style: italic;
    " class="cds--type-body-long-01">
      ${body}
    </blockquote>
  `;
};

marked.use({ renderer });

export function parseMarkdown(content: string): string {
  return marked(content) as string;
}
