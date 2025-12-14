import { PropsWithChildren } from 'react';
import { View } from 'react-native';

// Minimal Collapsible placeholder — simply renders children inline.
export function Collapsible({ children }: PropsWithChildren & { title: string }) {
  return <View>{children}</View>;
}
