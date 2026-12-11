// public 配下のファイルへのパス。GitHub Pages の basePath（/portfolio）を前に付ける
export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}
