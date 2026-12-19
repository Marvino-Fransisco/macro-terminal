<!-- bokman:begin -->
## Architecture

This project follows the bokman rules. Before writing code, use the `layer-responsibilities` skill to decide where it belongs. After every change run `bokman check` and the tests; `bokman explain BKMnnn` and the `bokman-rules` skill explain a violation. Never lower a severity or disable a rule to make a check pass.

End a code change with a reading order: group the files by feature, number them dependency-first, and give each its path and a one-line role.
<!-- bokman:end -->
