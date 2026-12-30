if (!Array.prototype.forEach) {
  // Simplified iterator for browsers without forEach support
  Array.prototype.forEach = function(cb) {
    if (typeof this.length != 'number') return;
    if (typeof callback != 'function') return;

    for (var i = 0; i < this.length; i++) cb(this[i]);
  }
}

function copyToClipboard(text) {
  const element = document.createElement("textarea");
  element.style.display = "none;"
  element.value = text;

  document.body.appendChild(element);
  element.focus();
  element.setSelectionRange(0, element.value.length);

  document.execCommand("copy");
  document.body.removeChild(element);
}

function guid() {
  function s4() { return Math.floor((1 + Math.random()) * 0x10000).toString(16).substring(1); }
  return [s4(), s4(), "-", s4(), "-", s4(), "-", s4(), "-", s4(), s4(), s4()].join("");
}


function formatJsonCell(value) {
  var trimmed = value.trim();
  if (trimmed[0] !== "{" && trimmed[0] !== "[") return value;
  try {
    JSON.parse(trimmed);
  } catch (e) {
    return value;
  }

  // Keep the original tokens so large numeric values retain their precision.
  var tokens = trimmed.match(/"(?:\\.|[^"\\])*"|[{}\[\],:]|[^\s{}\[\],:]+/g);
  var depth = 0;
  var result = "";
  var newline = function() { return "\n" + "  ".repeat(depth); };
  for (var i = 0; i < tokens.length; i++) {
    var token = tokens[i];
    if (token === "{" || token === "[") {
      result += token;
      depth++;
      if (tokens[i + 1] !== "}" && tokens[i + 1] !== "]") result += newline();
    } else if (token === "}" || token === "]") {
      depth--;
      if (tokens[i - 1] !== "{" && tokens[i - 1] !== "[") result += newline();
      result += token;
    } else if (token === ",") {
      result += "," + newline();
    } else if (token === ":") {
      result += ": ";
    } else {
      result += token;
    }
  }
  return result;
}
