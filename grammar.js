/**
 * Tree-sitter grammar for LookML (Looker).
 * Shape: `key: value` pairs; values are blocks `{}`, lists `[]`, strings,
 * bare words, or raw SQL/HTML/expression bodies terminated by `;;`.
 */
module.exports = grammar({
  name: 'lookml',
  extras: $ => [/\s/, $.comment],
  rules: {
    source_file: $ => repeat($._item),
    _item: $ => choice($.pair, $.raw_pair, ';'),
    comment: _ => token(seq('#', /.*/)),

    // sql*, html, expression, *_sql... take raw text up to ';;'
    raw_pair: $ => seq(
      field('key', alias($.raw_key, $.key)), ':',
      optional(field('body', $.raw_body)),
      ';;'),
    raw_key: _ => token(prec(2, choice(
      /sql(_[A-Za-z0-9_]+)?/, /[A-Za-z0-9_]+_sql/, 'html', 'expression',
      'sql_trigger_value', 'sql_preamble', 'expression_custom_filter'))),
    raw_body: _ => token(prec(-1, /([^;]|;[^;])+/)),

    pair: $ => seq(
      field('key', alias($.identifier, $.key)), ':',
      choice(
        seq(optional(field('name', choice($.identifier, $.dotted_name, $.plus_name))), field('value', $.block)),
        field('value', choice($.list, $.string, $.number, $.identifier, $.dotted_name, $.liquid_ref, $.plus_name)))),
    block: $ => seq('{', repeat($._item), '}'),
    list: $ => seq('[', optional(seq($._list_item, repeat(seq(',', $._list_item)), optional(','))), ']'),
    _list_item: $ => choice($.list_pair, $.string, $.number, $.identifier, $.dotted_name, $.block, $.plus_name, $.list),
    list_pair: $ => seq(field('key', alias(choice($.identifier, $.dotted_name), $.key)), ':', field('value', choice($.string, $.number, $.identifier, $.dotted_name, $.list))),
    string: _ => token(seq('"', repeat(choice(/[^"\\]/, /\\./)), '"')),
    number: _ => /-?\d+(\.\d+)?/,
    identifier: _ => /-?(\d*[A-Za-z_%])[A-Za-z0-9_%+\-]*\*?/,
    dotted_name: _ => token(seq(/-?[A-Za-z_*][A-Za-z0-9_*]*/, repeat1(seq('.', /[A-Za-z_*][A-Za-z0-9_*]*/)))),
    plus_name: _ => token(seq('+', /[A-Za-z_][A-Za-z0-9_]*/)),
    liquid_ref: _ => token(seq('${', /[^}]*/, '}')),
  }
});
