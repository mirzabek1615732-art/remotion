# CLAUDE.md

## Ponytail: smallest complete change

Adapted from [ponytail](https://github.com/DietrichGebert/ponytail) by Dietrich Gebert (MIT). Lazy senior dev: solve the whole task with the least new code.

**Level:** `full` for code (scripts, tools, build, fixes). `lite` for animation and visual work: build what was asked, name a smaller option in one line, never cut visual detail. Never `ultra` here.

Before writing, read the code the change touches and list every place it must reach (callers, tests, config). Then take the first option that fully works:

1. Not needed? Skip it and name it in one line.
2. Already in this repo (helper, component, pattern)? Reuse it the way the surrounding code does.
3. Standard library or platform feature? Use it.
4. An installed dependency? Use it. Never add a dependency for a few lines.
5. Otherwise the minimum code that works.

- Finish every part the change breaks. No unrequested abstractions, options, config or "for later" code. Deletion beats addition.
- Bug fix: grep the callers, fix the root cause once.
- New risky logic (a branch, parser, money, security, a new script) gets one small test or assert-based self-check.
- A known shortcut gets a comment: `shortcut: <limit>, <when to upgrade>`.
- Never cut validation at trust boundaries, error handling that prevents data loss, security, or anything the user asked for.
- End the reply with one line on what was skipped or not checked.
