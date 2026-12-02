function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
/**
 * Class for search into ITextModel 
 */
var Finder = /*#__PURE__*/function () {
  "use strict";

  function Finder() {
    _classCallCheck(this, Finder);
  }

  /**
   * Replacement for monaco's findPreviousMatch
   * https://microsoft.github.io/monaco-editor/api/interfaces/monaco.editor.itextmodel.html#findpreviousmatch
   * because it does't work linux
   * @param {ITextModel} model 
   * @param {string} pattern to look for
   * @param {IPosition} start position
   * @param {bool} allow looping or not
   * @returns 
   */
  return _createClass(Finder, null, [{
    key: "findPreviousMatch",
    value: function findPreviousMatch(model, pattern, position) {
      var allowLooping = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : true;
      var code = model.getValue();
      var offset = model.getOffsetAt(position);
      var match = null;
      var previous_match = null;
      var last_match = null;
      var regexp = RegExp(pattern, 'gmi');
      while ((match = regexp.exec(code)) !== null) {
        last_match = match;
        if (previous_match && match.index == previous_match.index || offset <= match.index) break;else previous_match = match;
      }
      if (!previous_match & allowLooping) previous_match = last_match;
      if (previous_match) {
        var text = previous_match[0];
        var start_position = model.getPositionAt(previous_match.index);
        var end_position = model.getPositionAt(previous_match.index + text.length);
        return {
          range: new monaco.Range(start_position.lineNumber, start_position.column, end_position.lineNumber, end_position.column),
          matches: previous_match
        };
      } else return null;
    }

    /**
     * Replacement for monaco's findNextMatch
     * https://microsoft.github.io/monaco-editor/api/interfaces/monaco.editor.itextmodel.html#findnextmatch
     * because it does't work linux
     * @param {ITextModel} model 
     * @param {string} pattern to look for
     * @param {IPosition} start position
     * @param {bool} allow looping or not
     * @returns 
     */
  }, {
    key: "findNextMatch",
    value: function findNextMatch(model, pattern, position) {
      var allowLooping = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : true;
      var code = model.getValue();
      var offset = model.getOffsetAt(position);
      var match = null;
      var next_match = null;
      var first_match = null;
      var regexp = RegExp(pattern, 'gmi');
      while ((match = regexp.exec(code)) !== null && !next_match) {
        if (!first_match) first_match = match;
        if (match.index >= offset) next_match = match;
      }
      if (!next_match && allowLooping) next_match = first_match;
      if (next_match) {
        var text = next_match[0];
        var start_position = model.getPositionAt(next_match.index);
        var end_position = model.getPositionAt(next_match.index + text.length);
        return {
          range: new monaco.Range(start_position.lineNumber, start_position.column, end_position.lineNumber, end_position.column),
          matches: next_match
        };
      } else return null;
    }

    /**
     * Replacement for monaco's findMatches
     * https://microsoft.github.io/monaco-editor/api/interfaces/monaco.editor.itextmodel.html#findmatches
     * because it does't work linux
     * @param {ITextModel} model
     * @param {string} pattern to look for
     * @param {IRange} limit the searching to only search inside these range
     * @returns 
     */
  }, {
    key: "findMatches",
    value: function findMatches(model, pattern) {
      var searchScope = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
      var code = model.getValue();
      var matches = [];
      var match = null;
      var regexp = RegExp(pattern, 'gmi');
      while ((match = regexp.exec(code)) !== null) {
        var text = match[0];
        var start_position = model.getPositionAt(match.index);
        var end_position = model.getPositionAt(match.index + text.length);
        var valid = true;
        if (searchScope != null) {
          valid = searchScope.startLineNumber < start_position.lineNumber || searchScope.startLineNumber == start_position.lineNumber && searchScope.startColumn <= start_position.column;
          valid = Math.min(valid, end_position.lineNumber < searchScope.endLineNumber || end_position.lineNumber == searchScope.endLineNumber && end_position.column <= searchScope.endColumn);
        }
        if (valid) {
          matches.push({
            range: new monaco.Range(start_position.lineNumber, start_position.column, end_position.lineNumber, end_position.column),
            matches: match
          });
        }
      }
      return matches;
    }
  }]);
}();