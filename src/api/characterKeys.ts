export const characterKeys = {
  all: ['characters'] as const,
  lists: () => [...characterKeys.all, 'list'] as const,
  list: (page: number, pageSize: number) =>
    [...characterKeys.lists(), { page, pageSize }] as const,
}
