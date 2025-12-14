/* eslint-disable */
import * as Router from 'expo-router';

export * from 'expo-router';

declare module 'expo-router' {
  export namespace ExpoRouter {
    export interface __routes<T extends string | object = string> {
      hrefInputParams: { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/modal`; params?: Router.UnknownInputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; } | { pathname: `${'/(tabs)'}/AnimatedLoginScreen` | `/AnimatedLoginScreen`; params?: Router.UnknownInputParams; } | { pathname: `${'/(tabs)'}/resume` | `/resume`; params?: Router.UnknownInputParams; };
      hrefOutputParams: { pathname: Router.RelativePathString, params?: Router.UnknownOutputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownOutputParams } | { pathname: `/modal`; params?: Router.UnknownOutputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(tabs)'}/AnimatedLoginScreen` | `/AnimatedLoginScreen`; params?: Router.UnknownOutputParams; } | { pathname: `${'/(tabs)'}/resume` | `/resume`; params?: Router.UnknownOutputParams; };
      href: Router.RelativePathString | Router.ExternalPathString | `/modal${`?${string}` | `#${string}` | ''}` | `/_sitemap${`?${string}` | `#${string}` | ''}` | `${'/(tabs)'}/AnimatedLoginScreen${`?${string}` | `#${string}` | ''}` | `/AnimatedLoginScreen${`?${string}` | `#${string}` | ''}` | `${'/(tabs)'}/resume${`?${string}` | `#${string}` | ''}` | `/resume${`?${string}` | `#${string}` | ''}` | { pathname: Router.RelativePathString, params?: Router.UnknownInputParams } | { pathname: Router.ExternalPathString, params?: Router.UnknownInputParams } | { pathname: `/modal`; params?: Router.UnknownInputParams; } | { pathname: `/_sitemap`; params?: Router.UnknownInputParams; } | { pathname: `${'/(tabs)'}/AnimatedLoginScreen` | `/AnimatedLoginScreen`; params?: Router.UnknownInputParams; } | { pathname: `${'/(tabs)'}/resume` | `/resume`; params?: Router.UnknownInputParams; };
    }
  }
}
