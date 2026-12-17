import JSON5 from 'json5';

// json5@2.2.1: JSON5.parse() lets a `__proto__` key set the prototype of the
// returned object (CVE-2022-46175).
export default {
  formats: ['.json5', '.json', 'json5', 'json'],
  parse: (text) => JSON5.parse(text),
};
