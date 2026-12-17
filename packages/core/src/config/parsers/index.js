import iniParser from './iniParser.js';
import json5Parser from './json5Parser.js';
import yamlParser from './yamlParser.js';

// Strategy table: format/extension -> parser.
const parsers = [json5Parser, yamlParser, iniParser];

export function parserFor(format) {
  const wanted = String(format || '.json5').toLowerCase();
  const parser = parsers.find((p) => p.formats.includes(wanted));
  if (!parser) throw new Error(`no config parser for format "${format}"`);
  return parser;
}
