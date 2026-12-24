/**
 * The name a person reads for one of the tools through which Project Anonymous runs itself.
 *
 * The internal names (`lu_service`, `lu_models`, ...) stay as they are: models,
 * tests and cache lists depend on them. Only what the chat row and the phone
 * show changes. Read as words they came out as "Lu service"; the name is Project Anonymous,
 * both letters capital, wherever it shows.
 *
 * Plain strings rather than the constants in settings-tool-names.ts, which pull
 * in the settings catalog; a test keeps the two in step.
 */
export const LU_TOOL_DISPLAY_NAMES: Readonly<Record<string, string>> = {
  lu_service: 'Project Anonymous Service',
  lu_models: 'Project Anonymous Models',
  lu_download: 'Project Anonymous Download',
  lu_open_settings: 'Project Anonymous Open Settings',
}

/** "lu" as a word is always "Project Anonymous": "Lu service" → "Project Anonymous service". */
export function upperLu(text: string): string {
  return text.replace(/\blu\b/gi, 'Project Anonymous')
}
