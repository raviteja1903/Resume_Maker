import { Link } from 'expo-router';

type Props = React.ComponentProps<typeof Link> & { href: string };

// Lightweight ExternalLink placeholder — simply forwards to `Link`.
export function ExternalLink({ href, ...rest }: Props) {
  return <Link href={href} {...rest} /> as any;
}
