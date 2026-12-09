# tree-sitter-lookml

A [tree-sitter](https://tree-sitter.github.io) grammar for [LookML](https://cloud.google.com/looker/docs/what-is-lookml), Looker's modeling language (`.lkml` files).

It parses `key: value` pairs, `{}` blocks, `[]` lists, strings, set references (`detail*`, `-view.field`), and raw `sql:` / `html:` / `expression:` bodies terminated by `;;` (so editors can inject SQL or HTML highlighting into them).

Used by the [LookML extension for Zed](https://github.com/ndnam198/zed-lookml).

## Develop

```sh
tree-sitter generate
tree-sitter parse path/to/file.view.lkml
```

## License

MIT
