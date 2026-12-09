export function url(...args: Array<string>): string {
  const result: Array<string> = [];
  for (let i of args) {
    if (i.startsWith('/')) {
      i = i.slice(1);
    }
    if (!i.endsWith('/')) {
      i = i + '/';
    }
    result.push(i);
  }
  return result.join('').replace(/\/$/, '');
}
