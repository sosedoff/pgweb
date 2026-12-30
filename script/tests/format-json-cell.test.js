const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const context = {};
vm.runInNewContext(fs.readFileSync("static/js/utils.js", "utf8"), context);
const format = context.formatJsonCell;
assert.equal(format('{"n":9007199254740993,"a":[{},true]}'),
  '{\n  "n": 9007199254740993,\n  "a": [\n    {},\n    true\n  ]\n}');
assert.equal(format('plain text'), 'plain text');
assert.equal(format('{invalid}'), '{invalid}');
assert.equal(format('{"s":"a,\\\"b"}'), '{\n  "s": "a,\\\"b"\n}');
