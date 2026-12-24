# The plugin class, its commands and its argument classes are kept by the
# rules of tauri-android (@TauriPlugin, @Command, @InvokeArg). What is left
# is what only the manifest names.
-keep class com.projectanonymous.lunative.DownloadService { public <init>(); }
-keep class com.projectanonymous.lunative.LuNativeFileProvider { public <init>(); }
