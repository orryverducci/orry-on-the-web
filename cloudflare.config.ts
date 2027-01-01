import { bindings, defineConfig } from "cf/config";

export default defineConfig({
    worker: {
        name: "orry-on-the-web",
        compatibilityDate: '2026-09-23',
        env: {
            MY_KV: bindings.kv(),
        },
    },
});
