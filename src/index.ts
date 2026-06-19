// Configuration file loader
interface AppConfig { name: string; version: string; }
const config: AppConfig = { name: "ts-config-loader", version: "1.0.0" };
console.log(config.name + " v" + config.version);
