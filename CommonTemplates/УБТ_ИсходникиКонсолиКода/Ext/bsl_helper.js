function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
/**
 * Class for provideSignatureHelp
 */
var SignatureHelpResult = /*#__PURE__*/function () {
  "use strict";

  function SignatureHelpResult(helper) {
    _classCallCheck(this, SignatureHelpResult);
    this.value = helper;
  }
  return _createClass(SignatureHelpResult, [{
    key: "dispose",
    value: function dispose() {}
  }]);
}();
/**
 * Main helper for BSL
 */
var bslHelper = /*#__PURE__*/function () {
  "use strict";

  function bslHelper(model, position) {
    _classCallCheck(this, bslHelper);
    this.model = model;
    this.position = position;
    this.lineNumber = position.lineNumber;
    this.column = position.column;
    this.wordData = model.getWordAtPosition(position);
    this.word = this.wordData ? this.wordData.word.toLowerCase() : '';
    this.lastOperator = '';
    this.hasWhitespace = false;
    this.textBeforePosition = this.getTextBeforePosition();
    this.lastExpression = this.getLastExpression();
    this.lastRawExpression = this.getLastRawExpression();
    this.nameField = engLang ? 'name_en' : 'name';
    this.queryNameField = engLang ? 'query_name_en' : 'query_name';
    this.token = this.getLastToken();
  }

  /**
   * Check if string has russian characters
   * @param {string} text string for analisis
   */
  return _createClass(bslHelper, [{
    key: "hasRu",
    value: function hasRu(text) {
      return /[\u0410-\u044F]+/.test(text);
    }

    /**
     * Returns the current language id
     * 
     * @returns {string} language identifier
     */
  }, {
    key: "getLangId",
    value: function getLangId() {
      return getCurrentLanguageId();
    }

    /**
     * Returns the token in the current position
     * 
     * @return {string} name of token
     */
  }, {
    key: "getLastToken",
    value: function getLastToken() {
      var token = '';
      var value = this.model.getValueInRange(new monaco.Range(1, 1, this.lineNumber, this.column));
      var lang_id = this.getLangId();
      var tokens = monaco.editor.tokenize(value, lang_id);
      if (tokens.length) {
        var last_tokens = tokens[tokens.length - 1];
        if (last_tokens.length) token = last_tokens[last_tokens.length - 1].type;
      }
      return token;
    }

    /**
     * Returns the last word in block of text
     * @param {string} token_name 
     * @param {int} startLineNumber the first line of block
     * @param {int} startColumn  the first column of block
     * @param {int} endLineNumber the last line of block
     * @param {int} endColumn the last column of block
     * @param {array} ignore_words ingored words
     * 
     * @returns  {string} word whith token
     */
  }, {
    key: "getLastWordWithTokenInRange",
    value: function getLastWordWithTokenInRange(token_name, startLineNumber, startColumn, endLineNumber, endColumn, ignored_words) {
      var word = '';
      var value = this.model.getValueInRange(new monaco.Range(startLineNumber, startColumn, endLineNumber, endColumn));
      if (value) {
        var model = monaco.editor.createModel(value);
        var lang_id = this.getLangId();
        var tokens = monaco.editor.tokenize(value, lang_id);
        if (tokens.length) {
          var idx_line = tokens.length - 1;
          while (0 <= idx_line && !word) {
            var items = tokens[idx_line];
            if (items.length) {
              var idx_item = items.length - 1;
              while (0 <= idx_item && !word) {
                var token = items[idx_item];
                var token_type = token.type;
                if (0 <= token_type.indexOf(token_name)) {
                  var text = model.getWordAtPosition(new monaco.Position(idx_line + 1, token.offset + 1));
                  if (text && ignored_words.indexOf(text.word.toLowerCase()) == -1) {
                    word = text.word;
                  }
                }
                idx_item--;
              }
            }
            idx_line--;
          }
        }
      }
      return word;
    }

    /**
     * Returns the last non whitespace char of line
     * @param {int} lineNumber line number
     * 
     * @returns {string} last char of line
     */
  }, {
    key: "getLastCharInLine",
    value: function getLastCharInLine(lineNumber) {
      var char = '';
      if (lineNumber) {
        var column = this.model.getLineLastNonWhitespaceColumn(lineNumber);
        if (0 < column) char = this.model.getValueInRange(new monaco.Range(lineNumber, column - 1, lineNumber, column));
      }
      return char;
    }

    /**
     * Determines if the text in current position
     * is a literal string or not
     * 
     * @returns {bool}
     */
  }, {
    key: "isItStringLiteral",
    value: function isItStringLiteral() {
      return !!~this.token.search(/(string|query)/);
    }

    /**
     * Determines if the last expression has separated params
     * 
     * @returns {bool}
     */
  }, {
    key: "lastExpressionHasSeparatedParams",
    value: function lastExpressionHasSeparatedParams() {
      var expArray = this.getExpressioArray();
      return expArray.length && 0 <= expArray.pop().indexOf(',');
    }

    /**
     * Find first string which has no pair braces
     * @param {string} str string for analisis
     * 
     * @return {object} unclosed string
     */
  }, {
    key: "unclosedString",
    value: function unclosedString(str) {
      var index = str.length - 1;
      var flag = 0;
      var character = '';
      var unclosed = '';
      while (0 <= index) {
        character = str[index];
        unclosed = character + unclosed;
        if (character == ')') flag++;
        if (character == '(') {
          if (flag == 0) return {
            string: unclosed,
            index: index
          };else flag--;
        }
        index--;
      }
      return {
        string: '',
        index: -1
      };
    }

    /**
     * Gets whole text beetween first and current position
     * 
     * @returns {string} text
     */
  }, {
    key: "getFullTextBeforePosition",
    value: function getFullTextBeforePosition() {
      return this.model.getValueInRange({
        startLineNumber: 1,
        startColumn: 1,
        endLineNumber: this.lineNumber,
        endColumn: this.column
      }).trim().toLowerCase();
    }

    /**
     * Gets current line`s text until cursor position
     * 
     * @returns {string} text
     */
  }, {
    key: "getTextBeforePosition",
    value: function getTextBeforePosition() {
      var text = this.model.getValueInRange({
        startLineNumber: this.lineNumber,
        startColumn: 1,
        endLineNumber: this.lineNumber,
        endColumn: this.column
      });
      this.hasWhitespace = text.substr(-1) == ' ';
      return text.trim().toLowerCase();
    }

    /**
     * Returns array which contain operators and expressions from textBeforePosition
     * Example, "ТаблицаЗначений.Найти(Справочники.Номенклатура.НайтиПоКоду("
     * 	[0] => ТаблицаЗначений
     * 	[1] => .
     * 	[2] => Найти	 
     * 	[3] => (
     * 	[4] => Справочники
     * 	[5] => .
     * 	[6] => Номенклатура
     * 	[7] => .
     * 	[8] => НайтиПоКоду
     * 	[9] => (
     * * @returns {array} array with expressions
     */
  }, {
    key: "getRawExpressioArray",
    value: function getRawExpressioArray() {
      return this.textBeforePosition.replace(/([\(\[\+\-\=\<\>\%\/\.\,;:"])/g, ' $1 ').split(' ');
    }

    /**
     * Returns last expression (not operator and braces) from textBeforePosition
     * Example, "ТаблицаЗначений.Найти(Справочники.Номенклатура.НайтиПоКоду("
     * 	-> НайтиПоКоду
     * @returns {string} last expression 
     */
  }, {
    key: "getLastRawExpression",
    value: function getLastRawExpression() {
      var exp = '';
      var expArray = this.getRawExpressioArray();
      this.lastOperator = '';
      var index = expArray.length - 1;
      while (!exp && 0 <= index) {
        if (/^[^\(\)\[\]=\+\*/%<>"\.\,;:][a-zA-Z0-9\u0410-\u044F_\.]*$/.test(expArray[index])) exp = expArray[index];else {
          if (expArray[index].trim() !== '' && !this.lastOperator) this.lastOperator = expArray[index].replace(/[a-zA-Z0-9\u0410-\u044F_\.]/, '');
        }
        index--;
      }
      return exp;
    }

    /**
     * Returns last expression from textBeforePosition
     * but except text in last unclosed braces
     * Example, "ТаблицаЗначений.Найти(Справочники.Номенклатура.НайтиПоКоду("
     * 	[0] => ТаблицаЗначений.Найти	 
     * 	[1] => (
     * 	[2] => Справочники.Номенклатура.НайтиПоКоду
     * 	[3] => (
     * * @returns {array} array with expressions
     */
  }, {
    key: "getExpressioArray",
    value: function getExpressioArray() {
      var text = this.textBeforePosition;
      var unclosed = this.unclosedString(text);
      if (0 <= unclosed.index) {
        text = text.substr(0, unclosed.index);
        unclosed = unclosed.string;
      } else {
        unclosed = '';
      }
      var array1 = text.replace(/([\(\[\+\-\=\<\>\%\/])/g, ' $1 ').split(' ');
      return unclosed ? array1.concat(unclosed) : array1;
    }

    /**
     * Returns last expression from textBeforePosition
     * Example, "ТаблицаЗначений.Найти(Справочники.Номенклатура.НайтиПоКоду("
     * 	-> Справочники.Номенклатура.НайтиПоКоду
     * @returns {string} last expression 
     */
  }, {
    key: "getLastExpression",
    value: function getLastExpression() {
      var exp = '';
      var expArray = this.getExpressioArray();
      var index = expArray.length - 1;
      while (!exp && 0 <= index) {
        if (/^(?!новый |new )[^\(\)\[\]=\+\*/%<>"][a-zA-Z0-9\u0410-\u044F_\.]*$/.test(expArray[index])) {
          exp = expArray[index];
        }
        index--;
      }
      return exp;
    }

    /**
     * Returns last expression from getExpressioArray - nstep
     * @param {int} nstep - quantity of steps
     */
  }, {
    key: "getLastNExpression",
    value: function getLastNExpression(nstep) {
      var expArray = this.getRawExpressioArray();
      return nstep < expArray.length ? expArray[expArray.length - 1 - nstep] : '';
    }

    /**
     * Returns last word before position
     * @returns {string} last word 
     */
  }, {
    key: "getLastSeparatedWord",
    value: function getLastSeparatedWord(position) {
      var word = '';
      if (position == undefined) position = this.position;
      var match = Finder.findPreviousMatch(this.model, '[\\s\\n]', position);
      if (match) {
        var match_pos = new monaco.Position(match.range.startLineNumber, match.range.startColumn);
        if (match_pos.lineNumber < position.lineNumber || match_pos.lineNumber == position.lineNumber && match_pos.column < position.column) {
          position = match_pos;
          match = Finder.findPreviousMatch(this.model, "[a-zA-Z0-9\u0410-\u044F]+", position);
          if (match) {
            var range = new monaco.Range(match.range.startLineNumber, match.range.startColumn - 1, match.range.startLineNumber, match.range.startColumn);
            if (range.startLineNumber < position.lineNumber || range.startLineNumber == position.lineNumber && range.startColumn < position.column) {
              var prevChar = this.getLastCharacter(range);
              if (prevChar == '.') {
                position = new monaco.Position(match.range.startLineNumber, match.range.startColumn);
                return this.getLastSeparatedWord(position);
              } else word = match.matches[0];
            }
          }
        }
      }
      return word;
    }

    /**
     * Returns lasts N word before position
     * 
     * @returns {array} array with words
     */
  }, {
    key: "getLastSeparatedWords",
    value: function getLastSeparatedWords(nstep) {
      var words = [];
      var pattern = "[a-zA-Z0-9\u0410-\u044F]+";
      var position = this.position;
      var match = Finder.findPreviousMatch(this.model, pattern, position);
      var step = 0;
      while (match && step < nstep) {
        words.push(match.matches[0]);
        position = new monaco.Position(match.range.startLineNumber, match.range.startColumn);
        match = Finder.findPreviousMatch(this.model, pattern, position);
        step++;
      }
      return words;
    }

    /**
     * Returns last character
     * 
     * @returns {array} array with words
     */
  }, {
    key: "getLastCharacter",
    value: function getLastCharacter(range) {
      if (range == undefined) range = new monaco.Range(this.lineNumber, this.column - 1, this.lineNumber, this.column);
      var content = this.model.getValueInRange(range);
      return content ? content : '';
    }

    /**
     * Returns the first word until open bracket
     * at current position
     * 
     * @returns {string} word
     */
  }, {
    key: "getWordUntilOpenBracket",
    value: function getWordUntilOpenBracket() {
      var word = '';
      var match = Finder.findPreviousMatch(this.model, '\\(', this.position);
      if (match) {
        var position = new monaco.Position(match.range.startLineNumber, match.range.startColumn);
        if (position.lineNumber = this.lineNumber) {
          var wordUntil = this.model.getWordUntilPosition(position);
          if (wordUntil) word = wordUntil.word.toLowerCase();
        }
      }
      return word;
    }

    /**
     * GUID genarator
     * 
     * @returns {string} GUID
     */
  }, {
    key: "guid",
    value: function guid() {
      return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, function (c) {
        return (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16);
      });
    }

    /**
     * Convert code to markdown
     * with syntax highlighting
     * 
     * @param {string} code snippet
     * 
     * @returns {string} markdown string
     */
  }, {
    key: "prepareCodeDocumentation",
    value: function prepareCodeDocumentation(snippet) {
      return "```bsl\n" + snippet + "\n```";
    }

    /**
     * Convert snippet documentation to markdown
     * with syntax highlighting
     * 
     * @param {string} snippet code of snippet 
     * 
     * @returns {string} markdown string
     */
  }, {
    key: "prepareSnippetDocumentation",
    value: function prepareSnippetDocumentation(snippet) {
      // Replace placeholders like ${1:Value}, ${Value}, $0
      var doc = snippet.replace(/\${\d{0,}:?(.*?)}/gmi, '$1');
      doc = doc.replace(/\$\d{1,}/gmi, '');
      return this.prepareCodeDocumentation(doc);
    }

    /**
     * Get array of metadata object names
     * 
     * @param {string} metadataItem name of metadata object
     * @param {completionItem} completionItem current item of suggestion list
     * 
     * @returns {array} array of metadata object names
     */
  }, {
    key: "getSnippetMetadataItems",
    value: function getSnippetMetadataItems(metadataItem, completionItem) {
      var items = [];
      if (bslMetadata.hasOwnProperty(metadataItem)) {
        if (Object.keys(bslMetadata[metadataItem].items).length) {
          for (var _i = 0, _Object$entries = Object.entries(bslMetadata[metadataItem].items); _i < _Object$entries.length; _i++) {
            var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
              key = _Object$entries$_i[0],
              value = _Object$entries$_i[1];
            items.push(key);
          }
        } else {
          if (completionItem) setTimeout(function () {
            requestMetadata(bslMetadata[metadataItem].name.toLowerCase(), 'snippet', {
              snippet_guid: completionItem.guid
            });
          }, 10);
        }
      }
      return items;
    }

    /**
     * Get array of metadata object by metadata name
     * 
     * @param {string} metadataName name of metadata object
     * @param {completionItem} completionItem current item of suggestion list
     * 
     * @returns {array} array of metadata object names
     */
  }, {
    key: "getSnippetMetadataItemsByName",
    value: function getSnippetMetadataItemsByName(metadataName, completionItem) {
      var items = [];
      var relations = [];
      relations['Справочник'] = 'catalogs';
      relations['ВыберитеСправочник'] = 'catalogs';
      relations['Документ'] = 'documents';
      relations['ВыберитеДокумент'] = 'documents';
      relations['РегистрСведений'] = 'infoRegs';
      relations['ВыберитеРегистрСведений'] = 'infoRegs';
      relations['РегистрНакопления'] = 'accumRegs';
      relations['ВыберитеРегистрНакопления'] = 'accumRegs';
      relations['РегистрБухгалтерии'] = 'accountRegs';
      relations['ВыберитеРегистрБухгалтерии'] = 'accountRegs';
      relations['РегистрРасчета'] = 'calcRegs';
      relations['ВыберитеРегистрРасчета'] = 'calcRegs';
      relations['Обработка'] = 'dataProc';
      relations['ВыберитеОбработку'] = 'dataProc';
      relations['Отчет'] = 'reports';
      relations['ВыберитеОтчет'] = 'reports';
      relations['Перечисление'] = 'enums';
      relations['ВыберитеПеречисление'] = 'enums';
      relations['ПланСчетов'] = 'сhartsOfAccounts';
      relations['ВыберитеПланСчетов'] = 'сhartsOfAccounts';
      relations['БизнесПроцесс'] = 'businessProcesses';
      relations['ВыберитеБизнесПроцесс'] = 'businessProcesses';
      relations['Задача'] = 'tasks';
      relations['ВыберитеЗадачу'] = 'tasks';
      relations['ПланОбмена'] = 'exchangePlans';
      relations['ВыберитеПланОбмена'] = 'exchangePlans';
      relations['ПланВидовХарактеристик'] = 'chartsOfCharacteristicTypes';
      relations['ВыберитеПланВидовХарактеристик'] = 'chartsOfCharacteristicTypes';
      relations['ПланВидовРасчета'] = 'chartsOfCalculationTypes';
      relations['ВыберитеПланВидовРасчета'] = 'chartsOfCalculationTypes';
      relations['Константа'] = 'constants';
      relations['ВыберитеКонстанту'] = 'constants';
      relations['РегистрРасчета'] = 'calcRegs';
      var relation = relations[metadataName];
      if (relation) items = this.getSnippetMetadataItems(relation, completionItem);
      return items;
    }

    /**
     * Get array of metadata object names by snippet action
     * 
     * @param {string} action type of action from snippet 
     * @param {completionItem} completionItem current item of suggestion list
     * 
     * @returns {array} array of metadata object names
     */
  }, {
    key: "getSnippetMetadataItemsByAction",
    value: function getSnippetMetadataItemsByAction(action, completionItem) {
      var _this = this;
      var items = [];
      if (0 <= action.indexOf('ОбъектМетаданных:')) {
        action = action.replace('ОбъектМетаданных:', '');
        var metadata_array = action.split(',');
        metadata_array.forEach(function (name) {
          var metadata_items = _this.getSnippetMetadataItemsByName(name, completionItem);
          items = items.concat(metadata_items);
        });
      } else items = this.getSnippetMetadataItemsByName(action, completionItem);
      return items;
    }

    /**
     * Replace standart choice elements with metadata objects
     * or other additional transformations
     * 
     * @param {string} snippet code of snippet
     * @param {string} completionItem item of suggestion list
     * 
     * @returns {string} formated code of snippet
     */
  }, {
    key: "prepareSnippetCode",
    value: function prepareSnippetCode(snippet, completionItem) {
      var regexp = RegExp('\\${(\\d{1,}):(.*?)}', 'gmi');
      var match = null;
      while ((match = regexp.exec(snippet)) !== null) {
        var action = match[2];
        var items = this.getSnippetMetadataItemsByAction(action, completionItem);
        if (items.length) {
          var text = match[0];
          text = text.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
          var replace_reg = RegExp(text, 'gmi');
          var prev_snippet = snippet;
          if (1 < items.length) snippet = snippet.replace(replace_reg, '${' + match[1] + '|' + items.join() + '|' + '}');else snippet = snippet.replace(replace_reg, items[0]);
          if (snippet == prev_snippet) break;
        }
      }
      return snippet;
    }

    /**
     * Determines if string contain class constructor (New|Новый)	 	 
     * 
     * @returns {bool}
     */
  }, {
    key: "requireClass",
    value: function requireClass() {
      var exp = this.getLastNExpression(1);
      return /^(?:new|новый)$/.test(exp);
    }

    /**
     * Retuns function name from last expression
     * 
     * @returns {string} - name of function or empty string
     */
  }, {
    key: "getFuncName",
    value: function getFuncName() {
      var regex = /(.+?)(?:\((.*))?$/.exec(this.lastExpression);
      return regex && 1 < regex.length ? regex[1] : '';
    }

    /**
     * Determines if string contain type constructor (Type|Тип)
     * 
     * 
     * @returns {bool}
     */
  }, {
    key: "requireType",
    value: function requireType() {
      var exp = this.getFuncName();
      if (exp == 'typedescription' || exp == 'описаниетипов') {
        return !this.lastExpressionHasSeparatedParams();
      } else return exp == 'type' || exp == 'тип';
    }

    /**
     * Determines if string contain query value constructor (ЗНАЧЕНИЕ|VALUE)
     * 
     * 
     * @returns {bool}
     */
  }, {
    key: "requireQueryValue",
    value: function requireQueryValue() {
      var exp = this.getFuncName();
      return exp == 'value' || exp == 'значение';
    }

    /**
     * Determines if the current function of query
     * is the CAST func or not
     * 
     * @returns {bool}
     */
  }, {
    key: "isItCastFunction",
    value: function isItCastFunction() {
      var exp = this.getFuncName();
      var word = this.getLastSeparatedWord(this.position).toLowerCase();
      return (exp == 'выразить' || exp == 'cast') && (word == 'как' || word == 'as');
    }

    /**
     * Checks if string contain ref constructor (ССЫЛКА|REFS)
     * 
     * 
     * @returns {bool}
     */
  }, {
    key: "requireQueryRef",
    value: function requireQueryRef() {
      var match = editor.getModel().findPreviousMatch('\\s+(ссылка|refs)\\s+', editor.getPosition(), true);
      return match && match.range.startLineNumber == this.lineNumber;
    }

    /**
     * Removes from array of suggestions duplicated items
     * 
     * @returns {array} suggestions
     */
  }, {
    key: "deleteSuggesstionsDuplicate",
    value: function deleteSuggesstionsDuplicate(suggestions) {
      var i = 0;
      while (i < suggestions.length) {
        if (suggestions.some(function (suggest) {
          return suggest.label === suggestions[i].label && suggest != suggestions[i];
        })) suggestions.splice(i, 1);else i++;
      }
    }

    /**
     * Removes brackets from signature's label
     * (НомерДокумента, ДатаИнтервала) : ДокументСсылка.<Имя справочника>; Неопределено => НомерДокумента, ДатаИнтервала
     * 
     * @returns {string} new label
     */
  }, {
    key: "getClearSignatureLabel",
    value: function getClearSignatureLabel(label) {
      return label.replace(/(\()(.*)(\).*)/, '$2');
    }

    /**
     * Determines is the current word has certain char before or not
     * 
     * @returns {bool}
     */
  }, {
    key: "wordHasCharsBefore",
    value: function wordHasCharsBefore(chars) {
      var charExists = false;
      var data = this.wordData;
      if (this.wordData) {
        var range = new monaco.Range(this.lineNumber, data.startColumn - chars.length, this.lineNumber, data.startColumn);
        var previous_char = this.model.getValueInRange(range);
        charExists = previous_char.toLowerCase() == chars.toLowerCase();
      }
      return charExists;
    }

    /**
     * Determines is the current word has certain char after or not
     * 
     * @returns {bool}
     */
  }, {
    key: "wordHasCharsAfter",
    value: function wordHasCharsAfter(chars) {
      var charExists = false;
      var data = this.wordData;
      if (this.wordData) {
        var range = new monaco.Range(this.lineNumber, data.endColumn, this.lineNumber, data.endColumn + chars.length);
        var next_char = this.model.getValueInRange(range);
        charExists = next_char.toLowerCase() == chars.toLowerCase();
      }
      return charExists;
    }

    /**
     * Determines is it function in the current position on not
     * 
     * @returns {bool}
     */
  }, {
    key: "isItFunction",
    value: function isItFunction() {
      return this.wordHasCharsAfter('(');
    }

    /**
     * Fills array of completion for language keywords, classes, global functions,
     * global variables and system enumarations
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getCommonCompletion",
    value: function getCommonCompletion(suggestions, data, kind, allowAtStart) {
      var word = this.word;
      var emptyString = this.textBeforePosition.slice(0, -1).trim() === '';
      if (word && (allowAtStart || !emptyString)) {
        var values = [];
        for (var _i2 = 0, _Object$entries2 = Object.entries(data); _i2 < _Object$entries2.length; _i2++) {
          var _Object$entries2$_i = _slicedToArray(_Object$entries2[_i2], 2),
            key = _Object$entries2$_i[0],
            value = _Object$entries2$_i[1];
          if (value.hasOwnProperty(this.nameField)) {
            var command = null;
            var postfix = '';
            var post_action = null;
            var signatures = [];
            if (kind == monaco.languages.CompletionItemKind.Constructor) {
              signatures = this.getConstructSignature(value);
              if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
            } else if (kind == monaco.languages.CompletionItemKind.Function) {
              signatures = this.getMethodsSignature(value);
              if (signatures.length) {
                postfix = '(';
                post_action = 'editor.action.triggerParameterHints';
              }
              if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
            }
            var ref = null;
            if (value.hasOwnProperty('ref')) ref = value.ref;
            if (ref || signatures.length) {
              // If the attribute contains a ref, we need to run the command to save the position of ref
              command = {
                id: 'vs.editor.ICodeEditor:1:saveref',
                arguments: [{
                  "name": value[this.nameField],
                  "data": {
                    "ref": ref,
                    "sig": signatures
                  },
                  "post_action": post_action
                }]
              };
            }
            var template = value.hasOwnProperty('template') ? value.template : '';
            values.push({
              name: value[this.nameField],
              detail: value.description,
              description: value.hasOwnProperty('returns') ? value.returns : '',
              postfix: postfix,
              template: template,
              command: command
            });
          } else {
            if (key != 'ru' && key != 'en' || key == 'ru' && !engLang || key == 'en' && engLang) {
              for (var _i3 = 0, _Object$entries3 = Object.entries(value); _i3 < _Object$entries3.length; _i3++) {
                var _Object$entries3$_i = _slicedToArray(_Object$entries3[_i3], 2),
                  inkey = _Object$entries3$_i[0],
                  invalue = _Object$entries3$_i[1];
                var _postfix = '';
                if (invalue.hasOwnProperty('postfix')) _postfix = invalue.postfix;
                values.push({
                  name: inkey,
                  detail: '',
                  description: '',
                  postfix: _postfix,
                  template: '',
                  command: null
                });
              }
            }
          }
        }
        values.forEach(function (value) {
          if (value.name.toLowerCase().startsWith(word)) {
            suggestions.push({
              label: value.name,
              kind: kind,
              insertText: value.template ? value.template : value.name + value.postfix,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: value.detail,
              documentation: value.description,
              command: value.command
            });
          }
        });
      }
    }

    /**
     * Checks if the object contains properties
     * 
     * @param {object} obj the object for checking
     * @param {sting} property1 name of property1
     * @param {sting} property2 name of property2
     * @param {sting} propertyN name of propertyN
     * 
     * @returns {boolean} true - the object contains every poperty, fasle - otherwise
     */
  }, {
    key: "objectHasProperties",
    value: function objectHasProperties(obj) {
      var args = Array.prototype.slice.call(arguments, 1);
      for (var i = 0; i < args.length; i++) {
        if (!obj || !obj.hasOwnProperty(args[i])) {
          return false;
        }
        obj = obj[args[i]];
      }
      return true;
    }

    /**
     * Checks if the object contains properties from array
     * 
     * @param {object} obj the object for checking
     * @param {array} props array of properties	 
     * 
     * @returns {boolean} true - the object contains every poperty, fasle - otherwise
     */
  }, {
    key: "getMetadataDescription",
    value:
    /**
     * Fill suggestion list for metadata description
     *
     * @param {array} suggestions the list of suggestions
     *
     * @returns {boolean} true - is metadata description, fasle - otherwise
     */
    function getMetadataDescription(suggestions) {
      if (this.lastRawExpression == 'метаданные' || this.lastRawExpression == 'metadata') {
        var exp_arr = this.getRawExpressioArray();
        if (exp_arr.length <= 3 || exp_arr[exp_arr.length - 4] != '.') {
          for (var _i4 = 0, _Object$entries4 = Object.entries(bslMetadata); _i4 < _Object$entries4.length; _i4++) {
            var _Object$entries4$_i = _slicedToArray(_Object$entries4[_i4], 2),
              key = _Object$entries4$_i[0],
              value = _Object$entries4$_i[1];
            if (this.objectHasProperties(value, 'metadata')) {
              var _command = {
                id: 'vs.editor.ICodeEditor:1:saveref',
                arguments: [{
                  "name": value[this.nameField],
                  "data": {
                    "ref": key + '.metadata',
                    "sig": null
                  }
                }]
              };
              suggestions.push({
                label: value[this.nameField],
                kind: monaco.languages.CompletionItemKind.Function,
                insertText: value[this.nameField],
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                command: _command
              });
            }
          }
          var label = engLang ? 'ObjectProperties' : 'СвойстваОбъектов';
          var command = {
            id: 'vs.editor.ICodeEditor:1:saveref',
            arguments: [{
              "name": label,
              "data": {
                "ref": 'metadataObjectEnumeratedProperties'
              }
            }]
          };
          suggestions.push({
            label: label,
            kind: monaco.languages.CompletionItemKind.Function,
            insertText: label,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            command: command
          });
          return true;
        }
      }
      return false;
    }

    /**
     * Gets the list of methods owned by object
     * and fills the suggestions by it
     * 
     * @param {array} suggestions the list of suggestions
     * @param {object} obj object from BSL-JSON dictionary
     * @param {sting} methodsName the name of node (objMethods, refMethods)
     */
  }, {
    key: "getMetadataMethods",
    value: function getMetadataMethods(suggestions, obj, methodsName, metadataKey, medatadaName) {
      if (obj.hasOwnProperty(methodsName)) {
        var signatures = [];
        for (var _i5 = 0, _Object$entries5 = Object.entries(obj[methodsName]); _i5 < _Object$entries5.length; _i5++) {
          var _Object$entries5$_i = _slicedToArray(_Object$entries5[_i5], 2),
            mkey = _Object$entries5$_i[0],
            mvalue = _Object$entries5$_i[1];
          var command = null;
          var postfix = '';
          var post_action = null;
          signatures = this.getMethodsSignature(mvalue);
          if (signatures.length) {
            postfix = '(';
            post_action = 'editor.action.triggerParameterHints';
          }
          if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
          var ref = null;
          if (mvalue.hasOwnProperty('ref')) ref = mvalue.ref;
          if (ref && ref.indexOf(':') != -1) {
            if (metadataKey && medatadaName) {
              if (ref.indexOf(':metadata') != -1) ref = metadataKey + '.metadata.' + medatadaName;else if (ref.indexOf(':obj') != -1) ref = metadataKey + '.' + medatadaName + '.obj';else ref = metadataKey + '.' + medatadaName + '.ref';
            }
          }
          if (ref || signatures.length) {
            // If the attribute contains a ref, we need to run the command to save the position of ref
            command = {
              id: 'vs.editor.ICodeEditor:1:saveref',
              arguments: [{
                "name": mvalue[this.nameField],
                "data": {
                  "ref": ref,
                  "sig": signatures
                },
                "post_action": post_action
              }]
            };
          }
          suggestions.push({
            label: mvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind.Function,
            insertText: mvalue.name + postfix,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: mvalue.description,
            command: command
          });
        }
        if (methodsName == 'objMethods' && this.objectHasProperties(obj, 'items', medatadaName, 'registerRecords')) {
          var recName = obj.items[medatadaName].registerRecords[this.nameField];
          var list = [];
          obj.items[medatadaName].registerRecords.registers.forEach(function (regName) {
            list.push({
              name: regName.split('.')[1],
              ref: regName,
              kind: monaco.languages.CompletionItemKind.Function
            });
          });
          var _command2 = {
            id: 'vs.editor.ICodeEditor:1:saveref',
            arguments: [{
              "name": recName,
              "data": {
                "list": list
              }
            }]
          };
          suggestions.push({
            label: recName,
            kind: monaco.languages.CompletionItemKind.Function,
            insertText: recName,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            command: _command2
          });
        }
      }
    }

    /**
     * Gets the list of commmon properties owned by object
     * and fills the suggestions by it
     * 
     * @param {array} suggestions the list of suggestions
     * @param {object} obj object from BSL-JSON dictionary
     */
  }, {
    key: "getMetadataCommmonObjectProperties",
    value: function getMetadataCommmonObjectProperties(suggestions, obj) {
      if (obj.hasOwnProperty('objProperties')) {
        var signatures = [];
        for (var _i6 = 0, _Object$entries6 = Object.entries(obj.objProperties); _i6 < _Object$entries6.length; _i6++) {
          var _Object$entries6$_i = _slicedToArray(_Object$entries6[_i6], 2),
            mkey = _Object$entries6$_i[0],
            mvalue = _Object$entries6$_i[1];
          var command = null;
          if (mvalue.hasOwnProperty('ref')) command = {
            id: 'vs.editor.ICodeEditor:1:saveref',
            arguments: [{
              "name": mvalue[this.nameField],
              "data": {
                "ref": mvalue.ref,
                "sig": null
              }
            }]
          };
          suggestions.push({
            label: mvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind.Field,
            insertText: mvalue.name,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: mvalue.description,
            command: command
          });
        }
      }
    }

    /**
     * Fills suggestions from saved list
     * 
     * @param {array} suggestions the list of suggestions
     * @param {string} wordRef reference string like classes.HTTPОтвет
     */
  }, {
    key: "getListSuggestions",
    value: function getListSuggestions(suggestions, wordContext) {
      if (wordContext && wordContext.list) {
        wordContext.list.forEach(function (listItem) {
          var command = null;
          if (listItem.hasOwnProperty('command')) command = listItem.command;else if (listItem.hasOwnProperty('ref')) command = {
            id: 'vs.editor.ICodeEditor:1:saveref',
            arguments: [{
              "name": listItem.name,
              "data": {
                "ref": listItem.ref,
                "sig": null
              }
            }]
          };
          var name = listItem.hasOwnProperty('name') ? listItem.name : listItem.label;
          suggestions.push({
            label: name,
            kind: listItem.kind,
            insertText: name,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            command: command
          });
        });
      }
    }

    /**
     * Fills suggestions from systemEnum
     * 
     * @param {array} suggestions the list of suggestions
     * @param {object} obj object from BSL-JSON dictionary
     */
  }, {
    key: "getSystemEnumSuggestions",
    value: function getSystemEnumSuggestions(suggestions, obj) {
      if (obj.hasOwnProperty('values')) {
        for (var _i7 = 0, _Object$entries7 = Object.entries(obj.values); _i7 < _Object$entries7.length; _i7++) {
          var _Object$entries7$_i = _slicedToArray(_Object$entries7[_i7], 2),
            pkey = _Object$entries7$_i[0],
            pvalue = _Object$entries7$_i[1];
          var command = null;
          if (pvalue.hasOwnProperty('ref')) command = {
            id: 'vs.editor.ICodeEditor:1:saveref',
            arguments: [{
              "name": pvalue[this.nameField],
              "data": {
                "ref": pvalue.ref,
                "sig": null
              }
            }]
          };
          suggestions.push({
            label: pvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind.Field,
            insertText: pvalue[this.nameField],
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: pvalue.description,
            documentation: '',
            command: command
          });
        }
      }
    }

    /**
     * Fills suggestions for element of bslGlobals
     * 
     * @param {array} suggestions the list of suggestions
     * @param {string} globalObject name of global object
     */
  }, {
    key: "getGlobalObjectSuggestions",
    value: function getGlobalObjectSuggestions(suggestions, globalObject) {
      if (bslGlobals.hasOwnProperty(globalObject)) {
        for (var _i8 = 0, _Object$entries8 = Object.entries(bslGlobals[globalObject]); _i8 < _Object$entries8.length; _i8++) {
          var _Object$entries8$_i = _slicedToArray(_Object$entries8[_i8], 2),
            key = _Object$entries8$_i[0],
            value = _Object$entries8$_i[1];
          if (value.hasOwnProperty('ref')) {
            var refArray = value.ref.split('.');
            if (bslHelper.objectHasPropertiesFromArray(bslGlobals, refArray)) {
              var refItem = bslHelper.getObjectByPath(bslGlobals, refArray);
              var command = {
                id: 'vs.editor.ICodeEditor:1:saveref',
                arguments: [{
                  "name": refItem[this.nameField],
                  "data": {
                    "ref": value.ref,
                    "sig": null
                  }
                }]
              };
              suggestions.push({
                label: refItem[this.nameField],
                kind: monaco.languages.CompletionItemKind.Field,
                insertText: refItem[this.nameField],
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                detail: refItem.description,
                documentation: '',
                command: command
              });
            }
          }
        }
      }
    }

    /**
     * Fills the suggestions for reference-type object
     * 
     * @param {array} suggestions the list of suggestions
     * @param {string} wordRef reference string like classes.HTTPОтвет
     */
  }, {
    key: "getRefSuggestions",
    value: function getRefSuggestions(suggestions, wordContext) {
      if (wordContext && wordContext.ref) {
        var arrRefs = wordContext.ref.split(',');
        var parentRef = wordContext.parent_ref;
        var required_metadata = [];
        for (var i = 0; i < arrRefs.length; i++) {
          var refArray = arrRefs[i].trim().split('.');
          if (refArray.length == 1) {
            this.getGlobalObjectSuggestions(suggestions, refArray[0]);
          } else if (refArray.length >= 2) {
            var itemName = refArray[0];
            var subItemName = refArray[1];
            var isObject = refArray.length == 3 && refArray[2] == 'obj';
            if (itemName == 'classes' || itemName == 'types') {
              if (this.objectHasProperties(bslGlobals, itemName, subItemName)) {
                this.getClassSuggestions(suggestions, bslGlobals[itemName][subItemName]);
              }
            } else if (itemName == 'systemEnum') {
              if (this.objectHasProperties(bslGlobals, itemName, subItemName)) {
                this.getSystemEnumSuggestions(suggestions, bslGlobals[itemName][subItemName]);
              }
            } else if (subItemName == 'metadata' && this.objectHasProperties(bslMetadata, itemName, 'metadata')) {
              if (refArray.length == 2) this.fillSuggestionsForMetadataItems(suggestions, bslMetadata[itemName], itemName, wordContext.ref);else if (refArray.length == 3) {
                var item = this.getMetadataItemByName(bslMetadata, itemName, refArray[2]);
                this.getItemMedatadaSuggestions(suggestions, item, bslMetadata[itemName]['metadata']);
              }
            } else if (itemName == 'universalObjects' && this.objectHasProperties(bslGlobals, itemName, subItemName)) {
              this.getUniversalObjectSuggestions(suggestions, bslGlobals[itemName][subItemName], parentRef);
            } else if (itemName == 'metadataObjectCollection' && this.objectHasProperties(bslGlobals, itemName, subItemName)) {
              this.getUniversalObjectSuggestions(suggestions, bslGlobals[itemName][subItemName], parentRef);
            } else {
              if (isQueryMode() || isDCSMode()) {
                if (this.objectHasProperties(bslMetadata, itemName, 'items', subItemName, 'properties')) {
                  this.fillSuggestionsForMetadataItem(suggestions, bslMetadata[itemName].items[subItemName], itemName, subItemName);
                  var module_type = isObject ? 'object' : 'manager';
                  if (!this.objectHasProperties(bslMetadata, itemName, 'items', subItemName, module_type)) required_metadata.push('module.' + module_type + '.' + window.bslMetadata[itemName].name + '.' + subItemName);
                } else if (this.objectHasProperties(bslMetadata, itemName, 'items', subItemName)) required_metadata.push(window.bslMetadata[itemName].name + '.' + subItemName);else if (this.objectHasProperties(bslMetadata, itemName, 'items')) required_metadata.push(window.bslMetadata[itemName].name);
              } else {
                var tabIndex = refArray.indexOf('tabulars');
                var tabName = 0 < tabIndex ? refArray[3] : '';
                var _isObject = 0 < refArray.indexOf('obj');
                var methodsName = _isObject ? 'objMethods' : 'refMethods';
                if (this.objectHasProperties(bslMetadata, itemName, 'items', subItemName, 'properties')) {
                  var _module_type = _isObject ? 'object' : 'manager';
                  if (tabName) {
                    if (this.objectHasProperties(bslMetadata, itemName, 'items', subItemName, 'tabulars', tabName)) {
                      var tabObject = bslMetadata[itemName].items[subItemName].tabulars[tabName];
                      this.fillSuggestionsForMetadataItem(suggestions, tabObject, itemName, subItemName);
                    } else {
                      required_metadata.push(window.bslMetadata[itemName].name + '.' + subItemName + '.tabulars.' + tabName);
                    }
                  } else {
                    if (!this.objectHasProperties(bslMetadata, itemName, 'items', subItemName, _module_type)) required_metadata.push('module.' + _module_type + '.' + window.bslMetadata[itemName].name + '.' + subItemName);
                    this.fillSuggestionsForMetadataItem(suggestions, bslMetadata[itemName].items[subItemName], itemName, subItemName);
                    this.getMetadataMethods(suggestions, bslMetadata[itemName], methodsName, itemName, subItemName);
                    if (_isObject) {
                      this.getMetadataCommmonObjectProperties(suggestions, bslMetadata[itemName]);
                      this.getMetadataGeneralMethodCompletionByType(bslMetadata[itemName].items[subItemName], 'object', suggestions, 'Method');
                    }
                  }
                } else if (this.objectHasProperties(bslMetadata, itemName, 'items', subItemName)) required_metadata.push(window.bslMetadata[itemName].name + '.' + subItemName);else if (this.objectHasProperties(bslMetadata, itemName, 'items')) required_metadata.push(window.bslMetadata[itemName].name);
              }
            }
          }
        }
        if (required_metadata.length) {
          required_metadata = required_metadata.filter(function (v, i, s) {
            return s.indexOf(v) === i;
          });
          requestMetadata(required_metadata.toString());
        }
        if (1 < arrRefs.length) this.deleteSuggesstionsDuplicate(suggestions);
      }
      this.getListSuggestions(suggestions, wordContext);
    }

    /**
     * Fills the suggestions for reference-type object
     * if a reference was found in the previous position
     * 
     * @param {array} suggestions the list of suggestions
     */
  }, {
    key: "getRefCompletionFromPosition",
    value: function getRefCompletionFromPosition(suggestions, currentPosition, allowLookBehind) {
      var wordContext = null;
      var match = Finder.findPreviousMatch(this.model, '(?:\\.|\\[\\d+\\])', currentPosition);
      if (match) {
        var position = new monaco.Position(match.range.startLineNumber, match.range.startColumn);
        if (position.lineNumber = currentPosition.lineNumber) {
          var lineContextData = contextData.get(position.lineNumber);
          if (lineContextData) {
            var word = this.model.getWordUntilPosition(position).word;
            if (word) {
              wordContext = lineContextData.get(word.toLowerCase());
              this.getRefSuggestions(suggestions, wordContext);
            } else if (this.lastOperator == ')') {
              wordContext = lineContextData.get(this.lastRawExpression);
              this.getRefSuggestions(suggestions, wordContext);
            } else {
              var var_match = Finder.findPreviousMatch(this.model, this.lastRawExpression + '\\[\\d+\\]', position, false);
              if (var_match && var_match.range.startLineNumber == position.lineNumber) {
                var get_name = engLang ? 'get' : 'получить';
                wordContext = lineContextData.get(get_name);
                this.getRefSuggestions(suggestions, wordContext);
              }
            }
          }
          if (!suggestions.length && allowLookBehind) {
            // So we have to use 2 rexep to detect last function`s (field`s) reference
            match = Finder.findPreviousMatch(this.model, this.lastRawExpression + '\\s*=\\s*.*', currentPosition);
            if (match) {
              position = new monaco.Position(match.range.endLineNumber, match.range.endColumn);
              match = Finder.findPreviousMatch(this.model, '\\.([^.]*?)\\s?(?:;|\\()', position);
              if (!match) match = Finder.findPreviousMatch(this.model, "([a-zA-Z0-9\u0410-\u044F_]+)\\(", position);
              if (match) {
                lineContextData = contextData.get(match.range.startLineNumber);
                if (lineContextData) {
                  var expression = match.matches[match.matches.length - 1].toLowerCase();
                  var index_read = /(.+?)(\[\d+\])/.exec(expression);
                  if (index_read) expression = engLang ? 'get' : 'получить';
                  wordContext = lineContextData.get(expression);
                  this.getRefSuggestions(suggestions, wordContext);
                }
              }
            }
          }
        }
      }
      return wordContext;
    }

    /**
     * Fills the suggestions for reference-type object
     * if a reference was found in the previous position
     * 
     * @param {array} suggestions the list of suggestions
     */
  }, {
    key: "getRefCompletion",
    value: function getRefCompletion(suggestions) {
      this.getRefCompletionFromPosition(suggestions, this.position, true);
    }

    /**
     * Fills array of completion for language keywords, classes, global functions,
     * global variables and system enumarations
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getCustomObjectsCompletion",
    value: function getCustomObjectsCompletion(suggestions, data, kind) {
      var objName = this.getLastNExpression(2);
      var word = this.lastRawExpression;
      if (this.getLastCharacter() == '.' && objName) {
        for (var _i9 = 0, _Object$entries9 = Object.entries(data); _i9 < _Object$entries9.length; _i9++) {
          var _Object$entries9$_i = _slicedToArray(_Object$entries9[_i9], 2),
            key = _Object$entries9$_i[0],
            value = _Object$entries9$_i[1];
          for (var _i0 = 0, _Object$entries0 = Object.entries(value); _i0 < _Object$entries0.length; _i0++) {
            var _Object$entries0$_i = _slicedToArray(_Object$entries0[_i0], 2),
              ikey = _Object$entries0$_i[0],
              ivalue = _Object$entries0$_i[1];
            if (ikey.toLowerCase() == objName) {
              this.fillSuggestionsForMetadataItem(suggestions, ivalue, key, ikey);
              this.getMetadataMethods(suggestions, ivalue, 'methods', null, null);
              if (ivalue.hasOwnProperty('ref')) this.getRefSuggestions(suggestions, ivalue);
            }
          }
        }
      } else if (word) {
        for (var _i1 = 0, _Object$entries1 = Object.entries(data); _i1 < _Object$entries1.length; _i1++) {
          var _Object$entries1$_i = _slicedToArray(_Object$entries1[_i1], 2),
            _key = _Object$entries1$_i[0],
            _value = _Object$entries1$_i[1];
          for (var _i10 = 0, _Object$entries10 = Object.entries(_value); _i10 < _Object$entries10.length; _i10++) {
            var _Object$entries10$_i = _slicedToArray(_Object$entries10[_i10], 2),
              _ikey = _Object$entries10$_i[0],
              _ivalue = _Object$entries10$_i[1];
            if (_ikey.toLowerCase().startsWith(word)) {
              var insertText = _ikey;
              if (word == '&') insertText = insertText.replace('&', '');
              suggestions.push({
                label: _ikey,
                kind: kind,
                insertText: insertText,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                detail: _ivalue.detail,
                documentation: _ivalue.description
              });
            }
          }
        }
      }
    }

    /**
     * Fills the suggestions for universal objects
     * like Tabulas Sections
     * 
     * @param {array} suggestions the list of suggestions
     * @param {object} obj universal object
     * @param {string}  parentRef ref to parent like catalogs.Товары.tabulars.ДополнительныеРеквизиты
     */
  }, {
    key: "getUniversalObjectSuggestions",
    value: function getUniversalObjectSuggestions(suggestions, obj, parentRef) {
      if (obj.hasOwnProperty('methods')) {
        for (var _i11 = 0, _Object$entries11 = Object.entries(obj.methods); _i11 < _Object$entries11.length; _i11++) {
          var _Object$entries11$_i = _slicedToArray(_Object$entries11[_i11], 2),
            mkey = _Object$entries11$_i[0],
            mvalue = _Object$entries11$_i[1];
          var description = mvalue.hasOwnProperty('returns') ? mvalue.returns : '';
          var signatures = this.getMethodsSignature(mvalue);
          var command = null;
          var postfix = '';
          var post_action = null;
          if (signatures.length) {
            postfix = '(';
            post_action = 'editor.action.triggerParameterHints';
          }
          if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
          var ref = null;
          if (mvalue.hasOwnProperty('ref')) ref = mvalue.ref.replace('parent', parentRef);
          if (ref || signatures.length) {
            // If the attribute contains a ref, we need to run the command to save the position of ref
            command = {
              id: 'vs.editor.ICodeEditor:1:saveref',
              arguments: [{
                "name": mvalue[this.nameField],
                "data": {
                  "ref": ref,
                  "sig": signatures
                },
                "post_action": post_action
              }]
            };
          }
          suggestions.push({
            label: mvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind.Method,
            insertText: mvalue[this.nameField] + postfix,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: mvalue.description,
            documentation: description,
            command: command
          });
        }
      }
      if (obj.hasOwnProperty('properties')) {
        for (var _i12 = 0, _Object$entries12 = Object.entries(obj.properties); _i12 < _Object$entries12.length; _i12++) {
          var _Object$entries12$_i = _slicedToArray(_Object$entries12[_i12], 2),
            pkey = _Object$entries12$_i[0],
            pvalue = _Object$entries12$_i[1];
          var _command3 = null;
          if (pvalue.hasOwnProperty('ref')) _command3 = {
            id: 'vs.editor.ICodeEditor:1:saveref',
            arguments: [{
              "name": pvalue[this.nameField],
              "data": {
                "ref": pvalue.ref,
                "sig": null
              }
            }]
          };
          suggestions.push({
            label: pvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind.Field,
            insertText: pvalue[this.nameField],
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: pvalue.description,
            documentation: '',
            command: _command3
          });
        }
      }
    }

    /**
     * Fills suggestions for metadata of item	 
     * 
     * @param {array} suggestions the list of suggestions
     * @param {object} item like catalog.Товары
     * @param {object} metadata object with metadata properties
     */
  }, {
    key: "getItemMedatadaSuggestions",
    value: function getItemMedatadaSuggestions(suggestions, item, metadata) {
      if (metadata.hasOwnProperty('methods')) {
        for (var _i13 = 0, _Object$entries13 = Object.entries(metadata.methods); _i13 < _Object$entries13.length; _i13++) {
          var _Object$entries13$_i = _slicedToArray(_Object$entries13[_i13], 2),
            mkey = _Object$entries13$_i[0],
            mvalue = _Object$entries13$_i[1];
          var description = mvalue.hasOwnProperty('returns') ? mvalue.returns : '';
          var signatures = this.getMethodsSignature(mvalue);
          var command = null;
          var postfix = '';
          var post_action = null;
          if (signatures.length) {
            postfix = '(';
            post_action = 'editor.action.triggerParameterHints';
          }
          if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
          var ref = null;
          if (mvalue.hasOwnProperty('ref')) ref = mvalue.ref;
          if (ref || signatures.length) {
            // If the attribute contains a ref, we need to run the command to save the position of ref
            command = {
              id: 'vs.editor.ICodeEditor:1:saveref',
              arguments: [{
                "name": mvalue[this.nameField],
                "data": {
                  "ref": ref,
                  "sig": signatures
                },
                "post_action": post_action
              }]
            };
          }
          suggestions.push({
            label: mvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind.Method,
            insertText: mvalue[this.nameField] + postfix,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: mvalue.description,
            documentation: description,
            command: command
          });
        }
      }
      if (metadata.hasOwnProperty('properties')) {
        for (var _i14 = 0, _Object$entries14 = Object.entries(metadata.properties); _i14 < _Object$entries14.length; _i14++) {
          var _Object$entries14$_i = _slicedToArray(_Object$entries14[_i14], 2),
            pkey = _Object$entries14$_i[0],
            pvalue = _Object$entries14$_i[1];
          var _command4 = null;
          var _ref = null;
          var list = [];
          if (pvalue.hasOwnProperty('ref')) _ref = pvalue.ref;
          if (pvalue.hasOwnProperty('list') && item) {
            var list_name = pvalue.list;
            var type = pvalue.hasOwnProperty('type') ? pvalue.type : '';
            if (item.child.hasOwnProperty(list_name)) {
              for (var _i15 = 0, _Object$entries15 = Object.entries(item.child[list_name]); _i15 < _Object$entries15.length; _i15++) {
                var _Object$entries15$_i = _slicedToArray(_Object$entries15[_i15], 2),
                  lkey = _Object$entries15$_i[0],
                  lvalue = _Object$entries15$_i[1];
                list.push({
                  name: lkey,
                  ref: type,
                  kind: monaco.languages.CompletionItemKind.Field
                });
              }
              ;
            }
          }
          if (_ref || list) {
            _command4 = {
              id: 'vs.editor.ICodeEditor:1:saveref',
              arguments: [{
                "name": pvalue[this.nameField],
                "data": {
                  "ref": _ref,
                  "sig": null,
                  "list": list
                }
              }]
            };
          }
          suggestions.push({
            label: pvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind.Field,
            insertText: pvalue[this.nameField],
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: pvalue.description,
            documentation: '',
            command: _command4
          });
        }
      }
    }

    /**
     * Fills the suggestions for objects from bslGlobals 
     * like classes or types
     * 
     * @param {array} suggestions the list of suggestions
     * @param {object} obj object from BSL-JSON dictionary
     */
  }, {
    key: "getClassSuggestions",
    value: function getClassSuggestions(suggestions, obj) {
      if (obj.hasOwnProperty('methods')) {
        for (var _i16 = 0, _Object$entries16 = Object.entries(obj.methods); _i16 < _Object$entries16.length; _i16++) {
          var _Object$entries16$_i = _slicedToArray(_Object$entries16[_i16], 2),
            mkey = _Object$entries16$_i[0],
            mvalue = _Object$entries16$_i[1];
          var description = mvalue.hasOwnProperty('returns') ? mvalue.returns : '';
          var signatures = this.getMethodsSignature(mvalue);
          var command = null;
          var postfix = '';
          var post_action = null;
          if (signatures.length) {
            postfix = '(';
            post_action = 'editor.action.triggerParameterHints';
          }
          if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
          var ref = null;
          if (mvalue.hasOwnProperty('ref')) ref = mvalue.ref;
          if (ref || signatures.length) {
            // If the attribute contains a ref, we need to run the command to save the position of ref
            command = {
              id: 'vs.editor.ICodeEditor:1:saveref',
              arguments: [{
                "name": mvalue[this.nameField],
                "data": {
                  "ref": ref,
                  "sig": signatures
                },
                "post_action": post_action
              }]
            };
          }
          suggestions.push({
            label: mvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind.Method,
            insertText: mvalue[this.nameField] + postfix,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: mvalue.description,
            documentation: description,
            command: command
          });
        }
      }
      if (obj.hasOwnProperty('properties')) {
        for (var _i17 = 0, _Object$entries17 = Object.entries(obj.properties); _i17 < _Object$entries17.length; _i17++) {
          var _Object$entries17$_i = _slicedToArray(_Object$entries17[_i17], 2),
            pkey = _Object$entries17$_i[0],
            pvalue = _Object$entries17$_i[1];
          var _command5 = null;
          if (pvalue.hasOwnProperty('ref')) _command5 = {
            id: 'vs.editor.ICodeEditor:1:saveref',
            arguments: [{
              "name": pvalue[this.nameField],
              "data": {
                "ref": pvalue.ref,
                "sig": null
              }
            }]
          };
          suggestions.push({
            label: pvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind.Field,
            insertText: pvalue[this.nameField],
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: pvalue.description,
            documentation: '',
            command: _command5
          });
        }
      }
    }

    /**
     * Fills array of completion for class methods, properties and
     * system enumarations
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     * @param {string} className name of class
     */
  }, {
    key: "getClassCompletionByName",
    value: function getClassCompletionByName(suggestions, data, className) {
      var classExists = false;
      if (className) {
        for (var _i18 = 0, _Object$entries18 = Object.entries(data); _i18 < _Object$entries18.length; _i18++) {
          var _Object$entries18$_i = _slicedToArray(_Object$entries18[_i18], 2),
            key = _Object$entries18$_i[0],
            value = _Object$entries18$_i[1];
          if (value[this.nameField].toLowerCase() == className) {
            classExists = true;
            var values = [];
            this.getClassSuggestions(suggestions, value);
            if (value.hasOwnProperty('values')) {
              for (var _i19 = 0, _Object$entries19 = Object.entries(value.values); _i19 < _Object$entries19.length; _i19++) {
                var _Object$entries19$_i = _slicedToArray(_Object$entries19[_i19], 2),
                  vkey = _Object$entries19$_i[0],
                  vvalue = _Object$entries19$_i[1];
                suggestions.push({
                  label: vvalue[this.nameField],
                  kind: monaco.languages.CompletionItemKind.Field,
                  insertText: vvalue[this.nameField],
                  insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  detail: vvalue.description,
                  documentation: '',
                  command: null
                });
              }
            }
          }
        }
      }
      return classExists;
    }

    /**
     * Fills array of completion for class names	 
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary	 
     */
  }, {
    key: "getClassNamesCompletion",
    value: function getClassNamesCompletion(suggestions, data) {
      var emptyString = this.textBeforePosition.slice(0, -1).trim() === '';
      if (!emptyString) {
        for (var _i20 = 0, _Object$entries20 = Object.entries(data); _i20 < _Object$entries20.length; _i20++) {
          var _Object$entries20$_i = _slicedToArray(_Object$entries20[_i20], 2),
            key = _Object$entries20$_i[0],
            value = _Object$entries20$_i[1];
          var postfix = '';
          var signatures = this.getConstructSignature(value);
          if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
          suggestions.push({
            label: value[this.nameField],
            kind: monaco.languages.CompletionItemKind.Constructor,
            insertText: value[this.nameField] + postfix,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: value.description
          });
        }
      }
    }

    /**
     * Fills array of completion for class methods, properties and
     * system enumarations
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     * @param {boolean} onlyQuickAccess allow include in suggestions only elements with special property
     */
  }, {
    key: "getClassCompletion",
    value: function getClassCompletion(suggestions, data, onlyQuickAccess) {
      var classExists = false;
      var className = '';
      var exp = this.lastRawExpression;
      if (exp) {
        var match = Finder.findPreviousMatch(this.model, exp + "\\s*=\\s*(?:new|\u043D\u043E\u0432\u044B\u0439)\\s+([a-zA-Z\u0410-\u044F_]*)+[(;]", this.position);
        if (match) {
          className = match.matches[match.matches.length - 1];
          className = className ? className.toLowerCase() : '';
        } else {
          if (!this.lastExpressionHasSeparatedParams()) className = exp;
        }
        if (onlyQuickAccess && (className == 'new' || className == 'новый')) {
          this.getClassNamesCompletion(suggestions, data, true);
        } else {
          classExists = this.getClassCompletionByName(suggestions, data, className);
          if (!classExists) {
            var unclosed = this.unclosedString(this.textBeforePosition);
            var regex = null;
            if (unclosed.string) regex = /(.+?)(?:\.(.*?))?\.?(?:\.(.*?))?\(?$/.exec(unclosed.string.slice(1));else regex = /(.+?)(?:\.(.*?))?\.?(?:\.(.*?))?\(?$/.exec(this.lastExpression);
            className = regex && 1 < regex.length ? regex[1] : '';
            if (!this.lastOperator && !this.hasWhitespace) classExists = this.getClassCompletionByName(suggestions, data, className);
          }
        }
      }
      return classExists;
    }

    /**
     * Fills array of completion for external data sources
     * 
     * @param {object} parent parent of metadata object from BSL-JSON dictionary 
     * @param {object} object metadata object from BSL-JSON dictionary
     * @param {array} suggestions array of completion for object	 
     */
  }, {
    key: "fillSuggestionsForExternalDataSources",
    value: function fillSuggestionsForExternalDataSources(parent, object, suggestions) {
      if (object.hasOwnProperty('tables')) {
        suggestions.push({
          label: parent[this.nameField + '_tables'],
          kind: monaco.languages.CompletionItemKind.Field,
          insertText: parent[this.nameField + '_tables'],
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
        });
        suggestions.push({
          label: parent[this.nameField + '_cubes'],
          kind: monaco.languages.CompletionItemKind.Field,
          insertText: parent[this.nameField + '_cubes'],
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
        });
      }
    }

    /**
       * Gets the list of methods owned by external data source
       * 
       * @param {array} suggestions the list of suggestions
       * @param {object} obj object from BSL-JSON dictionary
       * @param {sting} methodsName the name of node (objMethods, refMethods)
     * @param {sting} dataType the type of table (ObjectData, NonobjectData)
       */
  }, {
    key: "getExternalDataSourcesMethods",
    value: function getExternalDataSourcesMethods(suggestions, obj, methodsName, dataType) {
      if (obj.hasOwnProperty(methodsName)) {
        var signatures = [];
        for (var _i21 = 0, _Object$entries21 = Object.entries(obj[methodsName]); _i21 < _Object$entries21.length; _i21++) {
          var _Object$entries21$_i = _slicedToArray(_Object$entries21[_i21], 2),
            mkey = _Object$entries21$_i[0],
            mvalue = _Object$entries21$_i[1];
          if (!dataType || !mvalue.hasOwnProperty('tableDataType') || mvalue.tableDataType == dataType) {
            var command = null;
            var postfix = '';
            var post_action = null;
            signatures = this.getMethodsSignature(mvalue);
            if (signatures.length) {
              postfix = '(';
              post_action = 'editor.action.triggerParameterHints';
            }
            if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
            var ref = null;
            if (mvalue.hasOwnProperty('ref')) ref = mvalue.ref;
            if (ref || signatures.length) {
              // If the attribute contains a ref, we need to run the command to save the position of ref
              command = {
                id: 'vs.editor.ICodeEditor:1:saveref',
                arguments: [{
                  "name": mvalue[this.nameField],
                  "data": {
                    "ref": ref,
                    "sig": signatures
                  },
                  "post_action": post_action
                }]
              };
            }
            suggestions.push({
              label: mvalue[this.nameField],
              kind: monaco.languages.CompletionItemKind.Function,
              insertText: mvalue.name + postfix,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: mvalue.description,
              command: command
            });
          }
        }
      }
    }

    /**
     * Gets the list of tables and cubes owned by external data source 
     * 
     * @param {string} metadataName metadata item type
     * @param {string} metadataItem metadata item name
     * @param {string} metadataObject metadata item object
     * @param {array} suggestions array of completion for object	 
     */
  }, {
    key: "getExternalDataSourcesCompletion",
    value: function getExternalDataSourcesCompletion(metadataName, metadataItem, metadataObject, suggestions) {
      if (bslMetadata.hasOwnProperty('externalDataSources') && bslMetadata.externalDataSources.hasOwnProperty('items') && bslMetadata.externalDataSources[this.nameField].toLowerCase() == metadataName) {
        for (var _i22 = 0, _Object$entries22 = Object.entries(bslMetadata.externalDataSources.items); _i22 < _Object$entries22.length; _i22++) {
          var _Object$entries22$_i = _slicedToArray(_Object$entries22[_i22], 2),
            key = _Object$entries22$_i[0],
            value = _Object$entries22$_i[1];
          var objects_array = metadataObject.split('.').filter(function (e) {
            return e;
          });
          var field_name = objects_array[0];
          var item_name = 1 < objects_array.length ? objects_array[1] : '';
          var methods_name = '';
          if (key.toLowerCase() == metadataItem) {
            var item_node = null;
            if (bslMetadata.externalDataSources[this.nameField + '_tables'].toLowerCase() == field_name) {
              item_node = value.tables;
              methods_name = 'tablesMethods';
            } else if (bslMetadata.externalDataSources.cubes[this.nameField + '_cubes'].toLowerCase() == field_name) {
              item_node = value.cubes;
              methods_name = 'cubesMethods';
            }
            if (item_node) {
              for (var _i23 = 0, _Object$entries23 = Object.entries(item_node.items); _i23 < _Object$entries23.length; _i23++) {
                var _Object$entries23$_i = _slicedToArray(_Object$entries23[_i23], 2),
                  ikey = _Object$entries23$_i[0],
                  ivalue = _Object$entries23$_i[1];
                if (item_name) {
                  if (ikey.toLowerCase() == item_name.toLowerCase()) {
                    var data_type = ivalue.hasOwnProperty('tableDataType') ? ivalue.tableDataType : '';
                    this.getExternalDataSourcesMethods(suggestions, bslMetadata.externalDataSources, methods_name, data_type);
                  }
                } else {
                  suggestions.push({
                    label: ikey,
                    kind: monaco.languages.CompletionItemKind.Unit,
                    insertText: ikey,
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                  });
                }
              }
            }
          }
        }
      }
    }

    /**
     * Gets the list of tabulars owned by object
     * (Catalog, Document, etc) and fills the suggestions by it
     * 
     * @param {array} suggestions the list of suggestions
     * @param {object} tabulars object with tabulars description
     */
  }, {
    key: "fillSuggestionsForItemTabulars",
    value: function fillSuggestionsForItemTabulars(suggestions, tabulars, metadataName, metadataItem) {
      for (var _i24 = 0, _Object$entries24 = Object.entries(tabulars); _i24 < _Object$entries24.length; _i24++) {
        var _Object$entries24$_i = _slicedToArray(_Object$entries24[_i24], 2),
          key = _Object$entries24$_i[0],
          value = _Object$entries24$_i[1];
        var command = {
          id: 'vs.editor.ICodeEditor:1:saveref',
          arguments: [{
            'name': key,
            "data": {
              "ref": 'universalObjects.ТабличнаяЧасть',
              "parent_ref": metadataName + '.' + metadataItem + '.tabulars.' + key,
              "sig": null
            }
          }]
        };
        suggestions.push({
          label: key,
          kind: monaco.languages.CompletionItemKind.Unit,
          insertText: key,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          command: command
        });
      }
    }

    /**
     * Gets the list of properties (attributes) owned by object
     * (Catalog, Document, etc) and fills the suggestions by it
     * 
     * @param {array} suggestions the list of suggestions
     * @param {object} obj object from BSL-JSON dictionary
     */
  }, {
    key: "fillSuggestionsForMetadataItem",
    value: function fillSuggestionsForMetadataItem(suggestions, obj, metadataName, metadataItem) {
      var objects = [];
      var is_query = isQueryMode() || isDCSMode();
      if (obj.hasOwnProperty('properties')) objects.push(obj.properties);
      if (obj.hasOwnProperty('resources')) objects.push(obj.resources);
      if (obj.hasOwnProperty('tabulars') && !is_query) {
        this.fillSuggestionsForItemTabulars(suggestions, obj.tabulars, metadataName, metadataItem);
      }
      for (var idx = 0; idx < objects.length; idx++) {
        var metadataObj = objects[idx];
        for (var _i25 = 0, _Object$entries25 = Object.entries(metadataObj); _i25 < _Object$entries25.length; _i25++) {
          var _Object$entries25$_i = _slicedToArray(_Object$entries25[_i25], 2),
            pkey = _Object$entries25$_i[0],
            pvalue = _Object$entries25$_i[1];
          var postfix = '';
          if (pvalue.hasOwnProperty('postfix')) {
            postfix = pvalue.postfix;
          }
          var command = null;
          var ref = pvalue.hasOwnProperty('ref') ? pvalue.ref : null;
          var nestedSuggestions = [];
          var detail = pvalue;
          var description = '';
          if (pvalue.hasOwnProperty('detail')) detail = pvalue.detail;else if (pvalue.hasOwnProperty('name')) detail = pvalue.name;
          if (pvalue.hasOwnProperty('description')) description = pvalue.description;
          if (pvalue.hasOwnProperty('properties')) this.fillSuggestionsForMetadataItem(nestedSuggestions, pvalue, metadataName, metadataItem);
          if (pvalue.hasOwnProperty('methods')) this.getMetadataMethods(nestedSuggestions, pvalue, 'methods', null, null);
          if (ref || nestedSuggestions.length) {
            // If the attribute contains a ref, we need to run the command to save the position of ref
            command = {
              id: 'vs.editor.ICodeEditor:1:saveref',
              arguments: [{
                'name': pkey,
                "data": {
                  "ref": ref,
                  "sig": null,
                  "list": nestedSuggestions
                }
              }]
            };
          }
          if (_typeof(detail) == 'object') detail = '';
          suggestions.push({
            label: pkey,
            kind: monaco.languages.CompletionItemKind.Field,
            insertText: pkey + postfix,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: detail,
            documentation: description,
            command: command
          });
        }
      }
    }

    /**
     * Looks metadata's method by name in certain types of methods
     * like 'methods' (CatalogsManager, DocumentsManages),
     * 'objMethods' - methods belong to the object
     * 'refMethods' - methods belong to the ref
     * 
     * @param {object} metadataObj metadata objects from BSL-JSON dictionary
     * @param {string} metadataFunc name of method (func)
     * 
     * @returns {object} object of method or false
     */
  }, {
    key: "findMetadataMethodByName",
    value: function findMetadataMethodByName(metadataObj, methodsName, metadataFunc) {
      if (metadataObj.hasOwnProperty(methodsName)) {
        for (var _i26 = 0, _Object$entries26 = Object.entries(metadataObj[methodsName]); _i26 < _Object$entries26.length; _i26++) {
          var _Object$entries26$_i = _slicedToArray(_Object$entries26[_i26], 2),
            key = _Object$entries26$_i[0],
            value = _Object$entries26$_i[1];
          if (value[this.nameField].toLowerCase() == metadataFunc) {
            return value;
          }
        }
      }
      return false;
    }

    /**
     * Finds metadata's method by name
     * 
     * @param {object} metadataObj metadata objects from BSL-JSON dictionary
     * @param {string} metadataFunc name of method (func)
     * 
     * @returns {object} object of method or false
     */
  }, {
    key: "getMetadataMethodByName",
    value: function getMetadataMethodByName(metadataObj, metadataFunc) {
      var method = this.findMetadataMethodByName(metadataObj, 'methods', metadataFunc);
      if (!method) method = this.findMetadataMethodByName(metadataObj, 'objMethods', metadataFunc);
      if (!method) method = this.findMetadataMethodByName(metadataObj, 'refMethods', metadataFunc);
      return method;
    }

    /**
     * Fills array of completion for metadata subitem	like catalog of products
     * by it's full definition like Документ.АвансовыйОтчет.НайтиПоНомеру()
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     * @param {string} metadataName metadata item type
     * @param {string} metadataItem metadata item name
     * @param {string} metadataFunc metadata item method
     * 
     * @returns {object} object exists or not and object ref type
     */
  }, {
    key: "getMetadataItemCompletionFromFullDefinition",
    value: function getMetadataItemCompletionFromFullDefinition(suggestions, data, metadataName, metadataItem, metadataFunc) {
      var itemExists = false;
      var refType = '';
      for (var _i27 = 0, _Object$entries27 = Object.entries(data); _i27 < _Object$entries27.length; _i27++) {
        var _Object$entries27$_i = _slicedToArray(_Object$entries27[_i27], 2),
          key = _Object$entries27$_i[0],
          value = _Object$entries27$_i[1];
        if (value.hasOwnProperty(this.nameField)) {
          if (value[this.nameField].toLowerCase() == metadataName) {
            if (Object.keys(value.items).length) {
              for (var _i28 = 0, _Object$entries28 = Object.entries(value.items); _i28 < _Object$entries28.length; _i28++) {
                var _Object$entries28$_i = _slicedToArray(_Object$entries28[_i28], 2),
                  ikey = _Object$entries28$_i[0],
                  ivalue = _Object$entries28$_i[1];
                if (ikey.toLowerCase() == metadataItem) {
                  if (ivalue.hasOwnProperty('properties')) {
                    var methodDef = this.getMetadataMethodByName(value, metadataFunc);
                    var isObject = methodDef && methodDef.hasOwnProperty('ref') && methodDef.ref.indexOf(':obj') != -1;
                    var methodsName = isObject ? 'objMethods' : 'refMethods';
                    var module_type = isObject ? 'object' : 'manager';
                    if (!ivalue.hasOwnProperty(module_type)) requestMetadata('module.' + module_type + '.' + metadataName.toLowerCase() + '.' + metadataItem.toLowerCase());
                    itemExists = true;
                    this.fillSuggestionsForMetadataItem(suggestions, ivalue, key, ikey);
                    this.getMetadataMethods(suggestions, value, methodsName, key, ikey);
                    if (methodDef.hasOwnProperty('ref')) this.getRefSuggestions(suggestions, methodDef);
                    if (isObject) this.getMetadataCommmonObjectProperties(suggestions, value);
                    refType = key + '.' + ikey + (methodsName == 'objMethods' ? '.obj' : '');
                    if (isObject) this.getMetadataGeneralMethodCompletionByType(ivalue, 'object', suggestions, 'Method');
                  } else {
                    requestMetadata(metadataName.toLowerCase() + '.' + metadataItem.toLowerCase());
                  }
                }
              }
            } else {
              requestMetadata(metadataName.toLowerCase());
            }
          }
        }
      }
      return {
        itemExists: itemExists,
        refType: refType
      };
    }

    /**
     * Fills array of completion for metadata subitem	like catalog of products
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary	 
     */
  }, {
    key: "getMetadataItemCompletion",
    value: function getMetadataItemCompletion(suggestions, data) {
      var itemExists = false;
      var exp = this.lastRawExpression;
      if (exp) {
        var fullText = this.getFullTextBeforePosition();
        var regex = null;
        try {
          regex = new RegExp(exp + '\\s*=\\s*(.*)\\(.*\\);', 'gi');
          regex = regex.exec(fullText);
        } catch (e) {
          regex = null;
        }
        if (regex && 1 < regex.length) {
          regex = /(.+?)(?:\.(.*?))?\.?(?:\.(.*?))?\(?$/.exec(regex[1]);
          var metadataName = regex && 1 < regex.length ? regex[1] : '';
          var metadataItem = regex && 2 < regex.length ? regex[2] : '';
          var metadataFunc = regex && 3 < regex.length ? regex[3] : '';
          if (metadataName && metadataItem && metadataFunc) {
            var result = this.getMetadataItemCompletionFromFullDefinition(suggestions, data, metadataName, metadataItem, metadataFunc);
            itemExists = result.itemExists;
          }
        }
      }
      return itemExists;
    }

    /**
     * Fills array of completion for metadata general fuctions
     * by method type like 'method', 'manager'
     * 
     * @param {object} object metadata object from BSL-JSON dictionary
     * @param {string} typeOfMethods type of method
     * @param {array} suggestions array of completion for object
     * @param {string} kind of suggestions (CompletionItemKind)
     * @param {string} metadataRef ref to metadata object
     */
  }, {
    key: "getMetadataGeneralMethodCompletionByType",
    value: function getMetadataGeneralMethodCompletionByType(object, methodType, suggestions, kind, metadataRef) {
      if (object.hasOwnProperty(methodType)) {
        for (var _i29 = 0, _Object$entries29 = Object.entries(object[methodType]); _i29 < _Object$entries29.length; _i29++) {
          var _Object$entries29$_i = _slicedToArray(_Object$entries29[_i29], 2),
            mkey = _Object$entries29$_i[0],
            mvalue = _Object$entries29$_i[1];
          var description = mvalue.hasOwnProperty('returns') ? mvalue.returns : '';
          var signatures = this.getMethodsSignature(mvalue);
          var postfix = '';
          var command = null;
          var ref = '';
          if (mvalue.hasOwnProperty('ref')) ref = mvalue.ref;
          if (metadataRef) {
            if (ref) ref += ', ';
            ref += metadataRef;
          }
          if (ref || signatures.length) {
            postfix = '(';
            command = {
              id: 'vs.editor.ICodeEditor:1:saveref',
              arguments: [{
                "name": mvalue[this.nameField],
                "data": {
                  "ref": ref,
                  "sig": signatures
                },
                "post_action": 'editor.action.triggerParameterHints'
              }]
            };
          }
          if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
          suggestions.push({
            label: mvalue[this.nameField],
            kind: monaco.languages.CompletionItemKind[kind],
            insertText: mvalue[this.nameField] + postfix,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: mvalue.description,
            documentation: description,
            command: command
          });
        }
      }
    }

    /**
     * Adds items of metadata object to suggestion list	 
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} metadataObject objects from BSL-JSON dictionary
     * @param {string} metadataName name of object
     * @param {string} ref ref to object
     */
  }, {
    key: "fillSuggestionsForMetadataItems",
    value: function fillSuggestionsForMetadataItems(suggestions, metadataObject, metadataName, ref) {
      if (Object.keys(metadataObject.items).length) {
        for (var _i30 = 0, _Object$entries30 = Object.entries(metadataObject.items); _i30 < _Object$entries30.length; _i30++) {
          var _Object$entries30$_i = _slicedToArray(_Object$entries30[_i30], 2),
            ikey = _Object$entries30$_i[0],
            ivalue = _Object$entries30$_i[1];
          var command = null;
          if (ref) {
            command = {
              id: 'vs.editor.ICodeEditor:1:saveref',
              arguments: [{
                "name": ikey,
                "data": {
                  "ref": ref + '.' + ikey,
                  "sig": null
                }
              }]
            };
          }
          suggestions.push({
            label: ikey,
            kind: monaco.languages.CompletionItemKind.Field,
            insertText: ikey,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: '',
            documentation: '',
            command: command
          });
        }
      } else {
        requestMetadata(metadataName);
      }
    }

    /**
     * Fills array of completion for metadata item like Catalogs,
     * Documents, InformationRegisters, etc.
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     */
  }, {
    key: "getMetadataCompletion",
    value: function getMetadataCompletion(suggestions, data) {
      var metadataExists = false;
      var unclosed = this.unclosedString(this.textBeforePosition);
      var expression = this.lastExpression;
      if (unclosed.string) {
        var exp = unclosed.string.slice(1);
        expression = exp.split(' ').pop();
      }
      var regex = /(.+?)(?:\.(.*?))?\.?(?:\.(.*?))?\(?$/.exec(expression);
      var metadataName = regex && 1 < regex.length ? regex[1] : '';
      var metadataItem = regex && 2 < regex.length ? regex[2] : '';
      var metadataFunc = regex && 3 < regex.length ? regex[3] : '';
      var updateItemNode = false;
      if (metadataName && !metadataFunc) {
        for (var _i31 = 0, _Object$entries31 = Object.entries(data); _i31 < _Object$entries31.length; _i31++) {
          var _Object$entries31$_i = _slicedToArray(_Object$entries31[_i31], 2),
            key = _Object$entries31$_i[0],
            value = _Object$entries31$_i[1];
          if (value.hasOwnProperty(this.nameField)) {
            if (value[this.nameField].toLowerCase() == metadataName) {
              metadataExists = true;
              var values = [];
              var itemNode = null;
              var itemKey = null;
              if (metadataName) {
                for (var _i32 = 0, _Object$entries32 = Object.entries(value.items); _i32 < _Object$entries32.length; _i32++) {
                  var _Object$entries32$_i = _slicedToArray(_Object$entries32[_i32], 2),
                    ikey = _Object$entries32$_i[0],
                    ivalue = _Object$entries32$_i[1];
                  if (ikey.toLowerCase() == metadataItem) {
                    itemNode = ivalue;
                    itemKey = ikey;
                    break;
                  }
                }
              }
              if (itemNode) {
                updateItemNode = !itemNode.hasOwnProperty('properties');
                if (itemNode.hasOwnProperty('predefined')) {
                  for (var _i33 = 0, _Object$entries33 = Object.entries(itemNode.predefined); _i33 < _Object$entries33.length; _i33++) {
                    var _Object$entries33$_i = _slicedToArray(_Object$entries33[_i33], 2),
                      pkey = _Object$entries33$_i[0],
                      pvalue = _Object$entries33$_i[1];
                    values.push({
                      name: pvalue ? pvalue : pkey,
                      insertText: pkey,
                      postfix: '',
                      detail: '',
                      description: '',
                      kind: monaco.languages.CompletionItemKind.Field,
                      insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                      command: null
                    });
                  }
                }
                var metadata_ref = key + '.' + itemKey;
                this.getMetadataGeneralMethodCompletionByType(value, 'methods', suggestions, 'Method', metadata_ref);
                this.fillSuggestionsForExternalDataSources(value, itemNode, suggestions);
                if (!updateItemNode) {
                  if (itemNode.hasOwnProperty('manager')) this.getMetadataGeneralMethodCompletionByType(itemNode, 'manager', suggestions, 'Method');else requestMetadata('module.manager.' + metadataName + '.' + metadataItem);
                }
                if (key == 'enums') {
                  this.fillSuggestionsForMetadataItem(suggestions, itemNode, metadataName, metadataItem);
                }
              } else {
                this.getMetadataMethods(suggestions, value, 'managerMethods', '', '');
                this.fillSuggestionsForMetadataItems(suggestions, value, metadataName);
              }
              values.forEach(function (value) {
                suggestions.push({
                  label: value.name,
                  kind: value.kind,
                  insertText: value.insertText ? value.insertText : value.name + value.postfix,
                  insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  detail: value.detail,
                  documentation: value.description,
                  command: value.command
                });
              });
            }
          }
        }
        if (updateItemNode) {
          requestMetadata(metadataName + '.' + metadataItem);
          suggestions = [];
        } else if (metadataName && metadataExists && !metadataItem && !suggestions.length) requestMetadata(metadataName);
      } else if (metadataFunc) {
        this.getExternalDataSourcesCompletion(metadataName, metadataItem, metadataFunc, suggestions);
      }
      if (!metadataExists) metadataExists = this.getMetadataItemCompletion(suggestions, data);
      return metadataExists;
    }

    /**
     * Gets call stack for variable
     * 
     * @param {string} varName name of variable
     * @param {IPosition} position the position of variable
     * 
     * @returns {array} call stack array
     */
  }, {
    key: "getMetadataStackForVar",
    value: function getMetadataStackForVar(varName, position) {
      var stack = [];
      var pattern_match_count = 4;
      var match = Finder.findPreviousMatch(this.model, '(' + varName + '\\s*=\\s*(.*?))\\.(.*)', position, false);
      if (match && match.matches.length == pattern_match_count) {
        if (match.range.startLineNumber < position.lineNumber) {
          var source_var = match.matches[2];
          var column = match.range.startColumn + match.matches[1].length;
          stack.push({
            var: source_var.toLowerCase(),
            line: match.range.startLineNumber,
            previous_ref: true,
            column: column
          });
          var source_exp = match.matches[3];
          var source_arr = source_exp.split('(');
          var exp_arr = source_arr[0].split('.');
          for (var i = 0; i < exp_arr.length; i++) {
            var expression = exp_arr[i];
            expression = expression.replace(/[;]/g, '');
            column += expression.length + 1;
            var index_read = /(.+?)(\[\d+\])/.exec(expression);
            if (index_read) {
              stack.push({
                var: index_read[1].toLowerCase(),
                line: match.range.startLineNumber,
                previous_ref: false,
                column: column - index_read[2].length
              }, {
                var: engLang ? 'get' : 'получить',
                line: match.range.startLineNumber,
                previous_ref: false,
                column: column
              });
            } else {
              stack.push({
                var: expression.toLowerCase(),
                line: match.range.startLineNumber,
                previous_ref: false,
                column: column
              });
            }
          }
          var prev_stack = this.getMetadataStackForVar(source_var, new monaco.Position(position.lineNumber, match.range.startColumn));
          stack = prev_stack.concat(stack);
        }
      } else {
        var var_match = Finder.findPreviousMatch(this.model, varName + '((?:\(.*\)|\[\d+\])?)*\.', position, false);
        if (var_match) {
          var offset = var_match.range.startColumn - 1;
          var range = new monaco.Range(position.lineNumber, offset, position.lineNumber, offset + 1);
          var char = this.model.getValueInRange(range);
          var prev_var = this.model.getWordUntilPosition(new monaco.Position(position.lineNumber, offset));
          if (char == '.' && prev_var) {
            stack.push({
              var: varName,
              line: position.lineNumber,
              previous_ref: false,
              column: var_match.range.startColumn + varName.length
            });
            if (var_match.matches[1] && var_match.matches[1].indexOf('[') == 0) stack.push({
              var: engLang ? 'get' : 'получить',
              line: position.lineNumber,
              previous_ref: false,
              column: position.column - 1
            });
            var prev_position = new monaco.Position(position.lineNumber, offset + 1);
            var _prev_stack = this.getMetadataStackForVar(prev_var.word.toLowerCase(), prev_position);
            stack = _prev_stack.concat(stack);
          }
        }
      }
      return stack;
    }

    /**
     * Saves context data for variable
     * 
     * @param {string} expression name of variable
     * @param {string} ref type of ref
     * @param {int} line number line
     * @param {string}  parentRef ref to parent like catalogs.Товары.tabulars.ДополнительныеРеквизиты
     * 
     * @returns {object} object containing the ref
     */
  }, {
    key: "setContextDataForRefExpression",
    value: function setContextDataForRefExpression(expression, ref, line, parentRef) {
      var lineContextData = contextData.get(line);
      if (!lineContextData) {
        contextData.set(line, new Map());
      }
      lineContextData = contextData.get(line);
      var data = {
        "ref": ref,
        "parent_ref": parentRef,
        "sig": null
      };
      lineContextData.set(expression, data);
      return data;
    }

    /**
     * Saves context data for stack item
     * when suggestions list contains it
     * 
     * @param {object} item item of stack
     * @param {array} suggestions array of suggections
     * 
     * @returns {object} object containing the ref or null
     */
  }, {
    key: "setContextDataForStackItem",
    value: function setContextDataForStackItem(item, suggestions) {
      var exp_name = item.var;
      for (var i = 0; i < suggestions.length; i++) {
        var suggestion = suggestions[i];
        if (suggestion.label.toLowerCase() == exp_name) {
          var command = suggestion.command;
          if (command && command.id == 'vs.editor.ICodeEditor:1:saveref') {
            return this.setContextDataForRefExpression(exp_name, command.arguments[0].data.ref, item.line, command.arguments[0].data.parent_ref);
          }
        }
      }
      return null;
    }

    /**
     * Checks if item from stack is Custom object
     * and saves context data for it's property
     * 
     * @param {array} stack call stack array
     * @param {object} item item item of stack
     * @param {int} index current index of item in stack
     */
  }, {
    key: "setContextDataForCustomObjectFromStack",
    value: function setContextDataForCustomObjectFromStack(stack, item, index) {
      for (var _i34 = 0, _Object$entries34 = Object.entries(bslMetadata.customObjects.items); _i34 < _Object$entries34.length; _i34++) {
        var _Object$entries34$_i = _slicedToArray(_Object$entries34[_i34], 2),
          key = _Object$entries34$_i[0],
          value = _Object$entries34$_i[1];
        if (key.toLowerCase() == item.var) {
          for (var _i35 = 0, _Object$entries35 = Object.entries(value.properties); _i35 < _Object$entries35.length; _i35++) {
            var _Object$entries35$_i = _slicedToArray(_Object$entries35[_i35], 2),
              pkey = _Object$entries35$_i[0],
              pvalue = _Object$entries35$_i[1];
            var property = pvalue.name.toLowerCase();
            if (property == stack[index + 1].var && pvalue.hasOwnProperty('ref')) this.setContextDataForRefExpression(property, pvalue.ref, item.line);
          }
        }
      }
    }

    /**
     * Fill suggestions from call stack when variable
     * define like Спр = Справочники.Номенклатура.НайтиПоКоду
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     * @param {array} stack call stack array
     * 
     * @returns {bool} object exists or not
     */
  }, {
    key: "getMetadataStackCompletionFromFullDefinition",
    value: function getMetadataStackCompletionFromFullDefinition(suggestions, stack) {
      var _this2 = this;
      var itemExists;
      var min_stack_size = 4; // min stack size when variable define like Спр = Справочники.Номенклатура.НайтиПоКоду

      if (min_stack_size < stack.length) {
        var metadata_suggestions = [];
        var metadataName = stack[0].var;
        var metadataItem = stack[1].var;
        var metadataFunc = stack[2].var;
        var result = this.getMetadataItemCompletionFromFullDefinition(metadata_suggestions, bslMetadata, metadataName, metadataItem, metadataFunc);
        itemExists = result.itemExists;
        if (itemExists) {
          var prev_ref = null;
          var _loop = function _loop() {
            var stack_item = stack[i];
            if (i == 3) {
              metadata_suggestions.forEach(function (suggest) {
                if (suggest.label.toLowerCase() == stack_item.var) {
                  var command_data = suggest.command.arguments[0].data;
                  prev_ref = _this2.setContextDataForRefExpression(stack_item.var, command_data.ref, stack_item.line, command_data.parent_ref);
                }
              });
              if (!prev_ref) prev_ref = _this2.setContextDataForRefExpression(stack_item.var, result.refType, stack_item.line);
            } else {
              metadata_suggestions = [];
              if (stack_item.previous_ref && prev_ref != null) {
                prev_ref = _this2.setContextDataForRefExpression(stack_item.var, prev_ref.ref, stack_item.line);
              } else {
                var prev_item = stack[i - 1];
                var position = new monaco.Position(prev_item.line, prev_item.column + 1);
                _this2.getRefCompletionFromPosition(metadata_suggestions, position, false);
                prev_ref = _this2.setContextDataForStackItem(stack_item, metadata_suggestions);
              }
            }
            if (i + 1 == stack.length) {
              _this2.getRefCompletion(suggestions);
            }
          };
          for (var i = 3; i < stack.length; i++) {
            _loop();
          }
        }
      }
      return itemExists;
    }

    /**
     * Fill suggestions from call stack when variable
     * define like ref (catalogs.Товары)
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     * @param {array} stack call stack array
     * 	 
     */
  }, {
    key: "getStackCompletionFromRefs",
    value: function getStackCompletionFromRefs(suggestions, stack) {
      var prev_ref = null;
      for (var i = 0; i < stack.length; i++) {
        var stack_item = stack[i];
        var metadata_suggestions = [];
        if (stack_item.previous_ref && prev_ref != null) {
          prev_ref = this.setContextDataForRefExpression(stack_item.var, prev_ref.ref, stack_item.line);
        } else {
          var position = new monaco.Position(stack_item.line, stack_item.column + 1);
          if (0 < i) {
            var prev_item = stack[i - 1];
            position = new monaco.Position(prev_item.line, prev_item.column + 1);
          }
          if (i == 0) {
            prev_ref = this.getRefCompletionFromPosition(metadata_suggestions, position, false);
            if (!prev_ref && i + 1 < stack.length && bslMetadata.customObjects.hasOwnProperty('items')) this.setContextDataForCustomObjectFromStack(stack, stack_item, i);
          } else {
            this.getRefCompletionFromPosition(metadata_suggestions, position, false);
            if (!metadata_suggestions.length && i == 1) this.getClassCompletionByName(metadata_suggestions, bslGlobals.classes, stack[i - 1].var);
            prev_ref = this.setContextDataForStackItem(stack_item, metadata_suggestions);
          }
        }
        if (i + 1 == stack.length) {
          this.getRefCompletion(suggestions);
        }
      }
    }

    /**
     * Constructs completion using stack of all variables,
     * methods and properties that preceded the object
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     */
  }, {
    key: "getStackCompletion",
    value: function getStackCompletion(suggestions) {
      var exp = this.lastRawExpression;
      var stack = this.getMetadataStackForVar(exp, this.position, false);
      var itemExists = this.getMetadataStackCompletionFromFullDefinition(suggestions, stack);
      if (!itemExists) {
        this.getStackCompletionFromRefs(suggestions, stack);
      }
    }

    /**
     * Fills array of completion for types	 
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getTypesCompletion",
    value: function getTypesCompletion(suggestions, data, kind) {
      var subType = this.getLastNExpression(2);
      for (var _i36 = 0, _Object$entries36 = Object.entries(data); _i36 < _Object$entries36.length; _i36++) {
        var _Object$entries36$_i = _slicedToArray(_Object$entries36[_i36], 2),
          key = _Object$entries36$_i[0],
          value = _Object$entries36$_i[1];
        if (!subType) {
          var suggestion = {
            label: key,
            kind: kind,
            insertText: key,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
          };
          if (value.hasOwnProperty('ref')) {
            suggestion.insertText += '.';
            suggestion['command'] = {
              id: 'editor.action.triggerSuggest',
              title: 'suggest_type'
            };
          } else {
            suggestion.insertText += '"';
          }
          suggestions.push(suggestion);
        } else {
          if (key.toLowerCase() == subType) {
            if (value.hasOwnProperty('ref') && bslMetadata.hasOwnProperty(value.ref) && bslMetadata[value.ref].hasOwnProperty('items')) {
              if (Object.keys(bslMetadata[value.ref].items).length) {
                for (var _i37 = 0, _Object$entries37 = Object.entries(bslMetadata[value.ref].items); _i37 < _Object$entries37.length; _i37++) {
                  var _Object$entries37$_i = _slicedToArray(_Object$entries37[_i37], 2),
                    mkey = _Object$entries37$_i[0],
                    mvalue = _Object$entries37$_i[1];
                  suggestions.push({
                    label: mkey,
                    kind: kind,
                    insertText: mkey + '"',
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                  });
                }
              } else {
                requestMetadata(bslMetadata[value.ref].name.toLowerCase());
              }
            }
          }
        }
      }
    }

    /**
     * Looks for variables with assigned a value
     * 
     * @param {int} currentLine the last line below which we don't search variables
     * 
     * @returns {array} array with variables names
     */
  }, {
    key: "getAssignedVarsNames",
    value: function getAssignedVarsNames(currentLine) {
      var names = [];
      var comments = new Map();
      var commentMatches = Finder.findMatches(this.model, '\\/\\/');
      for (var idx = 0; idx < commentMatches.length; idx++) {
        comments.set(commentMatches[idx].range.startLineNumber, commentMatches[idx].range.startColumn);
      }
      var matches = Finder.findMatches(this.model, "([a-zA-Z0-9\u0410-\u044F_]+)\\s*=\\s*.*(?:;|\\()\\s*$");
      var _loop2 = function _loop2() {
        var match = matches[_idx];
        if (match.range.startLineNumber < currentLine || currentLine == 0) {
          var comment = comments.get(match.range.startLineNumber);
          if (!comment || match.range.startColumn < comment) {
            var varName = match.matches[match.matches.length - 1];
            if (!names.some(function (name) {
              return name === varName;
            })) names.push(varName);
          }
        }
      };
      for (var _idx = 0; _idx < matches.length; _idx++) {
        _loop2();
      }
      return names;
    }

    /**
     * Looks for variables into function definition
     * 	 
     * @param {int} currentLine the last line below which we don't search variables
     * @param {int} a line number where function is defined
     * 
     * @returns {array} array with variables names
     */
  }, {
    key: "getFunctionsVarsNames",
    value: function getFunctionsVarsNames(currentLine, funcLine) {
      var names = [];
      var matches = Finder.findMatches(this.model, "(?:\u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u0430|\u0444\u0443\u043D\u043A\u0446\u0438\u044F|procedure|function)\\s+[a-zA-Z0-9\u0410-\u044F_]+\\(([a-zA-Z0-9\u0410-\u044F_,\\s=]+)\\)");
      for (var idx = 0; idx < matches.length; idx++) {
        var match = matches[idx];
        if (match.range.startLineNumber < currentLine || currentLine == 0) {
          var params = match.matches[1].split(',');
          params.forEach(function (param) {
            var paramName = param.split('=')[0].trim();
            if (!names.some(function (name) {
              return name === paramName;
            })) names.push(paramName);
          });
          if (0 < currentLine) funcLine = match.range.startLineNumber;
        }
      }
      return names;
    }

    /**
     * Looks for variables with default definition
     * 
     * @param {int} currentLine the last line below which we don't search variables
     * @param {int} a line number where function is defined
     * 
     * @returns {array} array with variables names
     */
  }, {
    key: "getDefaultVarsNames",
    value: function getDefaultVarsNames(currentLine, funcLine) {
      var names = [];
      var matches = Finder.findMatches(this.model, "(?:\u043F\u0435\u0440\u0435\u043C|var)\\s+([a-zA-Z0-9\u0410-\u044F_,\\s]+);");
      for (var idx = 0; idx < matches.length; idx++) {
        var match = matches[idx];
        if (currentLine == 0 || funcLine < match.range.startLineNumber && match.range.startLineNumber < currentLine) {
          var varDef = match.matches[match.matches.length - 1];
          var params = varDef.split(',');
          params.forEach(function (param) {
            var paramName = param.split('=')[0].trim();
            if (!names.some(function (name) {
              return name === paramName;
            })) names.push(paramName);
          });
        }
      }
      return names;
    }

    /**
     * Looks for variables into iterations of loops
     * in current position
     * 
     * @param {string} pattern to look for variables
     * 
     * @returns {array} array with variables names
     */
  }, {
    key: "getLoopsVarNamesForCurrentPosition",
    value: function getLoopsVarNamesForCurrentPosition(pattern) {
      var names = [];
      var loop_start = Finder.findPreviousMatch(this.model, pattern, this.position, false);
      if (loop_start) {
        var start_pos = new monaco.Position(loop_start.range.startLineNumber, loop_start.range.startColumn);
        var loop_end = Finder.findNextMatch(this.model, '(?:конеццикла|enddo)', start_pos, false);
        if (loop_end) {
          var end_pos = new monaco.Position(loop_end.range.startLineNumber, loop_end.range.startColumn);
          if (start_pos.isBefore(this.position) && this.position.isBefore(end_pos)) {
            names.push(loop_start.matches[loop_start.matches.length - 1]);
          }
        }
      }
      return names;
    }

    /**
     * Looks for variables into iterations of loops
     * 
     * @param {int} currentLine the current line
     * 
     * @returns {array} array with variables names
     */
  }, {
    key: "getLoopsVarNames",
    value: function getLoopsVarNames(currentLine) {
      var names = [];
      var each_pattern = "(?:\u0434\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0433\u043E|for each)\\s+([a-zA-Z0-9\u0410-\u044F_,\\s=]+)\\s+(?:\u0438\u0437|in)";
      var for_pattern = "(?:\u0434\u043B\u044F|for)\\s+([a-zA-Z0-9\u0410-\u044F_,\\s=]+)\\s+=.*(?:\u043F\u043E|to)";
      if (currentLine == 0) {
        var matches = Finder.findMatches(this.model, each_pattern);
        matches = matches.concat(Finder.findMatches(this.model, for_pattern));
        var _loop3 = function _loop3() {
          var match = matches[idx];
          var varDef = match.matches[match.matches.length - 1];
          if (!names.some(function (name) {
            return name === varDef;
          })) names.push(varDef);
        };
        for (var idx = 0; idx < matches.length; idx++) {
          _loop3();
        }
      } else {
        names = this.getLoopsVarNamesForCurrentPosition(each_pattern);
        names = names.concat(this.getLoopsVarNamesForCurrentPosition(for_pattern));
      }
      return names;
    }

    /**
     * Fills and returns array of variables names
     * 
     * @param {int} currentLine the last line below which we don't search variables
     * 
     * @returns {array} array with variables names
     */
  }, {
    key: "getVarsNames",
    value: function getVarsNames(currentLine) {
      var names = this.getAssignedVarsNames(currentLine);
      var funcLine = 0;
      names = names.concat(this.getFunctionsVarsNames(currentLine, funcLine));
      names = names.concat(this.getDefaultVarsNames(currentLine, funcLine));
      names = names.concat(this.getLoopsVarNames(currentLine));
      return names;
    }

    /**
     * Fills array of completion for variables
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     */
  }, {
    key: "getVariablesCompetition",
    value: function getVariablesCompetition(suggestions) {
      if (this.word) {
        var names = this.getVarsNames(this.lineNumber);
        for (var idx = 0; idx < names.length; idx++) {
          var varName = names[idx];
          if (varName.toLowerCase().startsWith(this.word)) {
            suggestions.push({
              label: varName,
              kind: monaco.languages.CompletionItemKind.Variable,
              insertText: varName,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
            });
          }
        }
      }
    }

    /**
     * Fills completions for object's methods and properties
     * into expressions like 'Types = New Array; Types.Cou<-(unt)'
     * 
     * @param {array} array of suggestions for provideCompletionItems
     * @param {CompletionContext} context
     * @param {CancellationToken} token
     */
  }, {
    key: "getCompletionForCurrentObject",
    value: function getCompletionForCurrentObject(suggestions, context, token) {
      if (!suggestions.length && this.getLastNExpression(1) == '.' && this.getLastCharacter() != '.') {
        var column = this.column - this.lastRawExpression.length;
        var position = new monaco.Position(this.lineNumber, column);
        var bsl = new bslHelper(this.model, position);
        var object_suggestions = bsl.getCodeCompletion(context, token);
        object_suggestions.forEach(function (suggest) {
          suggestions.push(suggest);
        });
      }
    }

    /**
     * Fills suggestions for names of common modules
     *
     * @param {array} array of suggestions for provideCompletionItems
     */
  }, {
    key: "getCommonModulesNameCompletion",
    value: function getCommonModulesNameCompletion(suggestions) {
      if (this.word) {
        for (var _i38 = 0, _Object$entries38 = Object.entries(bslMetadata.commonModules.items); _i38 < _Object$entries38.length; _i38++) {
          var _Object$entries38$_i = _slicedToArray(_Object$entries38[_i38], 2),
            key = _Object$entries38$_i[0],
            value = _Object$entries38$_i[1];
          if (key.toLowerCase().startsWith(this.word)) {
            suggestions.push({
              label: key,
              kind: monaco.languages.CompletionItemKind.Module,
              insertText: key,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
            });
          }
        }
      }
    }

    /**
     * Fills suggestions for a specific common module
     *
     * @param {array} array of suggestions for provideCompletionItems
     */
  }, {
    key: "getCommonModulesFuncCompletion",
    value: function getCommonModulesFuncCompletion(suggestions) {
      var module_name = this.getLastNExpression(2);
      if (module_name) {
        for (var _i39 = 0, _Object$entries39 = Object.entries(bslMetadata.commonModules.items); _i39 < _Object$entries39.length; _i39++) {
          var _Object$entries39$_i = _slicedToArray(_Object$entries39[_i39], 2),
            key = _Object$entries39$_i[0],
            value = _Object$entries39$_i[1];
          if (key.toLowerCase() == module_name) {
            if (Object.keys(value).length) {
              for (var _i40 = 0, _Object$entries40 = Object.entries(value); _i40 < _Object$entries40.length; _i40++) {
                var _Object$entries40$_i = _slicedToArray(_Object$entries40[_i40], 2),
                  mkey = _Object$entries40$_i[0],
                  mvalue = _Object$entries40$_i[1];
                if (mvalue.hasOwnProperty(this.nameField)) {
                  var command = null;
                  var postfix = '';
                  var post_action = null;
                  var signatures = this.getMethodsSignature(mvalue);
                  if (signatures.length) {
                    postfix = '(';
                    post_action = 'editor.action.triggerParameterHints';
                  }
                  if (signatures.length == 0 || signatures.length == 1 && signatures[0].parameters.length == 0) postfix = '()';
                  var ref = null;
                  if (mvalue.hasOwnProperty('ref')) ref = mvalue.ref;
                  if (ref || signatures.length) {
                    command = {
                      id: 'vs.editor.ICodeEditor:1:saveref',
                      arguments: [{
                        "name": mvalue[this.nameField],
                        "data": {
                          "ref": ref,
                          "sig": signatures
                        },
                        "post_action": post_action
                      }]
                    };
                  }
                  var template = mvalue.hasOwnProperty('template') ? mvalue.template : '';
                  suggestions.push({
                    label: mvalue[this.nameField],
                    kind: monaco.languages.CompletionItemKind.Function,
                    insertText: template ? template : mvalue[this.nameField] + postfix,
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                    detail: mvalue.detail,
                    documentation: mvalue.description,
                    command: command
                  });
                }
              }
            } else {
              requestMetadata('module.' + module_name);
            }
          }
        }
      }
    }

    /**
     * Fills suggestions for common modules (list of modules and specific module)
     *
     * @param {array} array of suggestions for provideCompletionItems
     */
  }, {
    key: "getCommonModulesCompletion",
    value: function getCommonModulesCompletion(suggestions) {
      if (this.getLastNExpression(1) == '.') this.getCommonModulesFuncCompletion(suggestions);else this.getCommonModulesNameCompletion(suggestions);
    }

    /**
     * Determines accessibility of completition
     *
     * @returns {bool} the accessibility of completition at the moment
     */
  }, {
    key: "completionIsAvailable",
    value: function completionIsAvailable() {
      var available = this.lastOperator != '"';
      var isComment = 0 <= this.token.search('comment');
      if (available && isComment) {
        var ctrlSpaceTrigger = ctrlPressed && editor.lastKeyCode == 10;
        available = ctrlSpaceTrigger;
      }
      return available;
    }

    /**
     * Completion provider for code-mode
     * 
     * @param {CompletionContext} context
     * @param {CancellationToken} token
     * 
     * @returns {array} array of completion
     */
  }, {
    key: "getCodeCompletion",
    value: function getCodeCompletion(context, token) {
      var suggestions = [];
      if (context.triggerCharacter && context.triggerCharacter == ' ') {
        this.getClassCompletion(suggestions, bslGlobals.classes, true);
      } else {
        if (!this.requireType()) {
          if (this.completionIsAvailable()) {
            this.getRefCompletion(suggestions);
            this.getCompletionForCurrentObject(suggestions, context, token);
            if (!suggestions.length) {
              if (!this.getClassCompletion(suggestions, bslGlobals.classes, false)) {
                if (!this.getClassCompletion(suggestions, bslGlobals.systemEnum, false)) {
                  if (!this.getMetadataCompletion(suggestions, bslMetadata)) {
                    if (!suggestions.length) this.getVariablesCompetition(suggestions);
                    if (engLang) this.getCommonCompletion(suggestions, bslGlobals.keywords, monaco.languages.CompletionItemKind.Keyword, true);else this.getCommonCompletion(suggestions, bslGlobals.keywords, monaco.languages.CompletionItemKind.Keyword, true);
                    if (this.requireClass()) {
                      this.getClassNamesCompletion(suggestions, bslGlobals.classes, false);
                    } else {
                      this.getCommonCompletion(suggestions, bslGlobals.globalfunctions, monaco.languages.CompletionItemKind.Function, true);
                      this.getCommonCompletion(suggestions, bslGlobals.globalvariables, monaco.languages.CompletionItemKind.Class, true);
                      this.getCommonCompletion(suggestions, bslGlobals.systemEnum, monaco.languages.CompletionItemKind.Enum, false);
                      this.getCommonCompletion(suggestions, bslGlobals.customFunctions, monaco.languages.CompletionItemKind.Function, true);
                      this.getCommonModulesCompletion(suggestions);
                      this.getCustomObjectsCompletion(suggestions, bslMetadata.customObjects, monaco.languages.CompletionItemKind.Enum);
                    }
                    this.getSnippets(suggestions, snippets, false);
                  }
                }
              }
            }
            if (!suggestions.length) this.getStackCompletion(suggestions);
            if (!suggestions.length) this.getMetadataDescription(suggestions);
          }
        }
      }
      return suggestions;
    }

    /**
     * Completion provider
     * 
     * @param {CompletionContext} context
     * @param {CancellationToken} token
     * 
     * @returns {array} array of completion
     */
  }, {
    key: "getCompletion",
    value: function getCompletion(context, token) {
      var suggestions = this.getCustomSuggestions(true);
      if (!suggestions.length && !editor.disableNativeSuggestions) {
        if (!this.isItStringLiteral()) {
          suggestions = this.getCodeCompletion(context, token);
        } else {
          if (this.requireType()) this.getTypesCompletion(suggestions, bslGlobals.types, monaco.languages.CompletionItemKind.Enum);
        }
      }
      if (suggestions.length) return {
        suggestions: suggestions
      };else return [];
    }

    /**
     * Computing completion item oа its first activation
     * at the suggestion list
     * 
     * @param {completionItem} completionItem current item of suggestion list 
     * 
     * @returns {completionItem} computed completion item
     */
  }, {
    key: "resolveCompletionItem",
    value: function resolveCompletionItem(completionItem) {
      if (completionItem.kind == monaco.languages.CompletionItemKind.Snippet) {
        completionItem.guid = this.guid();
        completionItem.insertText = this.prepareSnippetCode(completionItem.insertText, completionItem);
      }
      return completionItem;
    }

    /**
     * Adds AS-delimiter into CAST function if needed
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     */
  }, {
    key: "getCastDelimiter",
    value: function getCastDelimiter(suggestions) {
      var exp = this.getFuncName();
      if (exp == 'выразить' || exp == 'cast') {
        var last_expression = this.lastRawExpression;
        var text_before = this.textBeforePosition;
        var as_require = last_expression != 'выразить' && last_expression != 'cast';
        as_require = as_require && this.getLastCharacter() == ' ';
        as_require = as_require && text_before.indexOf(' как ') < 0 && text_before.indexOf(' as ');
        if (as_require) {
          var label = engLang ? 'AS ' : 'КАК ';
          suggestions.push({
            label: label,
            kind: monaco.languages.CompletionItemKind.Module,
            insertText: label,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            command: {
              id: 'editor.action.triggerSuggest',
              title: 'suggest_type'
            }
          });
        }
      }
    }

    /**
     * Fills array of completion for CAST function
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getCastValuesCompletion",
    value: function getCastValuesCompletion(suggestions, data) {
      var metadataName = '';
      var word = this.getLastSeparatedWords(1).toString().toLowerCase();
      var exp = this.getLastNExpression(1);
      if (word == 'как' || word == 'as' || exp == 'как' || exp == 'as') {
        metadataName = '';
        var label = engLang ? 'String' : 'Строка';
        suggestions.push({
          label: label,
          kind: monaco.languages.CompletionItemKind.Enum,
          insertText: label,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
        });
        label = engLang ? 'Number' : 'Число';
        suggestions.push({
          label: label,
          kind: monaco.languages.CompletionItemKind.Enum,
          insertText: label,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
        });
      } else {
        if (this.getLastNExpression(1) == '.') metadataName = this.getLastNExpression(2);else metadataName = word;
      }
      if (word) {
        for (var _i41 = 0, _Object$entries41 = Object.entries(data); _i41 < _Object$entries41.length; _i41++) {
          var _Object$entries41$_i = _slicedToArray(_Object$entries41[_i41], 2),
            key = _Object$entries41$_i[0],
            value = _Object$entries41$_i[1];
          if (!metadataName && value.hasOwnProperty('ref')) {
            var suggestion = {
              label: key,
              kind: monaco.languages.CompletionItemKind.Enum,
              insertText: key,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
            };
            if (value.hasOwnProperty('ref') || value.hasOwnProperty('items')) {
              suggestion.insertText += '.';
              suggestion['command'] = {
                id: 'editor.action.triggerSuggest',
                title: 'suggest_type'
              };
            }
            suggestions.push(suggestion);
          } else {
            if (key.toLowerCase() == metadataName) {
              if (value.hasOwnProperty('ref') && bslMetadata.hasOwnProperty(value.ref) && bslMetadata[value.ref].hasOwnProperty('items')) {
                if (!Object.keys(bslMetadata[value.ref].items).length) {
                  requestMetadata(bslMetadata[value.ref].name.toLowerCase());
                } else {
                  for (var _i42 = 0, _Object$entries42 = Object.entries(bslMetadata[value.ref].items); _i42 < _Object$entries42.length; _i42++) {
                    var _Object$entries42$_i = _slicedToArray(_Object$entries42[_i42], 2),
                      mkey = _Object$entries42$_i[0],
                      mvalue = _Object$entries42$_i[1];
                    suggestions.push({
                      label: mkey,
                      kind: monaco.languages.CompletionItemKind.Enum,
                      insertText: mkey + ')',
                      insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                    });
                  }
                }
              }
            }
          }
        }
      }
    }

    /**
     * Fills array of completion for query values	 
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getQueryValuesCompletion",
    value: function getQueryValuesCompletion(suggestions, data, kind) {
      var expArray = this.getExpressioArray();
      if (expArray) {
        var regex = /\((.*?)\.(?:(.*?)\.)?/.exec(expArray[expArray.length - 1]);
        var metadataName = regex && 1 < regex.length ? regex[1] : '';
        var metadataItem = regex && 2 < regex.length ? regex[2] : '';
        for (var _i43 = 0, _Object$entries43 = Object.entries(data); _i43 < _Object$entries43.length; _i43++) {
          var _Object$entries43$_i = _slicedToArray(_Object$entries43[_i43], 2),
            key = _Object$entries43$_i[0],
            value = _Object$entries43$_i[1];
          if (!metadataName) {
            var suggestion = {
              label: key,
              kind: kind,
              insertText: key,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
            };
            if (value.hasOwnProperty('ref') || value.hasOwnProperty('items')) {
              suggestion.insertText += '.';
              suggestion['command'] = {
                id: 'editor.action.triggerSuggest',
                title: 'suggest_type'
              };
            }
            suggestions.push(suggestion);
          } else {
            if (key.toLowerCase() == metadataName) {
              if (value.hasOwnProperty('ref') && bslMetadata.hasOwnProperty(value.ref) && bslMetadata[value.ref].hasOwnProperty('items')) {
                if (metadataItem) {
                  for (var _i44 = 0, _Object$entries44 = Object.entries(bslMetadata[value.ref].items); _i44 < _Object$entries44.length; _i44++) {
                    var _Object$entries44$_i = _slicedToArray(_Object$entries44[_i44], 2),
                      mkey = _Object$entries44$_i[0],
                      mvalue = _Object$entries44$_i[1];
                    if (mkey.toLowerCase() == metadataItem) {
                      if (value.ref == 'enums' && mvalue.hasOwnProperty('properties')) {
                        for (var _i45 = 0, _Object$entries45 = Object.entries(bslMetadata[value.ref].items[mkey].properties); _i45 < _Object$entries45.length; _i45++) {
                          var _Object$entries45$_i = _slicedToArray(_Object$entries45[_i45], 2),
                            ikey = _Object$entries45$_i[0],
                            ivalue = _Object$entries45$_i[1];
                          suggestions.push({
                            label: ikey,
                            kind: kind,
                            insertText: ikey + ')',
                            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                          });
                        }
                      } else if (mvalue.hasOwnProperty('predefined')) {
                        for (var _i46 = 0, _Object$entries46 = Object.entries(bslMetadata[value.ref].items[mkey].predefined); _i46 < _Object$entries46.length; _i46++) {
                          var _Object$entries46$_i = _slicedToArray(_Object$entries46[_i46], 2),
                            pkey = _Object$entries46$_i[0],
                            pvalue = _Object$entries46$_i[1];
                          suggestions.push({
                            label: pvalue ? pvalue : pkey,
                            kind: kind,
                            insertText: pkey + ')',
                            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                          });
                        }
                      } else {
                        requestMetadata(bslMetadata[value.ref].name.toLowerCase() + '.' + metadataItem);
                      }
                      var EmptyRef = engLang ? 'EmptyRef' : 'ПустаяСсылка';
                      suggestions.push({
                        label: EmptyRef,
                        kind: kind,
                        insertText: EmptyRef + ')',
                        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                      });
                    }
                  }
                } else {
                  if (!Object.keys(bslMetadata[value.ref].items).length) {
                    requestMetadata(bslMetadata[value.ref].name.toLowerCase());
                  } else {
                    for (var _i47 = 0, _Object$entries47 = Object.entries(bslMetadata[value.ref].items); _i47 < _Object$entries47.length; _i47++) {
                      var _Object$entries47$_i = _slicedToArray(_Object$entries47[_i47], 2),
                        _mkey = _Object$entries47$_i[0],
                        _mvalue = _Object$entries47$_i[1];
                      suggestions.push({
                        label: _mkey,
                        kind: kind,
                        insertText: _mkey + '.',
                        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                        command: {
                          id: 'editor.action.triggerSuggest',
                          title: 'suggest_type'
                        }
                      });
                    }
                  }
                }
              } else if (value.hasOwnProperty('items')) {
                for (var _i48 = 0, _Object$entries48 = Object.entries(value.items); _i48 < _Object$entries48.length; _i48++) {
                  var _Object$entries48$_i = _slicedToArray(_Object$entries48[_i48], 2),
                    _ikey2 = _Object$entries48$_i[0],
                    _ivalue2 = _Object$entries48$_i[1];
                  suggestions.push({
                    label: _ikey2,
                    kind: kind,
                    insertText: _ikey2 + ')',
                    insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                  });
                }
                ;
              }
            }
          }
        }
      }
    }

    /**
     * Fills array of completion from array	 
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {array} values array of values
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     * @param {bool} upperCase turn expression into upper case or not
     */
  }, {
    key: "getFillSuggestionsFromArray",
    value: function getFillSuggestionsFromArray(suggestions, values, kind, upperCase) {
      var word = this.word;
      if (word) {
        values.forEach(function (value) {
          if (value.toLowerCase().startsWith(word)) {
            var expression = value;
            if (upperCase) value = value.toUpperCase();
            if (engLang) {
              if (!/^[A-Za-z]*$/.test(expression)) expression = '';
            } else {
              if (/^[A-Za-z]*$/.test(expression) && expression.indexOf('NULL') == -1) expression = '';
            }
            if (expression && !suggestions.some(function (suggest) {
              return suggest.label === expression;
            })) {
              suggestions.push({
                label: expression,
                kind: kind,
                insertText: expression,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
              });
            }
          }
        });
      }
    }

    /**
     * Compares two versions each other
     * @param {string} version1 
     * @param {string} version2 
     * @returns {int}
     */
  }, {
    key: "compareVersions",
    value: function compareVersions(version1, version2) {
      var res = -1;
      var verArr1 = version1.split('.');
      var verArr2 = version2.split('.');
      var idx = 0;
      for (var _idx2 = 0; _idx2 < 3; _idx2++) {
        res = parseInt(verArr1[_idx2]) - parseInt(verArr2[_idx2]);
        if (res != 0) return res;
      }
      return res;
    }

    /**
     * Determines if the current version 1c is bigger or equal
     * version from param
     * @param {string} version 
     * @returns {bool}
     */
  }, {
    key: "currentVersionIsMatch",
    value: function currentVersionIsMatch(version) {
      return 0 <= this.compareVersions(version1C, version);
    }

    /**
     * Returns query functions depending on current version of 1C
     * @param {object} bslQueryDef query definition like bslQuery or bslDCS 
     * @returns {object}
     */
  }, {
    key: "getQueryFunctions",
    value: function getQueryFunctions(bslQueryDef) {
      var functions = Object.assign({}, bslQueryDef.functions);
      for (var _i49 = 0, _Object$entries49 = Object.entries(bslQueryDef); _i49 < _Object$entries49.length; _i49++) {
        var _Object$entries49$_i = _slicedToArray(_Object$entries49[_i49], 2),
          key = _Object$entries49$_i[0],
          value = _Object$entries49$_i[1];
        if (0 <= key.indexOf('functions_')) {
          var start_ver = key.replace('functions_', '').replace(/_/g, '.');
          if (this.currentVersionIsMatch(start_ver)) {
            Object.assign(functions, value);
          }
        }
      }
      return functions;
    }

    /**
       * Returns query expressions depending on current version of 1C
     * @param {object} langDef query language definition
       * @returns {object}
       */
  }, {
    key: "getQueryExpressions",
    value: function getQueryExpressions(rules) {
      var expressions = _toConsumableArray(rules.queryExp);
      for (var _i50 = 0, _Object$entries50 = Object.entries(rules); _i50 < _Object$entries50.length; _i50++) {
        var _Object$entries50$_i = _slicedToArray(_Object$entries50[_i50], 2),
          key = _Object$entries50$_i[0],
          value = _Object$entries50$_i[1];
        if (0 <= key.indexOf('queryExp_')) {
          var start_ver = key.replace('queryExp_', '').replace(/_/g, '.');
          if (this.currentVersionIsMatch(start_ver)) {
            value.forEach(function (expression) {
              expressions.push(expression);
            });
          }
        }
      }
      return expressions;
    }

    /**
       * Returns query keywords depending on current version of 1C
     * @param {object} langDef query language definition
       * @returns {object}
       */
  }, {
    key: "getQueryKeywords",
    value: function getQueryKeywords(rules) {
      var keywords = _toConsumableArray(rules.queryWords);
      for (var _i51 = 0, _Object$entries51 = Object.entries(rules); _i51 < _Object$entries51.length; _i51++) {
        var _Object$entries51$_i = _slicedToArray(_Object$entries51[_i51], 2),
          key = _Object$entries51$_i[0],
          value = _Object$entries51$_i[1];
        if (0 <= key.indexOf('queryWords_')) {
          var start_ver = key.replace('queryWords_', '').replace(/_/g, '.');
          if (this.currentVersionIsMatch(start_ver)) {
            value.forEach(function (keyword) {
              keywords.push(keyword);
            });
          }
        }
      }
      return keywords;
    }

    /**
     * Fills array of completion for query language`s keywords
     * and expressions
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} langDef query language definition
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getQueryCommonCompletion",
    value: function getQueryCommonCompletion(suggestions, kind) {
      var word = this.word;
      if (word) {
        var values = [];
        var rules = languages.bsl.languageDef.rules;
        var keywords = this.getQueryKeywords(rules);
        for (var _i52 = 0, _Object$entries52 = Object.entries(keywords); _i52 < _Object$entries52.length; _i52++) {
          var _Object$entries52$_i = _slicedToArray(_Object$entries52[_i52], 2),
            key = _Object$entries52$_i[0],
            keyword = _Object$entries52$_i[1];
          values.push(keyword);
        }
        var expressions = this.getQueryExpressions(rules);
        for (var _i53 = 0, _Object$entries53 = Object.entries(expressions); _i53 < _Object$entries53.length; _i53++) {
          var _Object$entries53$_i = _slicedToArray(_Object$entries53[_i53], 2),
            _key2 = _Object$entries53$_i[0],
            _keyword = _Object$entries53$_i[1];
          values.push(_keyword);
        }
        this.getFillSuggestionsFromArray(suggestions, values, kind, true);
      }
    }

    /**
     * Fills array of completion for params of query
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getQueryParamsCompletion",
    value: function getQueryParamsCompletion(suggestions, kind) {
      if (this.lastRawExpression.startsWith('&')) {
        var matches = Finder.findMatches(this.model, "&([a-zA-Z\u0410-\u044F_][a-zA-Z\u0410-\u044F_0-9]*)[\\s\\n,)]");
        var _loop4 = function _loop4() {
          var match = matches[idx];
          var paramName = match.matches[match.matches.length - 1];
          if (paramName && !suggestions.some(function (suggest) {
            return suggest.insertText === paramName;
          })) {
            suggestions.push({
              label: '&' + paramName,
              kind: kind,
              insertText: paramName,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
            });
          }
        };
        for (var idx = 0; idx < matches.length; idx++) {
          _loop4();
        }
      }
    }

    /**
     * Returns subresources for the virtual table type
     * 
     * @param {string} subTable subtable name like balance, turnovers, periodical
     * @param {string} regType type of subtable like balance, turnovers, periodical
     *	 
     * @returns {array} array of subresources
     */
  }, {
    key: "getGetVirtualTableSubresouces",
    value: function getGetVirtualTableSubresouces(subTable, regType) {
      var subresouces = {};
      if (engLang) {
        if (subTable == 'balance') {
          subresouces = {
            "Balance": "(balance)"
          };
        } else if (subTable == 'turnovers') {
          if (regType == 'balance') subresouces = {
            "Receipt": "(receipt)",
            "Expense": "(expense)",
            "Turnover": "(turnover)"
          };else subresouces = {
            "Turnover": "(turnover)"
          };
        } else if (subTable == 'balanceandturnovers') {
          subresouces = {
            "OpeningBalance": "(opening balance)",
            "Receipt": "(receipt)",
            "Expense": "(expense)",
            "Turnover": "(turnover)",
            "ClosingBalance": "(closing balance)"
          };
        }
      } else {
        if (subTable == 'остатки') {
          subresouces = {
            "Остаток": "(остаток)"
          };
        } else if (subTable == 'обороты') {
          if (regType == 'balance') subresouces = {
            "Приход": "(приход)",
            "Расход": "(расход)",
            "Оборот": "(оборот)"
          };else subresouces = {
            "Оборот": "(оборот)"
          };
        } else if (subTable == 'остаткииобороты') {
          subresouces = {
            "НачальныйОстаток": "(начальный остаток)",
            "Приход": "(приход)",
            "Расход": "(расход)",
            "Оборот": "(оборот)",
            "КонечныйОстаток": "(конечный остаток)"
          };
        }
      }
      return subresouces;
    }

    /**
     * Adds standart tabular attributes to suggestion list
     * 
     * @param {array} suggestions the list of suggestions
     * @param {string} ref to tabular owner
     */
  }, {
    key: "addStandardTabularAttributesToQuerySuggestions",
    value: function addStandardTabularAttributesToQuerySuggestions(suggestions, ref) {
      var label = engLang ? 'Ref' : 'Ссылка';
      var command = {
        id: 'vs.editor.ICodeEditor:1:saveref',
        arguments: [{
          "name": label,
          "data": {
            "ref": ref,
            "sig": null
          }
        }]
      };
      suggestions.push({
        label: label,
        kind: monaco.languages.CompletionItemKind.Field,
        insertText: label,
        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
        command: command
      });
      label = engLang ? 'LineNumber' : 'НомерСтроки';
      suggestions.push({
        label: label,
        kind: monaco.languages.CompletionItemKind.Field,
        insertText: label,
        insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
      });
    }

    /**
     * Gets the list of properties (attributes) owned by object
     * (Catalog, Document, etc) and fills the suggestions by it
     * Used only for query-mode
     * 
     * @param {array} suggestions the list of suggestions
     * @param {object} obj object from BSL-JSON dictionary
     * @param {metadataSubtable} string name of subtable such as tabular sections
     * or virtual table
     */
  }, {
    key: "fillSuggestionsForMetadataItemInQuery",
    value: function fillSuggestionsForMetadataItemInQuery(suggestions, obj, metadataSubtable) {
      for (var _i54 = 0, _Object$entries54 = Object.entries(obj.properties); _i54 < _Object$entries54.length; _i54++) {
        var _Object$entries54$_i = _slicedToArray(_Object$entries54[_i54], 2),
          pkey = _Object$entries54$_i[0],
          pvalue = _Object$entries54$_i[1];
        var command = null;
        var ref = pvalue.hasOwnProperty('ref') ? pvalue.ref : null;
        var nestedSuggestions = [];
        var detail = pvalue;
        if (pvalue.hasOwnProperty('description')) detail = pvalue.description;else if (pvalue.hasOwnProperty('name')) detail = pvalue.name;
        if (ref || nestedSuggestions.length) {
          // If the attribute contains a ref, we need to run the command to save the position of ref
          command = {
            id: 'vs.editor.ICodeEditor:1:saveref',
            arguments: [{
              'name': pkey,
              "data": {
                "ref": ref,
                "sig": null,
                "list": nestedSuggestions
              }
            }]
          };
        }
        suggestions.push({
          label: pkey,
          kind: monaco.languages.CompletionItemKind.Field,
          insertText: pkey,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          detail: detail,
          command: command
        });
      }
      var resources = [];
      if (obj.hasOwnProperty('resources')) {
        for (var _i55 = 0, _Object$entries55 = Object.entries(obj.resources); _i55 < _Object$entries55.length; _i55++) {
          var _Object$entries55$_i = _slicedToArray(_Object$entries55[_i55], 2),
            rkey = _Object$entries55$_i[0],
            rvalue = _Object$entries55$_i[1];
          resources.push({
            'label': rkey,
            'name': rvalue.name
          });
        }
        var regType = obj.hasOwnProperty('type') ? obj.type : '';
        var subresouces = this.getGetVirtualTableSubresouces(metadataSubtable, regType);
        var subExists = false;
        var items = [];
        for (var idx = 0; idx < resources.length; idx++) {
          var resource = resources[idx];
          for (var _i56 = 0, _Object$entries56 = Object.entries(subresouces); _i56 < _Object$entries56.length; _i56++) {
            var _Object$entries56$_i = _slicedToArray(_Object$entries56[_i56], 2),
              skey = _Object$entries56$_i[0],
              svalue = _Object$entries56$_i[1];
            subExists = true;
            items.push({
              'label': resource.label + skey,
              'name': resource.name + ' ' + svalue
            });
          }
          if (!subExists) items.push(resource);
        }
        for (var _idx3 = 0; _idx3 < items.length; _idx3++) {
          var item = items[_idx3];
          suggestions.push({
            label: item.label,
            kind: monaco.languages.CompletionItemKind.value,
            insertText: item.label,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: item.name
          });
        }
      }
    }

    /**
     * Fills array of completion for metadata source in query
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     * @param {string} sourceDefinition source string definition
     */
  }, {
    key: "getQueryFieldsCompletionForMetadata",
    value: function getQueryFieldsCompletionForMetadata(suggestions, sourceDefinition) {
      var metadataExists = false;
      var sourceArray = sourceDefinition.split('.');
      if (1 < sourceArray.length) {
        metadataExists = true;
        var metadataType = sourceArray[0].toLowerCase();
        var metadataName = sourceArray[1].toLowerCase();
        var metadataSubtable = 2 < sourceArray.length ? sourceArray[2].toLowerCase() : '';
        for (var _i57 = 0, _Object$entries57 = Object.entries(bslMetadata); _i57 < _Object$entries57.length; _i57++) {
          var _Object$entries57$_i = _slicedToArray(_Object$entries57[_i57], 2),
            key = _Object$entries57$_i[0],
            value = _Object$entries57$_i[1];
          if (value.hasOwnProperty(this.queryNameField) && value[this.queryNameField].toLowerCase() == metadataType) {
            if (0 < Object.keys(value.items).length) {
              for (var _i58 = 0, _Object$entries58 = Object.entries(value.items); _i58 < _Object$entries58.length; _i58++) {
                var _Object$entries58$_i = _slicedToArray(_Object$entries58[_i58], 2),
                  ikey = _Object$entries58$_i[0],
                  ivalue = _Object$entries58$_i[1];
                if (ikey.toLowerCase() == metadataName) {
                  if (ivalue.hasOwnProperty('properties')) {
                    if (ivalue.hasOwnProperty('tabulars') && 3 == sourceArray.length) {
                      for (var _i59 = 0, _Object$entries59 = Object.entries(ivalue.tabulars); _i59 < _Object$entries59.length; _i59++) {
                        var _Object$entries59$_i = _slicedToArray(_Object$entries59[_i59], 2),
                          tkey = _Object$entries59$_i[0],
                          tvalue = _Object$entries59$_i[1];
                        if (tkey.toLowerCase() == metadataSubtable) {
                          this.addStandardTabularAttributesToQuerySuggestions(suggestions, key + '.' + ikey);
                          this.fillSuggestionsForMetadataItemInQuery(suggestions, tvalue, '');
                        }
                      }
                    } else {
                      this.fillSuggestionsForMetadataItemInQuery(suggestions, ivalue, metadataSubtable);
                    }
                  } else if (ivalue.hasOwnProperty('tables') && 3 < sourceArray.length && value[this.queryNameField + '_tables'].toLowerCase() == metadataSubtable) {
                    var tableName = sourceArray[3].toLowerCase();
                    for (var _i60 = 0, _Object$entries60 = Object.entries(ivalue.tables.items); _i60 < _Object$entries60.length; _i60++) {
                      var _Object$entries60$_i = _slicedToArray(_Object$entries60[_i60], 2),
                        _tkey = _Object$entries60$_i[0],
                        _tvalue = _Object$entries60$_i[1];
                      if (_tkey.toLowerCase() == tableName) {
                        this.fillSuggestionsForMetadataItemInQuery(suggestions, _tvalue, '');
                      }
                    }
                  } else requestMetadata(value.name.toLowerCase() + '.' + ikey.toLowerCase());
                }
              }
            } else {
              requestMetadata(value.name.toLowerCase());
            }
          }
        }
      }
      return metadataExists;
    }

    /**
     * Fills array of completion for temporary table
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {string} sourceDefinition source string definition
     * @param {position} startPosition the begining of current query
     */
  }, {
    key: "getQueryFieldsCompletionForTempTable",
    value: function getQueryFieldsCompletionForTempTable(suggestions, sourceDefinition, startPosition) {
      var tableExists = false;

      // Let's find definition for temporary table
      var intoMatch = Finder.findPreviousMatch(this.model, '(?:поместить|into)\\s+' + sourceDefinition, startPosition);
      if (intoMatch) {
        // Now we need to find start of this query
        var position = new monaco.Position(intoMatch.range.startLineNumber, intoMatch.range.startColumn);
        var startMatch = Finder.findPreviousMatch(this.model, '(?:выбрать|select)', position);
        if (startMatch) {
          // Searching field's definition between select...into
          var searchRange = new monaco.Range(startMatch.range.startLineNumber, 1, intoMatch.range.startLineNumber, 1);
          var matches = Finder.findMatches(this.model, "^.*(?:\u043A\u0430\u043A|as)\\s+([a-zA-Z0-9\u0410-\u044F_]*?),?$");
          matches = matches.concat(Finder.findMatches(this.model, "^\\s*[a-zA-Z0-9\u0410-\u044F_]*\\.([a-zA-Z0-9\u0410-\u044F_]*?)[,\\s]*$", searchRange));
          if (matches) {
            for (var idx = 0; idx < matches.length; idx++) {
              var match = matches[idx];
              var field = match.matches[match.matches.length - 1];
              if (field) {
                suggestions.push({
                  label: field,
                  kind: monaco.languages.CompletionItemKind.Enum,
                  insertText: field,
                  insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                });
                tableExists = true;
              }
            }
          }
        }
      }
      return tableExists;
    }

    /**
     * Updates context refs for chain of fields like
     * Номенклатура.НоменклатурнаяГруппа.Родитель.СпособУчетаНДС. <- there
     * It's nessasary for autocomplete complex fields in existing query
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {bool} allowChain allow or not call chain completion (to avoid looping)
     */
  }, {
    key: "getQueryFieldsChainCompletion",
    value: function getQueryFieldsChainCompletion(suggestions) {
      var match = Finder.findMatches(this.model, "[a-zA-Z0-9\u0410-\u044F]+", new monaco.Range(this.lineNumber, 1, this.lineNumber, this.column));
      if (match.length) {
        var back_pos = this.position;
        var back_exp = this.lastRawExpression;
        var prev_suggestions = [];
        for (var i = 0; i < match.length; i++) {
          var field = match[i];
          var field_name = field.matches[0].toLowerCase();
          var field_range = field.range;
          this.position = new monaco.Position(this.lineNumber, field_range.endColumn + 1);
          if (i == 0) {
            this.lastRawExpression = field_name;
            this.getQueryFieldsCompletion(prev_suggestions, false);
          } else {
            var command = false;
            var suggest_idx = 0;
            while (suggest_idx < prev_suggestions.length && !command) {
              var suggestion = prev_suggestions[suggest_idx];
              if (suggestion.insertText.toLowerCase() == field_name && suggestion.command) command = suggestion.command;
              suggest_idx++;
            }
            prev_suggestions = [];
            if (command && command.arguments.length) {
              var command_context = command.arguments[0];
              if (command_context.hasOwnProperty('data')) {
                var lineContextData = contextData.get(this.position.lineNumber);
                if (!lineContextData) {
                  contextData.set(this.position.lineNumber, new Map());
                }
                lineContextData = contextData.get(this.position.lineNumber);
                lineContextData.set(field_name, command_context.data);
                this.getRefCompletion(prev_suggestions);
              }
            }
          }
        }
        this.position = back_pos;
        this.lastRawExpression = back_exp;
        this.getRefCompletion(suggestions);
      }
    }

    /**
     * Fills array of completion for fields of querie's table
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {bool} allowChain allow or not call chain completion (to avoid looping)
     */
  }, {
    key: "getQueryFieldsCompletion",
    value: function getQueryFieldsCompletion(suggestions) {
      var allowChain = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
      var position = null;
      var last_expression = this.lastRawExpression;
      if (this.getLastCharacter() == '.' && last_expression) position = this.position;else if (last_expression && this.getLastNExpression(1) == '.') {
        position = new monaco.Position(this.lineNumber, this.column - last_expression.length);
        last_expression = this.getLastNExpression(2);
      }
      if (position) {
        // Let's find start of current query
        var startMatch = Finder.findPreviousMatch(this.model, '(?:выбрать|select)', position, false);
        if (startMatch) {
          // Now we need to find lastExpression definition
          var _position = new monaco.Position(startMatch.range.startLineNumber, startMatch.range.startColumn);

          // Temp table definition
          var sourceDefinition = '';
          var match = Finder.findNextMatch(this.model, "^[\\s\\t]*([a-zA-Z0-9\u0410-\u044F_]+)\\s+(?:\u043A\u0430\u043A|as)\\s+" + last_expression + '[\\s,\\n]*$', _position);
          if (match) {
            sourceDefinition = match.matches[1];
            this.getQueryFieldsCompletionForTempTable(suggestions, sourceDefinition, _position);
          } else {
            // Metadata table definition
            match = Finder.findNextMatch(this.model, '(?:из|from)[\\s\\S\\n]*?(?:как|as)\\s+' + last_expression + '[\\s,\\n]*$', _position);
            if (match) {
              // Searching the source
              _position = new monaco.Position(match.range.endLineNumber, match.range.endColumn);
              var bracket_match = this.model.findPrevBracket(_position);
              if (bracket_match && match.range.startLineNumber < bracket_match.range.startLineNumber) {
                _position = new monaco.Position(bracket_match.range.startLineNumber, bracket_match.range.startColumn);
                var brackets = editor.getModel().matchBracket(_position);
                if (brackets) {
                  brackets = brackets.sort();
                  var open = brackets[0],
                    close = brackets[1];
                  var bracket_range = new monaco.Range(open.startLineNumber, open.endColumn, close.startLineNumber, close.startColumn);
                  var bracket_text = this.model.getValueInRange(bracket_range);
                  var source_text = this.model.getValueInRange(match.range).replace(bracket_text, '');
                  var source_model = monaco.editor.createModel(source_text);
                  var model_range = source_model.getFullModelRange();
                  var model_position = new monaco.Position(model_range.endLineNumber, model_range.endColumn);
                  match = Finder.findPreviousMatch(source_model, "[a-zA-Z0-9\u0410-\u044F]+\\.[a-zA-Z0-9\u0410-\u044F_]+(?:\\.[a-zA-Z0-9\u0410-\u044F_]+)?(?:\\.[a-zA-Z0-9\u0410-\u044F_]+)?", model_position);
                } else match = null;
              } else match = Finder.findPreviousMatch(this.model, "[a-zA-Z0-9\u0410-\u044F]+\\.[a-zA-Z0-9\u0410-\u044F_]+(?:\\.[a-zA-Z0-9\u0410-\u044F_]+)?(?:\\.[a-zA-Z0-9\u0410-\u044F_]+)?", _position);
              if (match) {
                sourceDefinition = match.matches[0];
                this.getQueryFieldsCompletionForMetadata(suggestions, sourceDefinition);
              }
            }
          }
          if (!suggestions.length && allowChain) this.getQueryFieldsChainCompletion(suggestions);
        }
      }
    }

    /**
     * Returns virtual tables of register depending on the register's type
     * 
     * @param {string} type of register like balance, turnovers, periodical
     *	 
     * @returns {array} array of names
     */
  }, {
    key: "getRegisterVirtualTables",
    value: function getRegisterVirtualTables(type) {
      var tables = {};
      if (engLang) {
        if (type == 'periodical') {
          tables = {
            "SliceLast": "SliceLast",
            "SliceFirst": "SliceFirst"
          };
        } else if (type == 'balance') {
          tables = {
            "Turnovers": "Turnovers",
            "Balance": "Balance",
            "BalanceAndTurnovers": "BalanceAndTurnovers"
          };
        } else if (type == 'turnovers') {
          tables = {
            "Turnovers": "Turnovers"
          };
        } else if (type == 'accounting') {
          tables = {
            "RecordsWithExtDimensions": "RecordsWithExtDimensions",
            "Turnovers": "Turnovers",
            "DrCrTurnovers": "DrCrTurnovers",
            "Balance": "Balance",
            "BalanceAndTurnovers": "BalanceAndTurnovers",
            "ExtDimensions": "ExtDimensions"
          };
        } else if (type == 'action_period') {
          tables = {
            "Base": "Base",
            "ScheduleData": "ScheduleData",
            "ActualActionPeriod": "ActualActionPeriod"
          };
        } else if (type == 'noaction_period') {
          tables = {
            "Base": "Base"
          };
        }
      } else {
        if (type == 'periodical') {
          tables = {
            "СрезПоследних": "СрезПоследних",
            "СрезПервых": "СрезПервых"
          };
        } else if (type == 'balance') {
          tables = {
            "Обороты": "Обороты",
            "Остатки": "Остатки",
            "ОстаткиИОбороты": "ОстаткиИОбороты"
          };
        } else if (type == 'turnovers') {
          tables = {
            "Обороты": "Обороты"
          };
        } else if (type == 'accounting') {
          tables = {
            "ДвиженияССубконто": "ДвиженияССубконто",
            "Обороты": "Обороты",
            "ОборотыДт": "ОборотыДт",
            "Остатки": "Остатки",
            "ОстаткиИОбороты": "ОстаткиИОбороты",
            "Субконто": "Субконто"
          };
        } else if (type == 'action_period') {
          tables = {
            "БазаНачисления": "БазаНачисления",
            "ДанныеГрафика": "ДанныеГрафика",
            "ФактическийПериодДействия": "ФактическийПериодДействия"
          };
        } else if (type == 'noaction_period') {
          tables = {
            "БазаНачисления": "БазаНачисления"
          };
        }
      }
      return tables;
    }

    /**
     * Fills array of completion for virtual tables of registers in source
     * or for tabulars of metadata object
     * 
     * @param {object} data objects from BSL-JSON dictionary
     * @param {string} metadataItem name of metadata item like (ЦеныНоменклатуры/ProductPrices, СвободныеОстатки/AvailableStock)
     * @param {array} suggestions array of suggestions for provideCompletionItems	 	 
     */
  }, {
    key: "getQuerySourceMetadataTabularsRegTempraryTables",
    value: function getQuerySourceMetadataTabularsRegTempraryTables(data, metadataItem, suggestions) {
      for (var _i61 = 0, _Object$entries61 = Object.entries(data.items); _i61 < _Object$entries61.length; _i61++) {
        var _Object$entries61$_i = _slicedToArray(_Object$entries61[_i61], 2),
          ikey = _Object$entries61$_i[0],
          ivalue = _Object$entries61$_i[1];
        if (ikey.toLowerCase() == metadataItem.toLowerCase()) {
          if (ivalue.hasOwnProperty('type')) {
            var tables = this.getRegisterVirtualTables(ivalue.type);
            for (var _i62 = 0, _Object$entries62 = Object.entries(tables); _i62 < _Object$entries62.length; _i62++) {
              var _Object$entries62$_i = _slicedToArray(_Object$entries62[_i62], 2),
                tkey = _Object$entries62$_i[0],
                tvalue = _Object$entries62$_i[1];
              suggestions.push({
                label: tkey,
                kind: monaco.languages.CompletionItemKind.Unit,
                insertText: tvalue,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
              });
            }
          } else if (ivalue.hasOwnProperty('tabulars')) {
            for (var _i63 = 0, _Object$entries63 = Object.entries(ivalue.tabulars); _i63 < _Object$entries63.length; _i63++) {
              var _Object$entries63$_i = _slicedToArray(_Object$entries63[_i63], 2),
                _tkey2 = _Object$entries63$_i[0],
                _tvalue2 = _Object$entries63$_i[1];
              suggestions.push({
                label: _tkey2,
                kind: monaco.languages.CompletionItemKind.Unit,
                insertText: _tkey2,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
              });
            }
          }
        }
      }
    }

    /**
     * Fills array of completion for external data as source
     * 
     * @param {object} externalData object with external data
     * @param {string} sourceItem name of source item
     * @param {string} sourceSubitem name of source subitem
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getQuerySourceForExternalData",
    value: function getQuerySourceForExternalData(externalData, sourceItem, sourceSubitem, suggestions, kind) {
      for (var _i64 = 0, _Object$entries64 = Object.entries(externalData.items); _i64 < _Object$entries64.length; _i64++) {
        var _Object$entries64$_i = _slicedToArray(_Object$entries64[_i64], 2),
          key = _Object$entries64$_i[0],
          value = _Object$entries64$_i[1];
        if (key.toLowerCase() == sourceItem) {
          var tables_label = externalData[this.queryNameField + '_tables'];
          if (sourceSubitem) {
            sourceSubitem = sourceSubitem.replace('.', '');
            if (tables_label.toLowerCase() == sourceSubitem) {
              for (var _i65 = 0, _Object$entries65 = Object.entries(value.tables.items); _i65 < _Object$entries65.length; _i65++) {
                var _Object$entries65$_i = _slicedToArray(_Object$entries65[_i65], 2),
                  ikey = _Object$entries65$_i[0],
                  ivalue = _Object$entries65$_i[1];
                suggestions.push({
                  label: ikey,
                  kind: kind,
                  insertText: ikey,
                  insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
                });
              }
            }
          } else {
            suggestions.push({
              label: tables_label,
              kind: kind,
              insertText: tables_label,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
            });
          }
        }
      }
    }

    /**
     * Fills array of completion for source of table
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getQuerySourceMetadataCompletion",
    value: function getQuerySourceMetadataCompletion(metadataName, metadataItem, metadataFunc, suggestions, kind, maxLevel) {
      var sourceExist = false;
      for (var _i66 = 0, _Object$entries66 = Object.entries(bslMetadata); _i66 < _Object$entries66.length; _i66++) {
        var _Object$entries66$_i = _slicedToArray(_Object$entries66[_i66], 2),
          key = _Object$entries66$_i[0],
          value = _Object$entries66$_i[1];
        if (value.hasOwnProperty(this.queryNameField) && value[this.queryNameField].toLowerCase() == metadataName.toLowerCase()) {
          sourceExist = true;
          if (!metadataItem) {
            if (Object.keys(value.items).length != 0) {
              for (var _i67 = 0, _Object$entries67 = Object.entries(value.items); _i67 < _Object$entries67.length; _i67++) {
                var _Object$entries67$_i = _slicedToArray(_Object$entries67[_i67], 2),
                  ikey = _Object$entries67$_i[0],
                  ivalue = _Object$entries67$_i[1];
                var label = ikey;
                suggestions.push({
                  label: ikey,
                  kind: kind,
                  insertText: label,
                  insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
                  command: {
                    id: 'vs.editor.ICodeEditor:1:requestMetadata',
                    arguments: [{
                      "metadata": value.name.toLowerCase() + '.' + label.toLowerCase()
                    }]
                  }
                });
              }
            } else {
              requestMetadata(value.name.toLowerCase());
            }
          } else if (key == 'externalDataSources') {
            this.getQuerySourceForExternalData(value, metadataItem, metadataFunc, suggestions, kind);
          } else if (!metadataFunc && 2 < maxLevel) {
            this.getQuerySourceMetadataTabularsRegTempraryTables(value, metadataItem, suggestions);
          }
        }
      }
      return sourceExist;
    }

    /**
     * Fills array of completion for temporary tables in source
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 	 
     */
  }, {
    key: "getQuerySourceTempraryTablesCompletion",
    value: function getQuerySourceTempraryTablesCompletion(suggestions) {
      var sourceExist = false;
      var startMatch = Finder.findPreviousMatch(this.model, '(?:выбрать|select)', this.position);
      if (startMatch) {
        var matches = Finder.findMatches(this.model, "(?:\u043F\u043E\u043C\u0435\u0441\u0442\u0438\u0442\u044C|into)\\s+([a-zA-Z0-9\u0410-\u044F_]+)");
        if (matches) {
          for (var idx = 0; idx < matches.length; idx++) {
            var match = matches[idx];
            if (match.range.startLineNumber < startMatch.range.startLineNumber) {
              var tableName = match.matches[match.matches.length - 1];
              suggestions.push({
                label: tableName,
                kind: monaco.languages.CompletionItemKind.Unit,
                insertText: tableName,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
              });
              sourceExist = true;
            }
          }
        }
      }
      return sourceExist;
    }
  }, {
    key: "getQueryMetadataSources",
    value: function getQueryMetadataSources(suggestions, kind) {
      var sourceExist = false;
      for (var _i68 = 0, _Object$entries68 = Object.entries(bslMetadata); _i68 < _Object$entries68.length; _i68++) {
        var _Object$entries68$_i = _slicedToArray(_Object$entries68[_i68], 2),
          key = _Object$entries68$_i[0],
          value = _Object$entries68$_i[1];
        if (value.hasOwnProperty(this.queryNameField)) {
          var source = value[this.queryNameField];
          suggestions.push({
            label: source,
            kind: kind,
            insertText: source,
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
          });
          sourceExist = true;
        }
      }
      return sourceExist;
    }

    /**
     * Fills array of completion for source of table
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getQuerySourceCompletion",
    value: function getQuerySourceCompletion(suggestions, kind) {
      var sourceExist = false;
      var fromTriggers = ['из', 'соединение', 'from', 'join'];
      var lastWord = this.getLastSeparatedWord();
      if (lastWord) {
        if (fromTriggers.indexOf(lastWord.toLowerCase()) == -1) {
          var char = this.getLastCharInLine(this.lineNumber - 1);
          if (char == ',') {
            var fromMatch = Finder.findPreviousMatch(this.model, '(?:из|from)', this.position);
            if (fromMatch && fromMatch.range.startLineNumber < this.lineNumber) {
              var ignore_keywords = ['как', 'as', 'по', 'on'];
              lastWord = this.getLastWordWithTokenInRange('keyword', fromMatch.range.startLineNumber, 1, this.lineNumber, this.column - 1, ignore_keywords);
            }
          }
        }
        if (0 <= fromTriggers.indexOf(lastWord.toLowerCase())) {
          var pattern = /(.+?)(?:\.(.*?))?\.?(?:\.(.*?))?$/;
          var unclosed = this.unclosedString(this.textBeforePosition);
          var regex = pattern.exec(unclosed.string ? unclosed.string.slice(1) : this.lastExpression);
          var metadataName = regex && 1 < regex.length ? regex[1] : '';
          var metadataItem = regex && 2 < regex.length ? regex[2] : '';
          var metadataFunc = regex && 3 < regex.length ? regex[3] : '';
          if (metadataName != '.') {
            sourceExist = this.getQuerySourceMetadataCompletion(metadataName, metadataItem, metadataFunc, suggestions, kind, 3);
            if (!sourceExist) {
              // suggestion for metadata sources like (catalog, document, etc.)
              sourceExist = this.getQueryMetadataSources(suggestions, kind);
              // suggestion for temporary tables
              sourceExist = Math.max(sourceExist, this.getQuerySourceTempraryTablesCompletion(suggestions));
            }
          }
        }
      }
      return sourceExist;
    }

    /**
     * Determines if the current position is suitable for
     * showing a table name
     * 
     * @returns {bool}
     */
  }, {
    key: "isSuitablePlaceForQueryTable",
    value: function isSuitablePlaceForQueryTable() {
      var isSuitable = false;
      if (this.getLastCharacter() != '.' && this.lastExpression.indexOf('&') < 0) {
        var word = this.model.getWordUntilPosition(this.position).word;
        var line_content = this.model.getLineContent(this.lineNumber);
        line_content = line_content.substr(0, this.column - word.length - 1);
        var pattern = /.*(,|=|\(|по|on|выбрать|select|когда|when|тогда|then|иначе|else|где|where|и|and|или|or)/i;
        line_content = line_content.replace(pattern, '').trim();
        isSuitable = !line_content;
      }
      return isSuitable;
    }

    /**
     * Fills array of completion for tables in the current query
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getQueryTablesCompletion",
    value: function getQueryTablesCompletion(suggestions, kind) {
      if (this.isSuitablePlaceForQueryTable()) {
        // Let's find start of current query
        var startMatch = Finder.findPreviousMatch(this.model, '(?:выбрать|select)', this.position);
        if (startMatch) {
          var template = '(?:из|from)\\s+(?:[\\s\\S]*?)(?:сгруппировать|объединить|упорядочить|имеющие|где|индексировать|havin|where|index|group|union|order|;)';
          var position = new monaco.Position(startMatch.range.startLineNumber, startMatch.range.startColumn);
          var fromMatch = Finder.findNextMatch(this.model, template, position);
          if (!fromMatch) {
            template = '(?:из|from)\\s+(?:[\\s\\S]*?)$';
            fromMatch = Finder.findNextMatch(this.model, template, position);
          }
          if (fromMatch && fromMatch.range.startLineNumber < startMatch.range.startLineNumber) {
            // This is loops to the beginning. Trying another template
            fromMatch = Finder.findNextMatch(this.model, '(?:из|from)\\s+(?:[\\s\\S]+)$', position);
          }
          if (fromMatch) {
            // Now we need to find tables definitions
            var range = new monaco.Range(fromMatch.range.startLineNumber, 1, fromMatch.range.endLineNumber, fromMatch.range.endColumn);
            var matches = Finder.findMatches(this.model, "\\s+(?:\u043A\u0430\u043A|as)\\s+([a-zA-Z0-9\u0410-\u044F_]+)", range);
            for (var idx = 0; idx < matches.length; idx++) {
              var match = matches[idx];
              var tableName = match.matches[match.matches.length - 1];
              suggestions.push({
                label: tableName,
                kind: kind,
                insertText: tableName,
                insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
              });
            }
          }
        }
      }
    }

    /**
     * Fills array of completion for refs constructor (ССЫЛКА|REFS)
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems	 
     * @param {CompletionItemKind} kind - monaco.languages.CompletionItemKind (class, function, constructor etc.)
     */
  }, {
    key: "getQueryRefCompletion",
    value: function getQueryRefCompletion(suggestions, kind) {
      var pattern = /(.+?)(?:\.(.*?))?$/;
      var unclosed = this.unclosedString(this.textBeforePosition);
      var lastExpression = this.lastExpression;
      lastExpression = lastExpression.replace(/(ссылка|refs)/gi, '');
      var regex = pattern.exec(unclosed.string ? unclosed.string.slice(1) : lastExpression);
      var metadataName = regex && 1 < regex.length ? regex[1] : '';
      var metadataItem = regex && 2 < regex.length ? regex[2] : '';
      if (!metadataItem && this.getLastCharacter() != '.') this.getQueryMetadataSources(suggestions, kind);else this.getQuerySourceMetadataCompletion(metadataName, metadataItem, '', suggestions, kind, 2);
    }

    /**
     * Returns completion array from customSuggestions
     * 
     * @param {bool} erase on not customSuggestions
     * 
     * @returns {array} array of completion
     */
  }, {
    key: "getCustomSuggestions",
    value: function getCustomSuggestions(erase) {
      var suggestions = [];
      if (customSuggestions.length) {
        suggestions = customSuggestions.slice();
        editor.previousCustomSuggestions = _toConsumableArray(suggestions);
        if (erase) customSuggestions = [];
        if (editor.showSnippetsOnCustomSuggestions) {
          var snippents_collection = snippets;
          if (isQueryMode()) snippents_collection = querySnippets;
          if (isDCSMode()) snippents_collection = DCSSnippets;
          this.getSnippets(suggestions, snippents_collection, true);
        }
      }
      return suggestions;
    }

    /**
     * Determines if the current position is suitable to
     * suggest an alias for field/table
     * 
     * @returns {bool}
     */
  }, {
    key: "isSuitablePlaceForQueryAlias",
    value: function isSuitablePlaceForQueryAlias() {
      var isSuitable = false;
      if (this.lastExpression == 'as' || this.lastExpression == 'как') {
        if (this.getLastNExpression(2) == '.') {
          var text_after = this.model.getValueInRange({
            startLineNumber: this.lineNumber,
            startColumn: this.column,
            endLineNumber: this.lineNumber,
            endColumn: this.model.getLineMaxColumn(this.lineNumber)
          }).trim();
          isSuitable = !text_after || text_after.startsWith(',');
        }
      }
      return isSuitable;
    }

    /**
     * Fills array of completion for table alias or field alias
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     */
  }, {
    key: "getQueryAliasCompletion",
    value: function getQueryAliasCompletion(suggestions) {
      if (this.isSuitablePlaceForQueryAlias()) {
        var position = this.position;
        while (!this.model.getWordUntilPosition(position).word && 1 < position.column) {
          position = new monaco.Position(position.lineNumber, position.column - 1);
        }
        var data = this.model.getValueInRange({
          startLineNumber: position.lineNumber,
          startColumn: 1,
          endLineNumber: position.lineNumber,
          endColumn: position.column - this.lastExpression.length - 1
        }).trim().split('.');
        var label = data.pop().replace(/[\(\)]/g, '');
        suggestions.push({
          label: label,
          kind: monaco.languages.CompletionItemKind.Field,
          insertText: label,
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
        });
      }
    }

    /**
     * Completion provider for query language	
     * 
     * @returns {array} array of completion
     */
  }, {
    key: "getQueryCompletion",
    value: function getQueryCompletion(context) {
      var suggestions = [];
      var trigger_char = context && context.triggerCharacter ? context.triggerCharacter : '';
      if (trigger_char == ' ') {
        this.getQueryAliasCompletion(suggestions);
        if (!suggestions.length) ;
        this.getCastDelimiter(suggestions);
      } else {
        suggestions = this.getCustomSuggestions(true);
        if (!suggestions.length && !editor.disableNativeSuggestions) {
          var interrupt = false;
          if (this.requireQueryValue()) {
            this.getQueryValuesCompletion(suggestions, bslQuery.values, monaco.languages.CompletionItemKind.Enum);
            interrupt = true;
          }
          if (!interrupt && this.requireQueryRef()) {
            this.getQueryRefCompletion(suggestions, monaco.languages.CompletionItemKind.Enum);
            interrupt = true;
          }
          if (!interrupt && this.isItCastFunction()) {
            this.getCastValuesCompletion(suggestions, bslQuery.values);
            interrupt = true;
          }
          if (!interrupt && this.getCastDelimiter(suggestions)) {
            interrupt = true;
          }
          if (!interrupt && !this.getQuerySourceCompletion(suggestions, monaco.languages.CompletionItemKind.Enum)) {
            var functions = null;
            if (this.lastOperator != '"') {
              functions = this.getQueryFunctions(bslQuery);
              this.getRefCompletion(suggestions);
              this.getQueryTablesCompletion(suggestions, monaco.languages.CompletionItemKind.Class);
              this.getCustomObjectsCompletion(suggestions, bslMetadata.customObjects, monaco.languages.CompletionItemKind.Enum);
            }
            if (trigger_char == '&') this.getQueryParamsCompletion(suggestions, monaco.languages.CompletionItemKind.Enum);
            this.getQueryFieldsCompletion(suggestions);
            if (this.lastExpression.indexOf('.') < 0) {
              this.getQueryCommonCompletion(suggestions, monaco.languages.CompletionItemKind.Module);
              if (functions) this.getCommonCompletion(suggestions, functions, monaco.languages.CompletionItemKind.Function, true);
            }
            this.getSnippets(suggestions, querySnippets, false);
            this.getQueryAliasCompletion(suggestions);
          }
        }
      }
      if (suggestions.length) return {
        suggestions: suggestions
      };else return [];
    }

    /**
     * Completion provider for DCS language	 
     * 
     * @returns {array} array of completion
     */
  }, {
    key: "getDCSCompletion",
    value: function getDCSCompletion() {
      var suggestions = this.getCustomSuggestions(true);
      if (!suggestions.length && !editor.disableNativeSuggestions) {
        if (!this.requireQueryValue()) {
          if (this.lastOperator != '"') {
            this.getFillSuggestionsFromArray(suggestions, languages.bsl.languageDef.rules.DCSExp, monaco.languages.CompletionItemKind.Module, false);
            this.getFillSuggestionsFromArray(suggestions, languages.dcs.languageDef.rules.characteristics, monaco.languages.CompletionItemKind.Module, false);
            var functions = this.getQueryFunctions(bslDCS);
            this.getCommonCompletion(suggestions, functions, monaco.languages.CompletionItemKind.Function, true);
            this.getCustomObjectsCompletion(suggestions, bslMetadata.customObjects, monaco.languages.CompletionItemKind.Enum);
            this.getRefCompletion(suggestions);
            this.getSnippets(suggestions, DCSSnippets, false);
            this.getCommonModulesCompletion(suggestions);
          }
        } else {
          this.getQueryValuesCompletion(suggestions, bslQuery.values, monaco.languages.CompletionItemKind.Enum);
        }
      }
      if (suggestions.length) return {
        suggestions: suggestions
      };else return [];
    }

    /**
     * Returns array of parametrs as described in JSON-dictionary
     * for current node (method)
     *  
     * @param {object} method - node from BSL-JSON dictionary
     * 
     * @returns {array} array of method`s parameters
     */
  }, {
    key: "getMethodsSignature",
    value: function getMethodsSignature(method) {
      var signatures = [];
      if (method.hasOwnProperty('signature')) {
        for (var _i69 = 0, _Object$entries69 = Object.entries(method.signature); _i69 < _Object$entries69.length; _i69++) {
          var _Object$entries69$_i = _slicedToArray(_Object$entries69[_i69], 2),
            skey = _Object$entries69$_i[0],
            svalue = _Object$entries69$_i[1];
          if (svalue.hasOwnProperty('СтрокаПараметров') && svalue.hasOwnProperty('Параметры')) {
            var sig_label = svalue.СтрокаПараметров;
            var clear_label = this.getClearSignatureLabel(sig_label);
            var sig_params = clear_label.split(',');
            var signature = {
              label: sig_label,
              parameters: []
            };
            var param_index = 0;
            for (var _i70 = 0, _Object$entries70 = Object.entries(svalue.Параметры); _i70 < _Object$entries70.length; _i70++) {
              var _Object$entries70$_i = _slicedToArray(_Object$entries70[_i70], 2),
                pkey = _Object$entries70$_i[0],
                pvalue = _Object$entries70$_i[1];
              var param_label = param_index < sig_params.length ? sig_params[param_index].trim() : pkey;
              signature.parameters.push({
                label: param_label,
                documentation: pvalue
              });
              param_index++;
            }
            signatures.push(signature);
          }
        }
      }
      return signatures;
    }

    /**
     * Returns array of signatures as described in JSON-dictionary
     * for current node (class)
     *  
     * @param {object} elem - node from BSL-JSON dictionary
     * 
     * @returns {array} array of signatures
     */
  }, {
    key: "getConstructSignature",
    value: function getConstructSignature(elem) {
      var signatures = [];
      if (elem.hasOwnProperty('constructors')) {
        for (var _i71 = 0, _Object$entries71 = Object.entries(elem.constructors); _i71 < _Object$entries71.length; _i71++) {
          var _Object$entries71$_i = _slicedToArray(_Object$entries71[_i71], 2),
            ckey = _Object$entries71$_i[0],
            cvalue = _Object$entries71$_i[1];
          if (cvalue.hasOwnProperty('signature')) {
            var sig_label = cvalue.signature;
            var clear_label = this.getClearSignatureLabel(sig_label);
            var sig_params = clear_label.split(',');
            var signature = {
              label: sig_label,
              documentation: cvalue.hasOwnProperty('description') ? cvalue.description : '',
              parameters: []
            };
            if (cvalue.hasOwnProperty('params')) {
              var param_index = 0;
              for (var _i72 = 0, _Object$entries72 = Object.entries(cvalue.params); _i72 < _Object$entries72.length; _i72++) {
                var _Object$entries72$_i = _slicedToArray(_Object$entries72[_i72], 2),
                  pkey = _Object$entries72$_i[0],
                  pvalue = _Object$entries72$_i[1];
                var param_label = param_index < sig_params.length ? sig_params[param_index].trim() : pkey;
                signature.parameters.push({
                  label: param_label,
                  documentation: pvalue
                });
                param_index++;
              }
            }
            signatures.push(signature);
          }
        }
      }
      return signatures;
    }

    /**
     * Return an index of the active parameter
     * 
     * @returns {int} index
     */
  }, {
    key: "getSignatureActiveParameter",
    value: function getSignatureActiveParameter() {
      var unclosed_string = this.unclosedString(this.textBeforePosition).string;
      var is_query = isQueryMode() || isDCSMode();
      if (!is_query && this.isItStringLiteral()) {
        while (unclosed_string && unclosed_string.slice(-1) != '"') unclosed_string = unclosed_string.substr(0, unclosed_string.length - 1);
      }
      unclosed_string = unclosed_string.replace(/\(.*?\)/gi, '');
      unclosed_string = unclosed_string.replace(/\".*?\"/gi, '');
      return unclosed_string.split(',').length - 1;
    }

    /**
     * Finds signatures provided for current class
     * 
     * @param {SignatureHelpContext} context signature help context 
     * @param {object} data objects from BSL-JSON dictionary
     * 
     * @returns {SignatureHelp} helper with signatures
     */
  }, {
    key: "getClassSigHelp",
    value: function getClassSigHelp(context, data) {
      var helper = null;
      var method = context.methodName.toLowerCase().split('.');
      var className = method[0];
      var methodName = 1 < method.length ? method[1] : '';
      if (className) {
        for (var _i73 = 0, _Object$entries73 = Object.entries(data); _i73 < _Object$entries73.length; _i73++) {
          var _Object$entries73$_i = _slicedToArray(_Object$entries73[_i73], 2),
            key = _Object$entries73$_i[0],
            value = _Object$entries73$_i[1];
          if (value[this.nameField].toLowerCase() == className) {
            var signatures = [];
            if (methodName && value.hasOwnProperty('methods')) {
              for (var _i74 = 0, _Object$entries74 = Object.entries(value.methods); _i74 < _Object$entries74.length; _i74++) {
                var _Object$entries74$_i = _slicedToArray(_Object$entries74[_i74], 2),
                  mkey = _Object$entries74$_i[0],
                  mvalue = _Object$entries74$_i[1];
                if (mvalue[this.nameField].toLowerCase() == methodName) {
                  signatures = signatures.concat(this.getMethodsSignature(mvalue));
                }
              }
            }
            signatures = signatures.concat(this.getConstructSignature(value));
            if (signatures.length) {
              helper = {
                activeParameter: context.activeParameter,
                activeSignature: 0,
                signatures: signatures
              };
            }
          }
        }
      }
      return helper;
    }

    /**
     * Finds metadata item by name
     * 
     * @param {object} data objects from BSL-JSON dictionary
     * @param {string} metadataName name of metadata type
     * @param {string} metadataItem name of metadata item
     * 
     * @returns {object} object containing metadata item
     */
  }, {
    key: "getMetadataItemByName",
    value: function getMetadataItemByName(data, metadataName, metadataItem) {
      for (var _i75 = 0, _Object$entries75 = Object.entries(data); _i75 < _Object$entries75.length; _i75++) {
        var _Object$entries75$_i = _slicedToArray(_Object$entries75[_i75], 2),
          key = _Object$entries75$_i[0],
          value = _Object$entries75$_i[1];
        if (value.hasOwnProperty(this.nameField)) {
          if (value.name.toLowerCase() == metadataName || value.name_en.toLowerCase() == metadataName) {
            for (var _i76 = 0, _Object$entries76 = Object.entries(value.items); _i76 < _Object$entries76.length; _i76++) {
              var _Object$entries76$_i = _slicedToArray(_Object$entries76[_i76], 2),
                ikey = _Object$entries76$_i[0],
                ivalue = _Object$entries76$_i[1];
              if (ikey.toLowerCase() == metadataItem.toLowerCase()) {
                return {
                  node: value,
                  child: ivalue
                };
              }
            }
          }
        }
      }
      return null;
    }

    /**
     * Finds signatures provided for metadata subitem`s methods
     * like Write, Unlock
     * 
     * @param {SignatureHelpContext} context signature help context 
     * @param {object} data objects from BSL-JSON dictionary
     * 
     * @returns {SignatureHelp} helper with signatures
     */
  }, {
    key: "getMetadataItemSigHelp",
    value: function getMetadataItemSigHelp(context, data) {
      var helper = null;
      var method = context.methodName.toLowerCase().split('.');
      if (method.length == 2) {
        var fullText = this.getFullTextBeforePosition();
        var regex = null;
        try {
          regex = new RegExp(method.shift() + '\\s*=\\s*(.*)\\(.*\\);', 'gi');
        } catch (_unused) {
          return helper;
        }
        regex = regex.exec(fullText);
        if (regex && 1 < regex.length) {
          regex = /(.+?)(?:\.(.*?))?\.?(?:\.(.*?))?\(?$/.exec(regex[1]);
          var metadataName = regex && 1 < regex.length ? regex[1] : '';
          var metadataItem = regex && 2 < regex.length ? regex[2] : '';
          var metadataFunc = regex && 3 < regex.length ? regex[3] : '';
          if (metadataName && metadataItem && metadataFunc) {
            metadataFunc = method.shift();
            if (metadataFunc) {
              var item = this.getMetadataItemByName(data, metadataName, metadataItem);
              if (item && item.node.hasOwnProperty('objMethods')) {
                for (var _i77 = 0, _Object$entries77 = Object.entries(item.node.objMethods); _i77 < _Object$entries77.length; _i77++) {
                  var _Object$entries77$_i = _slicedToArray(_Object$entries77[_i77], 2),
                    mkey = _Object$entries77$_i[0],
                    mvalue = _Object$entries77$_i[1];
                  if (mvalue[this.nameField].toLowerCase() == metadataFunc) {
                    var signatures = this.getMethodsSignature(mvalue);
                    if (signatures.length) {
                      helper = {
                        activeParameter: context.activeParameter,
                        activeSignature: 0,
                        signatures: signatures
                      };
                    }
                  }
                }
              }
            }
          }
        }
      }
      return helper;
    }

    /**
     * Finds signatures provided for metadata item methods
     * like FindByCode, CreateRecordManager by method type
     * like 'method', 'manager'
     * 
     * @param {SignatureHelpContext} context signature help context 
     * @param {object} object metadata object from BSL-JSON dictionary
     * @param {string} typeOfMethods type of method
     * @param {object} methodName method name for filtering
     * 
     * @returns {SignatureHelp} helper with signatures
     */
  }, {
    key: "getMetadataSigHelpByMethodType",
    value: function getMetadataSigHelpByMethodType(context, object, typeOfMethods, methodName) {
      var helper = null;
      if (object.hasOwnProperty(typeOfMethods)) {
        for (var _i78 = 0, _Object$entries78 = Object.entries(object[typeOfMethods]); _i78 < _Object$entries78.length; _i78++) {
          var _Object$entries78$_i = _slicedToArray(_Object$entries78[_i78], 2),
            mkey = _Object$entries78$_i[0],
            mvalue = _Object$entries78$_i[1];
          if (mvalue[this.nameField].toLowerCase() == methodName) {
            var signatures = this.getMethodsSignature(mvalue);
            if (signatures.length) {
              helper = {
                activeParameter: context.activeParameter,
                activeSignature: 0,
                signatures: signatures
              };
            }
          }
        }
      }
      return helper;
    }

    /**
     * Finds signatures provided for metadata item`s methods
     * like FindByCode, CreateRecordManager
     * 
     * @param {SignatureHelpContext} context signature help context 
     * @param {object} data objects from BSL-JSON dictionary
     * 
     * @returns {SignatureHelp} helper with signatures
     */
  }, {
    key: "getMetadataSigHelp",
    value: function getMetadataSigHelp(context, data) {
      var helper = null;
      var method = context.methodName.toLowerCase().split('.');
      var metadataName = method[0];
      var metadataItem = 1 < method.length ? method[1] : '';
      var metadataFunc = 2 < method.length ? method[2] : '';
      if (metadataFunc) {
        for (var _i79 = 0, _Object$entries79 = Object.entries(data); _i79 < _Object$entries79.length; _i79++) {
          var _Object$entries79$_i = _slicedToArray(_Object$entries79[_i79], 2),
            key = _Object$entries79$_i[0],
            value = _Object$entries79$_i[1];
          if (value.hasOwnProperty(this.nameField)) {
            if (value[this.nameField].toLowerCase() == metadataName) {
              helper = this.getMetadataSigHelpByMethodType(context, value, 'methods', metadataFunc);
              if (!helper && value.hasOwnProperty('items')) {
                for (var _i80 = 0, _Object$entries80 = Object.entries(value.items); _i80 < _Object$entries80.length; _i80++) {
                  var _Object$entries80$_i = _slicedToArray(_Object$entries80[_i80], 2),
                    ikey = _Object$entries80$_i[0],
                    ivalue = _Object$entries80$_i[1];
                  if (ikey.toLowerCase() == metadataItem) helper = this.getMetadataSigHelpByMethodType(context, ivalue, 'manager', metadataFunc);
                }
              }
            }
          }
        }
      } else {
        helper = this.getMetadataItemSigHelp(context, data);
      }
      return helper;
    }

    /**
     * Finds signatures provided for global functions	 
     * 
     * @param {SignatureHelpContext} context signature help context 
     * @param {object} data objects from BSL-JSON dictionary
     * 
     * @returns {SignatureHelp} helper with signatures
     */
  }, {
    key: "getCommonSigHelp",
    value: function getCommonSigHelp(context, data) {
      var helper = null;
      var funcName = context.methodName.toLowerCase();
      for (var _i81 = 0, _Object$entries81 = Object.entries(data); _i81 < _Object$entries81.length; _i81++) {
        var _Object$entries81$_i = _slicedToArray(_Object$entries81[_i81], 2),
          key = _Object$entries81$_i[0],
          value = _Object$entries81$_i[1];
        if (value[this.nameField].toLowerCase() == funcName) {
          var signatures = this.getMethodsSignature(value);
          if (signatures.length) {
            helper = {
              activeParameter: context.activeParameter,
              activeSignature: 0,
              signatures: signatures
            };
          }
        }
      }
      return helper;
    }

    /**
     * Fills array of completion for snippets	 
     * 
     * @param {array} suggestions array of suggestions for provideCompletionItems
     * @param {object} data objects from BSL-JSON dictionary
     * @param {bool} customSuggestions is it called from custom suggestions or not
     */
  }, {
    key: "getSnippets",
    value: function getSnippets(suggestions, data, customSuggestions) {
      if (this.word || customSuggestions) {
        for (var _i82 = 0, _Object$entries82 = Object.entries(data); _i82 < _Object$entries82.length; _i82++) {
          var _Object$entries82$_i = _slicedToArray(_Object$entries82[_i82], 2),
            key = _Object$entries82$_i[0],
            value = _Object$entries82$_i[1];
          if (key.toLowerCase().startsWith(this.word) || value.prefix.toLowerCase().startsWith(this.word) || customSuggestions) {
            suggestions.push({
              label: value.prefix,
              kind: monaco.languages.CompletionItemKind.Snippet,
              insertText: value.body,
              insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
              detail: key,
              documentation: {
                "value": this.prepareSnippetDocumentation(value.body)
              }
            });
          }
        }
      }
    }

    /**
     * Fills signatures provided from custom signatures	 
     * 
     * @param {SignatureHelpContext} context signature help context
     * 
     * @return {SignatureHelp} helper with signatures
     */
  }, {
    key: "getCustomSigHelp",
    value: function getCustomSigHelp(context) {
      var helper = null;
      var method = context.methodName.toLowerCase();
      for (var _i83 = 0, _Object$entries83 = Object.entries(customSignatures); _i83 < _Object$entries83.length; _i83++) {
        var _Object$entries83$_i = _slicedToArray(_Object$entries83[_i83], 2),
          key = _Object$entries83$_i[0],
          value = _Object$entries83$_i[1];
        if (key.toLowerCase() == method && value) {
          helper = {
            activeParameter: context.activeParameter,
            activeSignature: 0,
            signatures: value
          };
        }
      }
      return helper;
    }

    /**
     * Fills signatures provided for reference-type object
     * if a reference was found in the previous position
     * 
     * @param {SignatureHelpContext} context signature help context
     * 
     * @return {SignatureHelp} helper with signatures
     */
  }, {
    key: "getRefSigHelp",
    value: function getRefSigHelp(context) {
      var helper = null;
      var position = context.methodPosition;
      var lineContextData = contextData.get(position.lineNumber);
      var method = context.methodName.split('.').pop(0);
      var wordContext = null;
      if (lineContextData) {
        wordContext = lineContextData.get(method.toLowerCase());
        if (wordContext && wordContext.sig) {
          helper = {
            activeParameter: context.activeParameter,
            activeSignature: 0,
            signatures: wordContext.sig
          };
        }
      }
      return helper;
    }

    /**
     * Return an index of the active parameter
     * 
     * @param {string} signatureString string with method's params
     * 
     * @returns {int} index
     */
  }, {
    key: "getActiveParameterFromSignatureString",
    value: function getActiveParameterFromSignatureString(signatureString) {
      var is_query = isQueryMode() || isDCSMode();
      if (!is_query && this.isItStringLiteral()) {
        while (signatureString && signatureString.slice(-1) != '"') signatureString = signatureString.substr(0, signatureString.length - 1);
      }
      signatureString = signatureString.replace(/\(.*?\)/gi, '');
      signatureString = signatureString.replace(/\".*?\"/gi, '');
      return signatureString.split(',').length - 1;
    }

    /**
     * Determines if the current position is suitable for
     * showing a signature help
     * 
     * @returns {bool}
     */
  }, {
    key: "isSuitablePlaceForSigHelp",
    value: function isSuitablePlaceForSigHelp() {
      if (isQueryMode()) return !this.requireQueryValue();else if (isDCSMode()) return true;else return !this.isItStringLiteral();
    }

    /**
     * Returnes name of last method for signature help
     * 
     * @param {SignatureHelpContext} context signature help context
     * 
     * @returns {SignatureHelpContext} context
     */
  }, {
    key: "getLastSigMethod",
    value: function getLastSigMethod(context) {
      var method = '';
      var bracket = this.model.findMatchingBracketUp('(', this.position);
      if (bracket && this.isSuitablePlaceForSigHelp()) {
        var position = new monaco.Position(bracket.startLineNumber, bracket.startColumn);
        var data = this.model.getWordUntilPosition(position);
        while (data.word) {
          method = data.word + method;
          var _range = new monaco.Range(position.lineNumber, data.startColumn - 1, position.lineNumber, data.startColumn);
          var last_char = this.getLastCharacter(_range);
          if (last_char == '.') {
            method = '.' + method;
            position = new monaco.Position(position.lineNumber, data.startColumn - 1);
            data = this.model.getWordUntilPosition(position);
          } else {
            data.word = '';
          }
        }
        context.methodPosition = position;
        var range = new monaco.Range(bracket.startLineNumber, bracket.startColumn + 1, this.lineNumber, this.column);
        var params_text = this.model.getValueInRange(range);
        context.activeParameter = this.getActiveParameterFromSignatureString(params_text);
      }
      context.methodName = method;
      return context;
    }

    /**
     * Signature help provider
     * 
     * @param {SignatureHelpContext} context signature help context
     * 
     * @returns {object} helper
     */
  }, {
    key: "getSigHelp",
    value: function getSigHelp(context) {
      context = this.getLastSigMethod(context);
      if (context.methodName) {
        var helper = this.getCustomSigHelp(context);
        if (!editor.disableNativeSignatures) {
          if (!helper) helper = this.getRefSigHelp(context);
          if (!helper) helper = this.getMetadataSigHelp(context, bslMetadata);
          if (!helper) helper = this.getClassSigHelp(context, bslGlobals.classes);
          if (!helper) helper = this.getCommonSigHelp(context, bslGlobals.globalfunctions);
          if (!helper) helper = this.getCommonSigHelp(context, bslGlobals.customFunctions);
        }
        if (helper) {
          if (context && context.activeSignatureHelp) helper.activeSignature = context.activeSignatureHelp.activeSignature;
          return new SignatureHelpResult(helper);
        }
      }
    }

    /**
     * Signature help provider for query language
     * 
     * @param {SignatureHelpContext} context signature help context
     * 
     * @returns {object} helper
     */
  }, {
    key: "getQuerySigHelp",
    value: function getQuerySigHelp(context) {
      context = this.getLastSigMethod(context);
      if (context.methodName) {
        context = this.getLastSigMethod(context);
        var helper = this.getCustomSigHelp(context);
        if (!helper && !editor.disableNativeSignatures) {
          var functions = this.getQueryFunctions(bslQuery);
          helper = this.getCommonSigHelp(context, functions);
        }
        if (helper) return new SignatureHelpResult(helper);
      }
    }

    /**
       * Signature help provider for query language
       * 
     * @param {SignatureHelpContext} context signature help context
     * 
       * @returns {object} helper
       */
  }, {
    key: "getDCSSigHelp",
    value: function getDCSSigHelp(context) {
      context = this.getLastSigMethod(context);
      if (context.methodName) {
        var helper = this.getCustomSigHelp(context);
        if (!helper && !editor.disableNativeSignatures) {
          var functions = this.getQueryFunctions(bslDCS);
          helper = this.getCommonSigHelp(context, functions);
          if (!helper) {
            functions = this.getQueryFunctions(bslQuery);
            helper = this.getCommonSigHelp(context, functions);
          }
        }
        if (helper) return new SignatureHelpResult(helper);
      }
    }

    /**
     * Code lens provider
     * @param {ITextModel} model current model
     * @param {CancellationToken} token 
     * 
     * @returns {array} lenses
     */
  }, {
    key: "updateMetadata",
    value:
    /**
     * Updates bslMetadata from JSON-string which
     * was received from 1C
     * 
     * @param {string} metadata JSON-string with metadata info
     * 
     * @returns {true|object} true - metadata was updated, {errorDescription} - not
     */
    function updateMetadata(metadata, path) {
      try {
        var metadataObj = JSON.parse(metadata);
        if (path) {
          if (bslHelper.objectHasPropertiesFromArray(bslMetadata, path.split('.'))) {
            bslHelper.setObjectProperty(bslMetadata, path, metadataObj);
            return true;
          } else {
            throw new TypeError("Wrong path");
          }
        } else {
          if (metadataObj.hasOwnProperty('catalogs') || metadataObj.hasOwnProperty('customObjects')) {
            for (var _i84 = 0, _Object$entries84 = Object.entries(metadataObj); _i84 < _Object$entries84.length; _i84++) {
              var _Object$entries84$_i = _slicedToArray(_Object$entries84[_i84], 2),
                key = _Object$entries84$_i[0],
                value = _Object$entries84$_i[1];
              bslMetadata[key].items = value;
            }
            return true;
          } else {
            throw new TypeError("Wrong structure of metadata");
          }
        }
      } catch (e) {
        return {
          errorDescription: e.message
        };
      }
    }

    /**
     * Returns a function description from comment above
     *
     * @param {ITextModel} text model of module
     * @param {int} line of function definition
     *
     * @returns {string} the function description
     */
  }, {
    key: "getCustomHover",
    value:
    /**
     * Provider for custom hover popoup
     * 
     * @returns {object} - hover object or null
     */
    function getCustomHover() {
      var _this3 = this;
      var _loop5 = function _loop5() {
          var _Object$entries85$_i = _slicedToArray(_Object$entries85[_i85], 2),
            key = _Object$entries85$_i[0],
            value = _Object$entries85$_i[1];
          if (key.toLowerCase() == _this3.word && value) {
            var contents = [];
            if (_typeof(value) == "object") {
              value.forEach(function (val) {
                contents.push({
                  value: val
                });
              });
            } else {
              contents.push({
                value: value
              });
            }
            return {
              v: {
                range: new monaco.Range(_this3.lineNumber, _this3.column, _this3.lineNumber, _this3.model.getLineMaxColumn(_this3.lineNumber)),
                contents: contents
              }
            };
          }
        },
        _ret;
      for (var _i85 = 0, _Object$entries85 = Object.entries(customHovers); _i85 < _Object$entries85.length; _i85++) {
        _ret = _loop5();
        if (_ret) return _ret.v;
      }
      return null;
    }

    /**
     * Provider for hover popoup
     * 
     * @returns {object} - hover object or null
     */
  }, {
    key: "getHover",
    value: function getHover() {
      var hover = this.getCustomHover();
      if (!hover && !editor.disableNativeHovers) {
        for (var _i86 = 0, _Object$entries86 = Object.entries(bslGlobals); _i86 < _Object$entries86.length; _i86++) {
          var _Object$entries86$_i = _slicedToArray(_Object$entries86[_i86], 2),
            key = _Object$entries86$_i[0],
            value = _Object$entries86$_i[1];
          for (var _i87 = 0, _Object$entries87 = Object.entries(value); _i87 < _Object$entries87.length; _i87++) {
            var _Object$entries87$_i = _slicedToArray(_Object$entries87[_i87], 2),
              ikey = _Object$entries87$_i[0],
              ivalue = _Object$entries87$_i[1];
            if (ivalue.hasOwnProperty(this.nameField)) {
              if (ivalue[this.nameField].toLowerCase() == this.word) {
                var contents = [{
                  value: '**' + ivalue[this.nameField] + '**'
                }, {
                  value: ivalue.description
                }];
                if (ivalue.hasOwnProperty('returns')) {
                  contents.push({
                    value: 'Возвращает: ' + ivalue.returns
                  });
                }
                return {
                  range: new monaco.Range(this.lineNumber, this.column, this.lineNumber, this.model.getLineMaxColumn(this.lineNumber)),
                  contents: contents
                };
              }
            }
          }
        }
      }
      return hover;
    }

    /**
     * Returns query's text from current position
     * 
     * @returns {object} object with text and range or null
     */
  }, {
    key: "getQuery",
    value: function getQuery() {
      var matches = this.model.findMatches('(".*$(?:\\n(?:\\t|\\s)*\\|.*)+")', false, true, false, null, true);
      var idx = 0;
      var match = null;
      var queryFound = false;
      if (matches) {
        while (idx < matches.length && !queryFound) {
          match = matches[idx];
          queryFound = match.range.startLineNumber <= this.lineNumber && this.lineNumber <= match.range.endLineNumber;
          idx++;
        }
      }
      return queryFound ? {
        text: match.matches[match.matches.length - 1],
        range: match.range
      } : null;
    }

    /**
    	  * Returns format string's text from current position
    	  * 
    	  * @returns {object} object with text and range or null
    	  */
  }, {
    key: "getFormatString",
    value: function getFormatString() {
      var matches = this.model.findMatches('"(.+?)"', false, true, false, null, true);
      var idx = 0;
      var match = null;
      var stringFound = false;
      if (matches) {
        while (idx < matches.length && !stringFound) {
          match = matches[idx];
          stringFound = match.range.startLineNumber == this.lineNumber && this.lineNumber == match.range.endLineNumber && match.range.startColumn <= this.column && this.column <= match.range.endColumn;
          idx++;
        }
      }
      return stringFound ? {
        text: match.matches[0],
        range: match.range
      } : null;
    }

    /**
     * Finds min column in selected lines
     * 
     * @param {Selection} current selection
     * 
     * @returns {int} min column of selection
     */
  }, {
    key: "getMinColumn",
    value: function getMinColumn(selection) {
      var minColumn = 100000;
      for (var line = selection.startLineNumber; line <= selection.endLineNumber; line++) {
        minColumn = Math.min(minColumn, this.model.getLineFirstNonWhitespaceColumn(line));
      }
      return minColumn;
    }

    /**
     * Add prefix for every selected lines
     * 
     * @param {string} prefix
     * 
     */
  }, {
    key: "addPrefix",
    value: function addPrefix(prefix) {
      var selection = editor.getSelection();
      var minColumn = this.getMinColumn(selection);
      var oneLine = selection.startLineNumber == selection.endLineNumber;
      var maxLine = 0;
      for (var line = selection.startLineNumber; line <= selection.endLineNumber; line++) {
        if (!(line == selection.endLineNumber && this.column == 1 && this.lineNumber == line) || oneLine) {
          bslHelper.setText(prefix + this.model.getValueInRange({
            startLineNumber: line,
            startColumn: minColumn,
            endLineNumber: line,
            endColumn: this.model.getLineMaxColumn(line)
          }), {
            startLineNumber: line,
            startColumn: minColumn,
            endLineNumber: line,
            endColumn: this.model.getLineMaxColumn(line) + prefix.length
          }, false);
          maxLine = line;
        }
      }
      if (0 < maxLine) editor.setSelection(new monaco.Range(selection.startLineNumber, 1, maxLine, this.model.getLineMaxColumn(maxLine)));
    }

    /**
     * Removes prefix from every selected lines
     * 
     * @param {string} prefix
     * 
     */
  }, {
    key: "removePrefix",
    value: function removePrefix(prefix) {
      var selection = editor.getSelection();
      var maxLine = 0;
      for (var line = selection.startLineNumber; line <= selection.endLineNumber; line++) {
        var firsColumn = this.model.getLineFirstNonWhitespaceColumn(line);
        var startChars = this.model.getValueInRange({
          startLineNumber: line,
          startColumn: firsColumn,
          endLineNumber: line,
          endColumn: Math.min(firsColumn + prefix.length, this.model.getLineMaxColumn(line))
        });
        if (startChars == prefix) {
          bslHelper.setText(this.model.getValueInRange({
            startLineNumber: line,
            startColumn: firsColumn + prefix.length,
            endLineNumber: line,
            endColumn: this.model.getLineMaxColumn(line)
          }), {
            startLineNumber: line,
            startColumn: firsColumn,
            endLineNumber: line,
            endColumn: this.model.getLineMaxColumn(line)
          }, false);
          maxLine = line;
        }
      }
      if (0 < maxLine) editor.setSelection(new monaco.Range(selection.startLineNumber, 1, maxLine, this.model.getLineMaxColumn(maxLine)));
    }

    /**
     * Add comment for every selected lines
     */
  }, {
    key: "addComment",
    value: function addComment() {
      this.addPrefix('//');
    }

    /**
     * Removes comment from every selected lines
     */
  }, {
    key: "removeComment",
    value: function removeComment() {
      this.removePrefix('//');
    }

    /**
     * Add word wrap for every selected lines
     */
  }, {
    key: "addWordWrap",
    value: function addWordWrap() {
      this.addPrefix('|');
    }

    /**
     * Removes word wrap from every selected lines
     */
  }, {
    key: "removeWordWrap",
    value: function removeWordWrap() {
      this.removePrefix('|');
    }

    /**
     * Sets text to current position or range
     * @param {string} txt text to add
     * @param {Range|null} range null for current position or Range
     * @param {bool} usePadding true when need to allign block by fist column of position
     */
  }, {
    key: "findText",
    value:
    /**
     * Finds text in model and returns first line number
     * 
     * @param {string} string - searching string
     * 
     * @returns {int} line number
     */
    function findText(string) {
      var lineNumber = 0;
      var matches = this.model.findMatches(string);
      if (matches.length) lineNumber = matches[0].range.startLineNumber;
      return lineNumber;
    }

    /**
     * Returns array of words from string
     *  
     * @param {string} str string 
     * 
     * @returns {array} words 
     */
  }, {
    key: "onProvideHover",
    value:
    /**
     * Handler of hoverProvider
     * for EVENT_BEFORE_HOVER generation
     */
    function onProvideHover() {
      var fire_event = getOption('generateBeforeHoverEvent');
      if (fire_event) {
        var token = this.getLastToken();
        var params = {
          word: this.model.getWordAtPosition(this.position),
          token: token,
          line: this.lineNumber,
          column: this.column,
          altKey: altPressed,
          ctrlKey: ctrlPressed,
          shiftKey: shiftPressed
        };
        sendEvent('EVENT_BEFORE_HOVER', params);
      }
    }

    /**
     * Handler of completionProvider
     * for EVENT_BEFORE_SHOW_SUGGEST generation
     * @param {CompletionContext} context 
     * @param {object} list of completion 
     */
  }, {
    key: "onProvideCompletion",
    value: function onProvideCompletion(context, completion) {
      var fire_event = getOption('generateBeforeShowSuggestEvent');
      if (fire_event) {
        var rows = [];
        if (Object.keys(completion).length) {
          for (var _i88 = 0, _Object$entries88 = Object.entries(completion.suggestions); _i88 < _Object$entries88.length; _i88++) {
            var _Object$entries88$_i = _slicedToArray(_Object$entries88[_i88], 2),
              key = _Object$entries88$_i[0],
              value = _Object$entries88$_i[1];
            rows.push(value.label);
          }
        }
        var trigger = context.triggerCharacter;
        if (!trigger) {
          switch (editor.lastKeyCode) {
            case 1:
              trigger = 'backspace';
              break;
            case 10:
              trigger = 'space';
              break;
            default:
              trigger = undefined;
          }
        }
        generateEventWithSuggestData('EVENT_BEFORE_SHOW_SUGGEST', trigger, null, rows);
      }
    }

    /**
     * Looking for color in the global collection of colors
     * by it's name
     * @param {string} the name of color
     * 
     * @returns {object} color
     */
  }, {
    key: "generateDefinitionEvent",
    value:
    /**
     * Definition event generator
     * 
     */
    function generateDefinitionEvent() {
      if (editor.generateDefinitionEvent) {
        var expression = this.lastExpression;
        var last_exp_arr = expression.split('.');
        var full_exp_array = this.getRawExpressioArray();
        var module_name = '';
        var class_name = '';
        if (2 < full_exp_array.length && full_exp_array[full_exp_array.length - 2] == '.') class_name = full_exp_array[full_exp_array.length - 3];
        full_exp_array[full_exp_array.length - 1] = this.word;
        if (1 < last_exp_arr.length) {
          last_exp_arr[last_exp_arr.length - 1] = this.word;
          expression = last_exp_arr.join('.');
          var first_exp = last_exp_arr[0].toLocaleLowerCase();
          for (var _i89 = 0, _Object$entries89 = Object.entries(bslMetadata.commonModules.items); _i89 < _Object$entries89.length; _i89++) {
            var _Object$entries89$_i = _slicedToArray(_Object$entries89[_i89], 2),
              key = _Object$entries89$_i[0],
              value = _Object$entries89$_i[1];
            if (key.toLowerCase() == first_exp) {
              module_name = key;
              break;
            }
          }
        } else {
          for (var _i90 = 0, _Object$entries90 = Object.entries(bslMetadata.commonModules.items); _i90 < _Object$entries90.length; _i90++) {
            var _Object$entries90$_i = _slicedToArray(_Object$entries90[_i90], 2),
              _key3 = _Object$entries90$_i[0],
              _value2 = _Object$entries90$_i[1];
            if (_key3.toLowerCase() == this.word) {
              module_name = this.word;
              break;
            }
            if (_key3.toLowerCase() == class_name) {
              module_name = class_name;
              break;
            }
          }
        }
        if (module_name.toLowerCase() == class_name.toLowerCase()) class_name = '';
        var event_params = {
          word: this.word,
          expression: expression,
          module: module_name,
          class: class_name,
          line: this.lineNumber,
          column: this.column,
          expression_array: full_exp_array
        };
        sendEvent('EVENT_GET_DEFINITION', event_params);
      }
    }

    /**
     * Provide the definition of the symbol at the given position of code
     * 
     * @returns {array} Location[]
     */
  }, {
    key: "provideDefinition",
    value: function provideDefinition() {
      var location = null;
      if (this.word) {
        var exp_arr = this.lastExpression.split('.');
        if (exp_arr.length == 1) {
          var pattern = this.word + '\\s*=\\s*.*';
          var is_function = this.isItFunction();
          if (is_function) pattern = '(процедура|procedure|функция|function)\\s*' + this.word + '\\(';
          var position = new monaco.Position(this.lineNumber, 1);
          var match = Finder.findPreviousMatch(this.model, pattern, position, false);
          if (match && (is_function || match.range.startLineNumber < this.lineNumber)) {
            location = [{
              uri: this.model.uri,
              range: match.range
            }];
          }
        }
        this.generateDefinitionEvent();
      }
      return location;
    }

    /**
     * Provide the definition of the symbol at the given position of query
     * 
     * @returns {array} Location[]
     */
  }, {
    key: "provideQueryDefinition",
    value: function provideQueryDefinition() {
      var location = null;
      if (this.word) {
        if (this.wordHasCharsBefore('.')) {
          var pattern = '(as|как)\\s*' + this.word;
          var position = new monaco.Position(this.lineNumber, 1);
          var match = Finder.findPreviousMatch(this.model, pattern, position, false);
          if (match && match.range.startLineNumber < this.lineNumber) {
            location = [{
              uri: this.model.uri,
              range: match.range
            }];
          }
        } else if (this.wordHasCharsAfter('.')) {
          var _pattern = '(as|как)\\s*' + this.word;
          var _position2 = new monaco.Position(this.lineNumber, this.model.getLineMaxColumn(this.lineNumber));
          var _match = Finder.findNextMatch(this.model, _pattern, _position2, false);
          if (_match && _match.range.startLineNumber > this.lineNumber) {
            location = [{
              uri: this.model.uri,
              range: _match.range
            }];
          }
        } else {
          var _pattern2 = '(поместить|into)[\\s\\n\\t]*' + this.word;
          var _position3 = new monaco.Position(this.lineNumber, 1);
          var _match2 = Finder.findPreviousMatch(this.model, _pattern2, _position3, false);
          if (_match2 && _match2.range.startLineNumber < this.lineNumber) {
            location = [{
              uri: this.model.uri,
              range: _match2.range
            }];
          }
        }
      }
      return location;
    }
  }], [{
    key: "objectHasPropertiesFromArray",
    value: function objectHasPropertiesFromArray(obj, props) {
      for (var i = 0; i < props.length; i++) {
        if (!obj || !obj.hasOwnProperty(props[i])) {
          return false;
        }
        obj = obj[props[i]];
      }
      return true;
    }

    /**
     * Sets property of object
     * 
     * @param {Object} obj the object to setting property
     * @param {string} path the path to property
     * @param {Object} value the value of property
     */
  }, {
    key: "setObjectProperty",
    value: function setObjectProperty(obj, path, value) {
      if (Object(obj) !== obj) return obj;
      if (!Array.isArray(path)) path = path.toString().match(/[^.[\]]+/g) || [];
      path.slice(0, -1).reduce(function (a, c, i) {
        return Object(a[c]) === a[c] ? a[c] : a[c] = Math.abs(path[i + 1]) >> 0 === +path[i + 1] ? [] : {};
      }, obj)[path[path.length - 1]] = value;
      return obj;
    }
  }, {
    key: "getObjectByPath",
    value:
    /**
     * Returns object by path
     * 
     * @param {Object} obj global object (bslGlobal/bslMetadata/etc)
     * @param {array} path the path to object
     */
    function getObjectByPath(obj, path) {
      if (Object(obj) !== obj) return obj;
      if (!Array.isArray(path)) path = path.toString().match(/[^.[\]]+/g) || [];
      return path.slice(0, -1).reduce(function (a, c, i) {
        return Object(a[c]) === a[c] ? a[c] : a[c] = Math.abs(path[i + 1]) >> 0 === +path[i + 1] ? [] : {};
      }, obj)[path[path.length - 1]];
    }
  }, {
    key: "provideCodeLenses",
    value: function provideCodeLenses(model, token) {
      var lenses = [];
      customCodeLenses.forEach(function (value) {
        lenses.push({
          range: {
            startLineNumber: value.lineNumber,
            startColumn: value.column,
            endLineNumber: value.lineNumber,
            endColumn: value.column + value.text.length
          },
          command: {
            title: value.text
          }
        });
      });
      return {
        lenses: lenses,
        dispose: function dispose() {}
      };
    }
  }, {
    key: "parseFunctionDescription",
    value: function parseFunctionDescription(model, funcLineNumber) {
      var short_description = '';
      var full_description = '';
      var line_number = funcLineNumber - 1;
      while (0 < line_number && model.getValueInRange(new monaco.Range(line_number, 1, line_number, 3)) == '//') {
        line_number--;
      }
      line_number++;
      var matches = Finder.findMatches(model, 'параметры:', new monaco.Range(line_number, 1, funcLineNumber, 1));
      if (matches && matches.length) {
        var range = new monaco.Range(line_number, 1, matches[0].range.startLineNumber, matches[0].range.startColumn);
        short_description = model.getValueInRange(range);
      } else short_description = model.getValueInRange(new monaco.Range(line_number, 1, funcLineNumber, 1));
      full_description = model.getValueInRange(new monaco.Range(line_number, 1, funcLineNumber, 1));
      short_description = short_description.replace(/\/\//g, '').trim();
      full_description = full_description.replace(/\/\//g, '').trim();
      return {
        short: short_description,
        full: full_description
      };
    }

    /**
     * Returns params description from comment above
     *
     * @param {ITextModel} text model of module
     * @param {string} parametersStr string with parameters
     * @param {int} funcLineNumber line of function definition
     *
     * @returns {object} parameters
     */
  }, {
    key: "parseFunctionParameters",
    value: function parseFunctionParameters(model, parametersStr, funcLineNumber) {
      var sig_params = {};
      if (parametersStr) {
        var line_number = funcLineNumber - 1;
        var paramsExist = false;
        while (0 < line_number && !paramsExist && model.getValueInRange(new monaco.Range(line_number, 1, line_number, 3)) == '//') {
          line_number--;
          paramsExist = model.getValueInRange(new monaco.Range(line_number, 1, line_number, 3)) == '// Параметры:';
        }
        line_number++;
        var params = parametersStr.split(',');
        var range = new monaco.Range(line_number, 1, funcLineNumber, 1);
        var func_model = monaco.editor.createModel(model.getValueInRange(range));
        params.forEach(function (param) {
          var param_full_name = param.split('=')[0].trim();
          var param_name = param_full_name.replace(/знач\s+/gi, '');
          var pattern = '\/\/ параметры:[\\s\\SS\\n\\t]*?' + param_name + "([\\s\\SS\\n\\t]*?)(?://\\s{1,4}[a-zA-Z0-9\u0410-\u044F_])";
          var match = Finder.findMatches(func_model, pattern);
          var param_description = '';
          if (match && !match.length) {
            pattern = '\/\/ параметры:[\\s\\SS\\n\\t]*?' + param_name + '([\\s\\SS\\n\\t]*?)(?:\/\/\\s*$)';
            match = Finder.findMatches(func_model, pattern);
          }
          if (match && match.length) {
            param_description = match[0].matches[1];
            param_description = param_description.replace(/^\/\/*/gm, '');
            param_description = param_description.replace(/^\s*-\s*/gm, '');
            param_description = param_description.replace(/^\s*/gm, '');
          }
          sig_params[param_full_name] = param_description;
        });
      }
      return sig_params;
    }

    /**
     * Parsing a module text
     * 	 
     * @param {string} moduleText text of module	 
     * 
     * @returns {object} structure of module
     */
  }, {
    key: "parseModule",
    value: function parseModule(moduleText) {
      var count_matches = 0;
      var module = {};
      var model = monaco.editor.createModel(moduleText);
      var pattern = "(?:\u043F\u0440\u043E\u0446\u0435\u0434\u0443\u0440\u0430|\u0444\u0443\u043D\u043A\u0446\u0438\u044F|procedure|function)\\s+([a-zA-Z0-9\u0410-\u044F_]+)\\(([a-zA-Z0-9\u0410-\u044F_,\\s\\n=\"]*)\\)\\s+(?:\u044D\u043A\u0441\u043F\u043E\u0440\u0442|export)";
      var matches = Finder.findMatches(model, pattern);
      if (matches && matches.length) {
        count_matches = matches.length;
        for (var idx = 0; idx < matches.length; idx++) {
          var match = matches[idx];
          var method_name = match.matches[1];
          var params_str = match.matches[2];
          var description = this.parseFunctionDescription(model, match.range.startLineNumber);
          var sig_params = this.parseFunctionParameters(model, params_str, match.range.startLineNumber);
          var method = {
            name: method_name,
            name_en: method_name,
            description: description.full,
            detail: description.short,
            returns: ''
          };
          if (Object.keys(sig_params).length) {
            method['signature'] = {
              default: {
                СтрокаПараметров: "(" + params_str + ")",
                Параметры: sig_params
              }
            };
          }
          module[method_name] = method;
        }
      }
      return {
        module: module,
        count: count_matches
      };
    }

    /**
     * Parsing a module text and building bslMetadata structure
     * for common modules
     * 
     * @param {string} a name of common module
     * @param {string} a text of module
     * @param {bool} is modal global or not
     * 
     * @returns {int} count of matches (export functions)
     */
  }, {
    key: "parseCommonModule",
    value: function parseCommonModule(moduleName, moduleText, isGlobal) {
      var parse = this.parseModule(moduleText);
      if (parse.count) {
        if (isGlobal) {
          for (var _i91 = 0, _Object$entries91 = Object.entries(parse.module); _i91 < _Object$entries91.length; _i91++) {
            var _Object$entries91$_i = _slicedToArray(_Object$entries91[_i91], 2),
              key = _Object$entries91$_i[0],
              value = _Object$entries91$_i[1];
            bslGlobals.globalfunctions[key] = value;
          }
        } else bslMetadata.commonModules.items[moduleName] = parse.module;
      }
      return parse.count;
    }

    /**
     * Parsing a module text and building bslMetadata structure
     * for module of manager/object
     * 	 
     * @param {string} moduleText text of module
     * @param {string} path path to metadata-property
     * 
     * @returns {int} count of matches (export functions)
     */
  }, {
    key: "parseMetadataModule",
    value: function parseMetadataModule(moduleText, path) {
      var parse = this.parseModule(moduleText);
      var count = parse.count;
      if (count) {
        var path_array = path.split('.');
        path_array.pop();
        if (bslHelper.objectHasPropertiesFromArray(bslMetadata, path_array)) bslHelper.setObjectProperty(bslMetadata, path.split('.'), parse.module);else count = 0;
      }
      return count;
    }

    /**
     * Escapes special character in json-string
     * before parsing
     * 
     * @param {string} jsonString string to parsing
     * 
     * @returns {string} escaped string
     */
  }, {
    key: "escapeJSON",
    value: function escapeJSON(jsonString) {
      return jsonString.replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
    }

    /**
     * Updates snippets from JSON-string which
     * was received from 1C
     * 
     * @param {string} data JSON-string with snippets info
     * @param {boolean} replace whether or not to replace native snippents
     * 
     * @returns {true|object} true - snippets was updated, {errorDescription} - not
     */
  }, {
    key: "updateSnippets",
    value: function updateSnippets(data, replace) {
      try {
        var snippetsObj = JSON.parse(this.escapeJSON(data));
        if (snippetsObj.hasOwnProperty('snippets')) {
          if (replace) {
            snippets = snippetsObj.snippets;
          } else {
            for (var _i92 = 0, _Object$entries92 = Object.entries(snippetsObj.snippets); _i92 < _Object$entries92.length; _i92++) {
              var _Object$entries92$_i = _slicedToArray(_Object$entries92[_i92], 2),
                key = _Object$entries92$_i[0],
                value = _Object$entries92$_i[1];
              snippets[key] = value;
            }
          }
          return true;
        } else {
          throw new TypeError("Wrong structure of snippets");
        }
      } catch (e) {
        return {
          errorDescription: e.message
        };
      }
    }

    /**
     * Updates custom functions JSON-string which
     * was received from 1C
     * 
     * @param {string} snips JSON-string with function's definition	 
     * 
     * @returns {true|object} true - functions was updated, {errorDescription} - not
     */
  }, {
    key: "updateCustomFunctions",
    value: function updateCustomFunctions(data) {
      try {
        var funcObj = JSON.parse(data);
        if (funcObj.hasOwnProperty('customFunctions')) {
          bslGlobals.customFunctions = funcObj.customFunctions;
          return true;
        } else {
          throw new TypeError("Wrong structure of custom functions");
        }
      } catch (e) {
        return {
          errorDescription: e.message
        };
      }
    }

    /**
     * Finds blocks like conditions (if...endif) and loops (while...enddo)
     * when start column startString equal start column endString
     * 
     * @param {ITextModel} current model of editor
     * @param {string} regexp to detect opening construction 
     * @param {string} regexp to detect closing construction 
     * 
     * @returns {array} - array of folding ranges
     */
  }, {
    key: "getRangesForConstruction",
    value: function getRangesForConstruction(model, startString, endString, semicolon) {
      var ranges = [];
      var startMatches = Finder.findMatches(model, '(?:^|\\b)?(' + startString + ') ');
      var startMatch = null;
      var template = '(?:^|\\b)?(' + endString + ') ?';
      if (semicolon) template += ';';
      var endMatches = Finder.findMatches(model, '(?:^|\\b)?(' + endString + ') ?;');
      var endMatch = null;
      var structFound = false;
      var subidx = 0;
      if (startMatches && endMatches) {
        for (var idx = 0; idx < startMatches.length; idx++) {
          structFound = false;
          startMatch = startMatches[idx];
          subidx = 0;
          while (!structFound && subidx < endMatches.length) {
            endMatch = endMatches[subidx];
            if (endMatch.range.startColumn == startMatch.range.startColumn && startMatch.range.startLineNumber < endMatch.range.startLineNumber) {
              structFound = true;
              ranges.push({
                kind: monaco.languages.FoldingRangeKind.Region,
                start: startMatch.range.startLineNumber,
                end: endMatch.range.startLineNumber
              });
            }
            subidx++;
          }
        }
      }
      return ranges;
    }

    /**
     * Finds blocks like functions by regexp	 
     * 
     * @param {ITextModel} current model of editor
     * @param {string} regexp to detect block 	 
     * 
     * @returns {array} - array of folding ranges
     */
  }, {
    key: "getRangesForRegexp",
    value: function getRangesForRegexp(model, regexp) {
      var ranges = [];
      var match = null;
      var matches = Finder.findMatches(model, regexp);
      if (matches) {
        for (var idx = 0; idx < matches.length; idx++) {
          match = matches[idx];
          ranges.push({
            kind: monaco.languages.FoldingRangeKind.Region,
            start: match.range.startLineNumber,
            end: match.range.endLineNumber
          });
        }
      }
      return ranges;
    }

    /**
     * Provider for folding blocks
     * @param {ITextModel} current model of editor
     * 
     * @returns {array} - array of folding ranges 
     */
  }, {
    key: "getFoldingRanges",
    value: function getFoldingRanges(model) {
      var ranges = this.getRangesForRegexp(model, "\"(?:\\n|\\r|\\|)*(?:выбрать|select)(?:(?:\\s|\\S|\"\")*?)?\"");
      ranges = ranges.concat(this.getRangesForRegexp(model, "(?:^|\\b)(?:функция|процедура).*\\([\\s\\S]*?(?:конецпроцедуры|конецфункции)"));
      ranges = ranges.concat(this.getRangesForConstruction(model, "пока|while", "конеццикла|enddo", true));
      ranges = ranges.concat(this.getRangesForConstruction(model, "для .*(?:по|из) .*|for .* (?:to|each) .*", "конеццикла|enddo", true));
      ranges = ranges.concat(this.getRangesForConstruction(model, "если|if", "конецесли|endif", true));
      ranges = ranges.concat(this.getRangesForConstruction(model, "#область|#region", "#конецобласти|#endregion", false));
      ranges = ranges.concat(this.getRangesForConstruction(model, "#если|#if", "#конецесли|#endif", false));
      return ranges;
    }

    /**
     * Finds query's blocks
     * 
     * @param {ITextModel} current model of editor	 
     * 
     * @returns {array} - array of folding ranges
     */
  }, {
    key: "getRangesForQuery",
    value: function getRangesForQuery(model) {
      var ranges = [];
      var match = null;
      var matches = Finder.findMatches(model, "(?:\u0432\u044B\u0431\u0440\u0430\u0442\u044C|select)[\\w\\s\u0410-\u044F&<>=*+-./,()]+");
      if (matches) {
        for (var idx = 0; idx < matches.length; idx++) {
          match = matches[idx];
          var end = match.range.endLineNumber;
          var context = model.getLineContent(end).trim();
          while (!context) {
            end--;
            context = model.getLineContent(end).trim();
          }
          ranges.push({
            kind: monaco.languages.FoldingRangeKind.Region,
            start: match.range.startLineNumber,
            end: end
          });
        }
      }
      return ranges;
    }

    /**
     * Finds nested blocks like quries or aggregate functions
     * 
     * @param {ITextModel} current model of editor	 
     * @param {string} regexp regexp pattern for detecting blocks
     * 
     * @returns {array} - array of folding ranges
     */
  }, {
    key: "getRangesForNestedBlock",
    value: function getRangesForNestedBlock(model, regexp) {
      var ranges = [];
      var match = null;
      var matches = Finder.findMatches(model, regexp);
      if (matches) {
        var last_line = editor.getModel().getLineCount();
        for (var idx = 0; idx < matches.length; idx++) {
          match = matches[idx];
          var braces_level = 0;
          var braces_match = false;
          var line = match.range.startLineNumber;
          while (!braces_match && line <= last_line) {
            var str = model.getLineContent(line);
            var str_match = str.match(/\(/);
            braces_level += str_match != null ? str_match.length : 0;
            str_match = str.match(/\)/);
            braces_level -= str_match != null ? str_match.length : 0;
            braces_match = braces_level < 1;
            line++;
          }
          if (braces_match) {
            ranges.push({
              kind: monaco.languages.FoldingRangeKind.Region,
              start: match.range.startLineNumber,
              end: match.range.startLineNumber < line ? line - 1 : line
            });
          }
        }
      }
      return ranges;
    }

    /**
     * Finds blocks with query's fields
     * 
     * @param {ITextModel} current model of editor	 
     * @param {string} regexp regexp pattern for detecting blocks
     * @param {array/false} scopes search scope
     * @param {boolean} includeStartString include or not the first string of match in block
     * @param {boolean} includeEndString include or not the last string of match in block
     * 
     * @returns {array} - array of folding ranges
     */
  }, {
    key: "getRangesForQueryBlock",
    value: function getRangesForQueryBlock(model, regexp, scopes, includeStartString, includeEndString) {
      var ranges = [];
      var match = null;
      var matches = [];
      if (scopes) {
        var scope_idx = 0;
        while (scope_idx < scopes.length) {
          var scope = scopes[scope_idx];
          matches = matches.concat(Finder.findMatches(model, regexp, new monaco.Range(scope.start, 1, scope.end + 1, 1)));
          scope_idx++;
        }
      } else {
        matches = Finder.findMatches(model, regexp);
      }
      if (matches) {
        for (var idx = 0; idx < matches.length; idx++) {
          match = matches[idx];
          if (1 < match.range.endLineNumber - match.range.startLineNumber) {
            ranges.push({
              kind: monaco.languages.FoldingRangeKind.Region,
              start: match.range.startLineNumber + (includeStartString ? 0 : 1),
              end: match.range.endLineNumber - (includeEndString ? 0 : 1)
            });
          }
        }
      }
      return ranges;
    }

    /**
     * Provider for folding query's blocks
     * @param {ITextModel} current model of editor
     * 
     * @returns {array} - array of folding ranges 
     */
  }, {
    key: "getQueryFoldingRanges",
    value: function getQueryFoldingRanges(model) {
      var ranges = [];
      var nestedQueries = this.getRangesForNestedBlock(model, '\\((?:\\s|\\r)*(?:выбрать|select)');
      ranges = this.getRangesForQuery(model);
      ranges = ranges.concat(nestedQueries);
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:выбрать|select)\\s+(?:[\\s\\S]*?)\\n(?:\s|\t)*(?:из|from|поместить|into|;)', false, false, false));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:где|where)\\s+(?:[\\s\\S]*?)(?:сгруппировать|объединить|упорядочить|group|union|order|;)', false, true, false));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:где|where)\\s+(?:[\\s\\S]*?)(?:сгруппировать|объединить|упорядочить|group|union|order|;|\\))', nestedQueries, true, true));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:выбор|case)\\s+(?:[\\s\\S]*?)(?:конец|end)', false, true, true));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:иначе|else)\\s+(?:[\\s\\S]*?)(?:конец|end)', false, true, false));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:когда|when)\\s+(?:[\\s\\S]*?)(?:тогда|then)', false, true, true));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:левое|внешнее|правое|полное|left|outer|right|full)\\s+(?:соединение|join).*\\s+(?:[\\s\\S]*?)(?:где|сгруппировать|объединить|упорядочить|where|group|union|order|;)', false, true, false));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:левое|внешнее|правое|полное|left|outer|right|full)\\s+(?:соединение|join).*\\s+(?:[\\s\\S]*?)(?:где|сгруппировать|объединить|упорядочить|where|group|union|order|;|\\))', nestedQueries, true, true));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:имеющие|havin)\\s+(?:[\\s\\S]*?)(?:индексировать|индекс|;)', false, true, false));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:имеющие|havin)\\s+(?:[\\s\\S]*?)(?:индексировать|индекс|;|\\))', nestedQueries, true, false));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:сгруппировать|group)\\s+(?:[\\s\\S]*?)(?:имеющие|having|индексировать|index|;)', false, true, false));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:сгруппировать|group)\\s+(?:[\\s\\S]*?)(?:имеющие|having|индексировать|index|;|\\))', nestedQueries, true, true));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:из|from)\\s+(?:[\\s\\S]*?)(?:сгруппировать|объединить|упорядочить|имеющие|где|индексировать|havin|where|index|group|union|order|;)', false, true, false));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:из|from)\\s+(?:[\\s\\S]*?)(?:сгруппировать|объединить|упорядочить|имеющие|где|индексировать|havin|where|index|group|union|order|;|\\))', nestedQueries, true, true));
      ranges = ranges.concat(this.getRangesForQueryBlock(model, '(?:индексировать|index)\\s+(?:[\\s\\S]*?);', false, true, true));
      ranges = ranges.concat(this.getRangesForNestedBlock(model, '(?:сумма|максимум|минимум|sum|min|max)\\s*\\('));
      return ranges;
    }
  }, {
    key: "setText",
    value: function setText(txt, range, usePadding) {
      var insertRange;
      if (range) {
        if (typeof range === 'string') {
          var rangeObject = JSON.parse(range);
          insertRange = new monaco.Range(rangeObject.startLineNumber, rangeObject.startColumn, rangeObject.endLineNumber, rangeObject.endColumn);
        } else {
          insertRange = range;
        }
      } else {
        insertRange = monaco.Range.fromPositions(editor.getPosition());
      }
      var startColumn = insertRange.startColumn;
      if (usePadding && 1 < startColumn) {
        // Replacing tab to whitespaces for calculation number of appended tabs/whitespaces
        var tabSize = editor.getModel().getOptions().tabSize;
        var valueBefore = editor.getModel().getValueInRange(new monaco.Range(insertRange.startLineNumber, 1, insertRange.startLineNumber, startColumn));
        if (valueBefore.trim().length == 0) {
          startColumn = valueBefore.replace(/\t/g, ' '.repeat(tabSize)).length;
        }
        // Adding tabs/whitespaces for strings starting with the second
        var strings = txt.split('\n');
        var tabCount = Math.trunc(startColumn / tabSize);
        var spaceCount = startColumn - tabCount * tabSize;
        for (var idx = 1; idx < strings.length; idx++) {
          strings[idx] = '\t'.repeat(tabCount) + ' '.repeat(spaceCount) + strings[idx];
        }
        var newTxt = strings.join('\n');
        this.setText(newTxt, range, false);
      } else {
        var operation = {
          range: insertRange,
          text: txt,
          forceMoveMarkers: true
        };
        editor.executeEdits(txt, [operation]);
      }
    }
  }, {
    key: "getWordsFromFormatString",
    value: function getWordsFromFormatString(str) {
      var comment = str.indexOf('//');
      if (0 <= comment) str = str.substr(0, comment);
      str = str.replace(/"((?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+)?"/, '');
      str = str.replace(/"((?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+)?$/, '');
      str = str.replace(/\|((?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+)?"/, '');
      str = str.replace(/\|((?:[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])+)?$/, '');
      var semi = str.indexOf(';');
      if (0 <= semi) str = str.substr(0, semi);
      return str.trim().split(' ');
    }

    /**
     * Code formatter
     * 
     * @param {ITextModel} model current model of editor
     * 
     * @returns {string} formated text
     */
  }, {
    key: "formatCode",
    value: function formatCode(model) {
      var result = '';
      var startWords = ['если', '#если', 'для', 'пока', 'функция', 'процедура', 'попытка', 'if', '#if', 'for', 'while', 'function', 'procedure', 'try'];
      var stopWords = ['конецесли', '#конецесли', 'конеццикла', 'конецфункции', 'конецпроцедуры', 'конецпопытки', 'endif', '#endif', 'enddo', 'endfunction', 'endprocedure', 'endtry'];
      var complexWords = ['исключение', 'иначе', 'иначеесли', '#иначе', '#иначеесли', 'except', 'else', 'elseif', '#else', '#elseif'];
      var format_range = model.getFullModelRange();
      var selection = editor.getSelection();
      var selected_text = model.getValueInRange(selection).trim();
      var offset = 0;
      var strings = '';
      if (selected_text) {
        format_range = new monaco.Range(selection.startLineNumber, 1, selection.endLineNumber, model.getLineMaxColumn(selection.endLineNumber));
        strings = model.getValueInRange(format_range).split('\n');
        var line_number = selection.startLineNumber - 1;
        while (0 < line_number && offset == 0) {
          var str = model.getLineContent(line_number);
          var words = bslHelper.getWordsFromFormatString(str);
          var word_i = 0;
          while (word_i < words.length && offset == 0) {
            var word = words[word_i].toLowerCase();
            if (startWords.includes(word)) {
              str = model.normalizeIndentation(str);
              offset = str.match(/^(\t*)/)[0].split('\t').length;
            }
            word_i++;
          }
          line_number--;
        }
      } else {
        strings = model.getValue().split('\n');
      }
      strings.forEach(function (str, index) {
        var original = str;
        var words = bslHelper.getWordsFromFormatString(str);
        var word_i = 0;
        var delta = offset;
        while (word_i < words.length) {
          var _word = words[word_i].toLowerCase();
          if (startWords.includes(_word)) offset++;
          if (stopWords.includes(_word)) offset = Math.max(0, offset - 1);
          if (complexWords.includes(_word)) offset = Math.max(0, offset - 1);
          word_i++;
        }
        delta = offset - delta;
        var strOffset = 0 < delta ? offset - 1 : offset;
        result = result + '\t'.repeat(strOffset) + original.trim();
        if (index < strings.length - 1) result += '\n';
        if (words.length && complexWords.includes(words[0].toLowerCase())) offset++;
      });
      return [{
        text: result,
        range: format_range
      }];
    }
  }, {
    key: "getWebColorByName",
    value: function getWebColorByName(colorName) {
      for (var _i93 = 0, _Object$entries93 = Object.entries(window.colors.WebColors); _i93 < _Object$entries93.length; _i93++) {
        var _Object$entries93$_i = _slicedToArray(_Object$entries93[_i93], 2),
          key = _Object$entries93$_i[0],
          value = _Object$entries93$_i[1];
        if (value.name.toLowerCase() == colorName || value.name_en.toLowerCase() == colorName) return value;
      }
      return null;
    }

    /**
     * Extracts color parameters from string 
     * @param {string} color string like "255, 100, 180"
     * 
     * @returns {object/null} color
     */
  }, {
    key: "getColorByParams",
    value: function getColorByParams(paramsStr) {
      var color = null;
      var color_params = paramsStr.split(',');
      if (color_params.length == 3) {
        color = {
          r: parseInt(color_params[0]),
          g: parseInt(color_params[1]),
          b: parseInt(color_params[2])
        };
      }
      return color;
    }

    /**
     * Returns ColorInformation for provideDocumentColors
     * @param {ITextModel} current model of editor
     * 
     * @returns {array} ColorInformation[]
     */
  }, {
    key: "getDocumentColors",
    value: function getDocumentColors(model) {
      var document_colors = [];
      var pattern = "Web\u0426\u0432\u0435\u0442\u0430.([a-zA-Z\u0410-\u044F]+)|WebColors.([a-zA-Z\u0410-\u044F]+)|\u041D\u043E\u0432\u044B\u0439 \u0426\u0432\u0435\u0442\\s*\\((.*?)\\)|New Color\\s*\\((.*?)\\)";
      var matches = Finder.findMatches(model, pattern);
      for (var idx = 0; idx < matches.length; idx++) {
        var match = matches[idx];
        var word = match.matches[0].toLowerCase();
        if (0 <= word.indexOf('web') && colors.hasOwnProperty('WebColors')) {
          var color = this.getWebColorByName(match.matches[1].toLowerCase());
          if (color) {
            document_colors.push({
              color: {
                red: color.r / 255,
                green: color.g / 255,
                blue: color.b / 255,
                alpha: 1
              },
              range: {
                startLineNumber: match.range.startLineNumber,
                startColumn: match.range.startColumn,
                endLineNumber: match.range.startLineNumber,
                endColumn: match.range.startColumn
              }
            });
          }
        } else if (match.matches.length == 5 && typeof match.matches[3] == 'string') {
          var _color = this.getColorByParams(match.matches[3]);
          if (_color) {
            document_colors.push({
              color: {
                red: _color.r / 255,
                green: _color.g / 255,
                blue: _color.b / 255,
                alpha: 1
              },
              range: {
                startLineNumber: match.range.startLineNumber,
                startColumn: match.range.startColumn,
                endLineNumber: match.range.startLineNumber,
                endColumn: match.range.startColumn
              }
            });
          }
        }
      }
      return document_colors;
    }

    /**
     * Provide the string representations for a color.
     * @param {ITextModel} current model of editor 
     * @param {IColorInformation} color information
     * 
     * @returns {array} ColorPresentation[]
     */
  }, {
    key: "provideColorPresentations",
    value: function provideColorPresentations(model, colorInfo) {
      var textEdit = null;
      var pattern = "Web\u0426\u0432\u0435\u0442\u0430.([a-zA-Z\u0410-\u044F]+)|WebColors.([a-zA-Z\u0410-\u044F]+)|\u041D\u043E\u0432\u044B\u0439 \u0426\u0432\u0435\u0442\\s*\\((.*?)\\)|New Color\\s*\\((.*?)\\)";
      var range = colorInfo.range;
      var match = Finder.findNextMatch(model, pattern, new monaco.Position(range.startLineNumber, range.startColumn));
      var color = colorInfo.color;
      var red = Math.round(color.red * 255);
      var green = Math.round(color.green * 255);
      var blue = Math.round(color.blue * 255);
      if (match && match.range.startLineNumber == range.startLineNumber) {
        var value = window.engLang ? 'New Color' : 'Новый Цвет';
        value = value + "(" + red + ", " + green + ", " + blue + ")";
        textEdit = {
          range: match.range,
          text: value
        };
      }
      return [{
        label: '',
        textEdit: textEdit
      }];
    }
  }]);
}();