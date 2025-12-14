import type { PropsWithChildren, ReactElement } from 'react';
import { View } from 'react-native';

type Props = PropsWithChildren<{
  headerImage?: ReactElement;
  headerBackgroundColor?: { dark: string; light: string };
}>;

// Simplified placeholder ScrollView replacement — keeps API but avoids heavy animation deps.
export default function ParallaxScrollView({ children }: Props) {
  return <View style={{ flex: 1 }}>{children}</View>;
}
