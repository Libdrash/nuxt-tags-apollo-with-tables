import { DefaultApolloClient } from "@vue/apollo-composable";
import type { ApolloClient } from "@apollo/client/core";

type NuxtApolloInjection = {
  defaultClient?: ApolloClient<unknown>;
};

export default defineNuxtPlugin((nuxtApp) => {
  const defaultClient = (nuxtApp.$apollo as NuxtApolloInjection | undefined)
    ?.defaultClient;

  if (defaultClient) {
    nuxtApp.vueApp.provide(DefaultApolloClient, defaultClient);
  }
});
