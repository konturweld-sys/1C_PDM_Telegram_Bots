function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
/**
 * Класс SnippetsParser является копией класса StreamParser из библиотеки
 * StreamLib для проекта "Снегопат", но дополнительно включает себя некоторые
 * доработки по адаптации стандартных шаблонов 1С:Предприятия (*.st) под формат
 * сниппетов VSCode https://code.visualstudio.com/docs/editor/userdefinedsnippets
 * 
 * Автор оригинальной библиотеки: Александр Кунташов
 * Ссылки на библиотеку: https://snegopat.ru/scripts/file?name=Libs/StreamLib.js
 * https://snegopat.ru/scripts/file?name=snippets.js
 */
var SnippetsParser = /*#__PURE__*/function () {
  "use strict";

  function SnippetsParser() {
    _classCallCheck(this, SnippetsParser);
    this.setStream('');
    this._snippets = {};
  }
  return _createClass(SnippetsParser, [{
    key: "setStream",
    value: function setStream(stream) {
      this._stream = stream;
      this.pos = 0;
      this.len = this._stream.length;
    }
  }, {
    key: "getStream",
    value: function getStream() {
      return this._stream;
    }
  }, {
    key: "getSnippets",
    value: function getSnippets() {
      return this._snippets;
    }
  }, {
    key: "_loadStElement",
    value: function _loadStElement(stElement) {
      var elProps = stElement[1];
      if (elProps[1] == 1) {
        // Это группа.
        for (var i = 2; i < stElement.length; i++) this._loadStElement(stElement[i]);
      } else {
        // Это элемент.
        this._addSnippet(elProps);
      }
    }
  }, {
    key: "_convertPlaceholder",
    value: function _convertPlaceholder(placeholder) {
      // Преобразование шаблона выполняется только тогда, когда в шаблоне больше одного параметра.
      // Например, <?"Выберите директиву компиляции", ВыборВарианта, "НаКлиенте", "НаСервере">
      // или так <?"Выберите справочник", Справочник>
      var template_arr = placeholder.split(',');
      var separator = ':';
      var fix_placeholder = false;
      if (1 < template_arr.length) {
        var action = template_arr[1].trim();
        if (action == 'ВыборВарианта') {
          template_arr = template_arr.slice(2);
          placeholder = '';
          var options = [];
          template_arr.forEach(function (value, index) {
            if ((index + 1) % 2 == 0) {
              var option = value.replace(/"/g, '').trim();
              option = option.replace(/"@0"/g, '').replace(/@0/g, '');
              if (option) options.push(option);
            }
          });
          placeholder = '|' + options.join() + '|';
          separator = '';
        } else if (action == 'ДатаВремя') {
          placeholder = '${CURRENT_DATE}.${CURRENT_MONTH}.${CURRENT_YEAR} ${CURRENT_HOUR}:${CURRENT_MINUTE}:${CURRENT_SECOND}';
          fix_placeholder = true;
        } else if (action == 'ОбъектМетаданных') {
          template_arr = template_arr.slice(2);
          var _options = [];
          template_arr.forEach(function (value) {
            var option = value.replace(/"/g, '').trim();
            if (option.indexOf('.') == -1 && _options.indexOf(option) == -1) _options.push(option);
          });
          if (_options.length) {
            if (_options.length == 1) placeholder = _options[0];else placeholder = 'ОбъектМетаданных:' + _options.join();
          } else placeholder = action;
        } else {
          placeholder = action;
        }
      }
      return {
        template: placeholder,
        separator: separator,
        fix_placeholder: fix_placeholder
      };
    }
  }, {
    key: "_convertSnippet",
    value: function _convertSnippet(stElement) {
      var snippet = null;
      var description = stElement[0];
      var prefix = stElement[3];
      var template = stElement[4];
      if (template && description) {
        // Конвертация конструкции <? в <<, чтобы избежать трудностей с регулярными выражениями
        var regexp = RegExp('<\\?', 'gmi');
        template = template.replace(regexp, '<<');

        // Поиск позиции выхода из шаблона и замена её на @0
        template = template.replace(/<<>/gmi, '@0');

        // Поиск всех значащих блоков <? и замена их на @{
        regexp = RegExp('<<"?(.*?)"?>', 'gmi');
        var match = null;
        var placeholder_index = 1;
        while ((match = regexp.exec(template)) !== null) {
          var text = match[0];
          // Экранирование т.к. в некоторых шаблонах могут быть спецсимволы
          text = text.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
          var replace_reg = RegExp(text, 'gmi');
          // Преобразование шаблона при необходимости
          var placeholder = this._convertPlaceholder(match[1]);
          if (placeholder.fix_placeholder) {
            template = template.replace(replace_reg, placeholder.template);
          } else {
            var prev_template = template;
            template = template.replace(replace_reg, '@{' + placeholder_index + placeholder.separator + placeholder.template + '}');
            if (template == prev_template) break;
            placeholder_index++;
          }
          regexp.lastIndex = 0;
        }

        // Окончательная замена номеров блоков с @{n или @0 на ${n
        regexp = RegExp('(\\@{?)((?:\\d{1,}|.+}))', 'gmi');
        while ((match = regexp.exec(template)) !== null) {
          var block = match[1].replace('@', '$') + match[2];
          template = template.substring(0, match.index) + block + template.substring(match.index + match[0].length);
        }
        snippet = {
          prefix: prefix,
          description: description,
          template: template
        };
      }
      return snippet;
    }
  }, {
    key: "_addSnippet",
    value: function _addSnippet(stElement) {
      var snippet = this._convertSnippet(stElement);
      if (snippet) {
        var key = snippet.description;
        if (this._snippets[key]) key += snippet.prefix;
        this._snippets[key] = {
          "prefix": snippet.prefix,
          "body": snippet.template,
          "description": snippet.description
        };
      }
    }
  }, {
    key: "parse",
    value: function parse() {
      try {
        var arr = this._parse();
        if (arr) this._loadStElement(arr[1]);
      } catch (e) {
        this._logError(e);
        return null;
      }
    }
  }, {
    key: "_parse",
    value: function _parse() {
      if (!this.atEnd()) {
        if (this.isEquals('{')) return this.readArray();
        this.errorSyntaxError('_parse:1');
      }
      this.errorUnexpectedEndOfStream('_parse:2');
    }
  }, {
    key: "readArray",
    value: function readArray() {
      var a = [];
      while (this.next()) {
        if (this.isEquals('{')) {
          a.push(this.readArray());
        } else if (this.isEquals('}')) {
          return a;
        } else if (this.isEquals('"')) {
          a.push(this.readString());
        } else if (this.isNumber()) {
          a.push(this.readNumber());
        } else if (this.isEquals(',') || this.isSpace()) {
          // TODO: проверять ошибку: две подряд идущие запятые.
        } else {
          this.errorSyntaxError('readArray:1');
        }
      }
      this.errorUnexpectedEndOfStream('readArray:2');
    }
  }, {
    key: "readNumber",
    value: function readNumber() {
      var num = this.charAt(this.pos);
      while (this.next()) {
        if (this.isNumber()) {
          num += this.charAt(this.pos);
        } else if (this.isEquals(',') || this.isEquals('}')) {
          this.pos--;
          return 1 * num; // Преобразуем к числу.
        } else {
          this.errorSyntaxError('readNumber:1', 'цифра');
        }
      }
      this.errorUnexpectedEndOfStream('readNumber:2');
    }
  }, {
    key: "readString",
    value: function readString() {
      var str = '';
      while (this.next()) {
        if (this.isEquals('"')) {
          if (!this.next()) this.errorUnexpectedEndOfStream('readString:1');

          /* Проверим следующий символ после кавычки. В синтаксически верном файле потока
          следующим символом может быть: еще одна ковычка - это означает экранированную кавычку,
          запятая или закрывающая фигурная скобка или несколько пробельных символов, а потом 
          запятая или закрывающая фигурная скобка - это значит строка закончилась. */
          if (this.isEquals('"')) {
            str += '"';
          } else {
            while (this.isSpace() && this.next()); // Пропускаем пробельные символы.

            if (this.atEnd()) this.errorUnexpectedEndOfStream('readString:3');
            if (this.isEquals(',') || this.isEquals('}')) {
              this.pos--;
              return str;
            }
            this.errorSyntaxError('readString:4');
          }
        } else {
          str += this.charAt(this.pos);
        }
      }
      this.errorUnexpectedEndOfStream('readString:5');
    }
  }, {
    key: "atEnd",
    value: function atEnd() {
      return this.pos == this.len;
    }
  }, {
    key: "next",
    value: function next() {
      this.pos++;
      return !this.atEnd();
    }
  }, {
    key: "charAt",
    value: function charAt(index) {
      return this._stream.charAt(index);
    }
  }, {
    key: "isEquals",
    value: function isEquals(ch) {
      if (this.atEnd()) return false;
      return ch == this.charAt(this.pos);
    }
  }, {
    key: "isSpace",
    value: function isSpace() {
      var ch = this.charAt(this.pos);
      return ch == ' ' || ch == "\t" || ch == "\r" || ch == "\n";
    }
  }, {
    key: "isNumber",
    value: function isNumber() {
      var ch = this.charAt(this.pos);
      return ch == '0' || ch == '1' || ch == '2' || ch == '3' || ch == '4' || ch == '5' || ch == '6' || ch == '7' || ch == '8' || ch == '9';
    }
  }, {
    key: "errorSyntaxError",
    value: function errorSyntaxError(methodId) {
      var desc = this._methodIdRepr(methodId) + "Ошибка разбора потока: синтаксическая ошибка в позиции [" + this.pos + "]: " + this._getErrorContext();
      this._logError(desc);
      throw new _StreamParserSyntaxErrorException(desc, this.pos, methodId);
    }
  }, {
    key: "errorUnexpectedEndOfStream",
    value: function errorUnexpectedEndOfStream(methodId) {
      var desc = this._methodIdRepr(methodId) + "Ошибка разбора потока: Неожиданный конец потока!";
      this._logError(desc);
      throw new _StreamParserUnexpectedEndOfStreamExeption(desc, methodId);
    }

    /* Возвращает контекст ошибки: строку, в которой произошла ошибки и строки выше и ниже
    этой строки. Перед позицией, в которой обнаружена ошибка будет добавлен маркер '<!>', 
    выделенный дополнительно пробелами слева и справа (по одному пробелу). */
  }, {
    key: "_getErrorContext",
    value: function _getErrorContext() {
      var linesBefore = 1;
      var linesAfter = 1;
      var context = ' <!> '; // Маркер позиции ошибки.

      // Символы левее ошибки, включая одну строку выше строки с ошибкой.
      for (var i = this.pos - 1; linesBefore >= 0 && i >= 0; i--) {
        var ch = this.charAt(i);
        context = ch + context;
        if (ch == "\n") linesBefore--;
      }

      // Символы правее ошибки, включая одну строку ниже строки с ошибкой.
      for (var _i = this.pos; linesAfter >= 0 && _i < this.len; _i++) {
        var _ch = this.charAt(_i);
        context = context + _ch;
        if (_ch == "\n") linesAfter--;
      }
      return context;
    }
  }, {
    key: "_methodIdRepr",
    value: function _methodIdRepr(methodId) {
      return methodId ? "[" + methodId + "]: " : "";
    }
  }, {
    key: "_logError",
    value: function _logError(message) {
      console.log('StreamParser: ' + message);
    }
  }]);
}();