import { resolveLanguage, setLanguage, t } from "../src/I18n";

for (const locale of ["zh", "zh-CN", "zh_TW", "zh-Hans", "ZH-hant"]) {
  equal(resolveLanguage("auto", locale), "zh-CN");
}
for (const locale of ["en", "en-US", "fr", "de", "ja", ""]) {
  equal(resolveLanguage("auto", locale), "en");
}
equal(resolveLanguage("zh-CN", "en"), "zh-CN");
equal(resolveLanguage("en", "zh"), "en");
setLanguage("auto");
equal(t("settingsTitle"), "Facet Folders settings");
equal(t("properties"), "Properties");
equal(t("renameProperty"), "Rename property…");
setLanguage("zh-CN");
equal(t("properties"), "属性");
setLanguage("en");
equal(t("properties"), "Properties");

function equal(actual: unknown, expected: unknown): void {
  if (actual !== expected) throw new Error(`Expected ${String(expected)}, received ${String(actual)}`);
}
