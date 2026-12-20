declare module 'node:fs' {
  export function readFileSync(path: string, encoding: 'utf8'): string;
}

declare module 'node:child_process' {
  export function execSync(
    command: string,
    options?: { stdio?: Array<'ignore' | 'pipe'>; encoding?: 'utf8' }
  ): string;
}
