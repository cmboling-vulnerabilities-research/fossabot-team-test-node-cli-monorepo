import ini from 'ini';

// ini@1.3.5: parse() allows prototype pollution through [__proto__] sections
// (CVE-2020-7788).
export default {
  formats: ['.ini', '.cfg', 'ini', 'cfg'],
  parse: (text) => ini.parse(text),
};
