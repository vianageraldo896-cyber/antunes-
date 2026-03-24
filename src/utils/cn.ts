// Utility: merge class names (replaces clsx + tw-merge for minimal deps)
// Usage: cn('base', condition && 'conditional', 'always')
export function cn(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(' ');
}
