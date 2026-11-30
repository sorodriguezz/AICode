## What it does

Adds syntax highlighting using the TextMate grammars that VS Code ships. The files are VS Code's built-in grammars, unchanged. Each grammar loads only when a file of its language is opened. The mod has no commands or settings.

## Languages

The manifest registers grammars for these 38 languages:

bat, C, C++, C#, Clojure, CoffeeScript, CSS, Dart, Dockerfile, F#, Go, Handlebars, HTML, INI, Java, JavaScript, JSON (with comments), Julia, Less, Lua, Markdown, Objective-C, Perl, PHP, PowerShell, Pug, Python, R, Ruby, Rust, SCSS, shell script, SQL, Swift, TypeScript, Visual Basic, XML and YAML.

It also registers helper grammars, such as JSDoc and regular expression injections, and embedded languages inside HTML and Markdown. In total there are 48 grammar entries.

## Notes

- Colors come from your color theme, so a different theme changes how the highlighting looks.
- Turning the mod off removes these grammars.
- Grammars come from the VS Code repository (MIT). See the NOTICE.md in the mod folder.
