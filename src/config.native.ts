export type NativeConfigSchema = {
  title: string;
  apiUrl: string;
  mode: "development" | "staging" | "production";
};

export class NativeConfig {
  private schema: NativeConfigSchema;

  constructor(schema: NativeConfigSchema) {
    this.schema = schema;
  }

  public static fromEnv(env: Record<string, string>): NativeConfig {
    if (!env.VITE_TITLE) {
      throw new Error("VITE_TITLE is required");
    }
    if (!env.VITE_API_URL) {
      throw new Error("VITE_API_URL is required");
    }
    if (!env.VITE_MY_MODE) {
      throw new Error("VITE_MY_MODE is required");
    }
    return new NativeConfig({
      title: env.VITE_TITLE,
      apiUrl: env.VITE_API_URL,
      mode: env.VITE_MY_MODE as "development" | "staging" | "production",
    });
  }

  public get title() {
    return this.schema.title;
  }

  public get apiUrl() {
    return this.schema.apiUrl;
  }

  public get mode() {
    return this.schema.mode;
  }
}

export const nativeConfig = NativeConfig.fromEnv(import.meta.env);
