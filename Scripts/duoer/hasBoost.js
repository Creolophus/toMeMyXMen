// Quantumult X - script-request-body
// [rewrite_local]
// ^https://ios-api-2\.duolingo\.cn/2023-05-23/sessions/[^/?#]+/?(?:\?.*)?$ url script-request-body hasBoost.js
// [mitm] 将 ios-api-2.duolingo.cn 加入已有 hostname 列表。

function rewrite(req) {
  if (req.method !== "PUT" ||
      !/^https:\/\/ios-api-2\.duolingo\.cn\/2023-05-23\/sessions\/[^/?#]+\/?(?:\?.*)?$/.test(req.url)) return {};
  const s = req.body;
  if (typeof s !== "string" || !/^\s*\{/.test(s)) return {};
  JSON.parse(s); // 先验证，再按原文替换，避免长整数或小数被重新编码。

  const open = s.indexOf("{");
  const parts = [];
  let from = 0, depth = 1, start = -1;
  for (let i = open + 1; i < s.length; i++) {
    const c = s[i];
    if (c === '"') {
      const left = i;
      while (s[++i] !== '"') {
        if (s[i] === "\\") i++;
      }
      if (depth === 1 && start < 0 && i - left <= 49) {
        let j = i + 1;
        while (/\s/.test(s[j])) j++;
        if (s[j] === ":" && JSON.parse(s.slice(left, i + 1)) === "hasBoost") {
          start = j + 1;
        }
      }
      continue;
    }
    if (depth === 1 && (c === "," || c === "}")) {
      if (start >= 0) {
        parts.push(s.slice(from, start), "true");
        from = i;
        start = -1;
      }
      if (c === "}") {
        if (!parts.length) {
          const comma = s.slice(open + 1, i).trim() ? "," : "";
          return {body: s.slice(0, i) + comma + '"hasBoost":true' + s.slice(i)};
        }
        parts.push(s.slice(from));
        return {body: parts.join("")};
      }
    }
    if (c === "{" || c === "[") depth++;
    if (c === "}" || c === "]") depth--;
  }
  return {};
}

let result = {};
try { result = rewrite($request); } catch (_) { /* 解析失败时原样放行 */ }
$done(result);
