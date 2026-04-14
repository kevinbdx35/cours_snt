// Utility to handle markdown content with code blocks safely
export function createMarkdownContent(template: TemplateStringsArray, ...substitutions: any[]): string {
  let result = template[0];
  
  for (let i = 0; i < substitutions.length; i++) {
    result += substitutions[i] + template[i + 1];
  }
  
  return result;
}

// Alternative: use regular strings with proper escaping
export function md(content: string): string {
  return content;
}