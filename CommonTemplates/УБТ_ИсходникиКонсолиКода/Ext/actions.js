function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
define(['vs/editor/editor.main'], function () {
  getSortedBookmarks = function getSortedBookmarks() {
    return new Map(_toConsumableArray(editor.bookmarks.entries()).sort(function (a, b) {
      return a[0] - b[0];
    }));
  };
  updateBookmarks = function updateBookmarks(line) {
    if (line != undefined) {
      var bookmark = editor.bookmarks.get(line);
      if (bookmark) {
        editor.bookmarks.delete(line);
      } else {
        var color = '#7e96a8';
        bookmark = {
          range: new monaco.Range(line, 1, line),
          options: {
            isWholeLine: true,
            linesDecorationsClassName: 'bookmark',
            overviewRuler: {
              color: color,
              darkColor: color,
              position: 1
            }
          }
        };
        editor.bookmarks.set(line, bookmark);
      }
    }
    editor.updateDecorations([]);
  };
  function goToCurrentBookmark(sorted_bookmarks) {
    var idx = 0;
    var count = getLineCount();
    sorted_bookmarks.forEach(function (value, key) {
      if (idx == currentBookmark && key <= count) {
        editor.revealLineInCenter(key);
        editor.setPosition(new monaco.Position(key, 1));
      }
      idx++;
    });
  }
  goNextBookmark = function goNextBookmark() {
    var sorted_bookmarks = getSortedBookmarks();
    if (sorted_bookmarks.size - 1 <= currentBookmark) currentBookmark = -1;
    currentBookmark++;
    goToCurrentBookmark(sorted_bookmarks);
  };
  goPreviousBookmark = function goPreviousBookmark() {
    var sorted_bookmarks = getSortedBookmarks();
    currentBookmark--;
    if (currentBookmark < 0) currentBookmark = sorted_bookmarks.size - 1;
    goToCurrentBookmark(sorted_bookmarks);
  };
  getActions = function getActions(version1C) {
    var actions = {};
    if (!editor.disableContextCommands) {
      var overrideCopyPaste = true;
      var verArray = version1C.split('.');
      if (3 < verArray.length) {
        overrideCopyPaste = !(8 <= parseInt(verArray[0]) && 3 <= parseInt(verArray[1]) && 18 <= parseInt(verArray[2]));
      }
      overrideCopyPaste = false;
      if (overrideCopyPaste) {
        actions.copy_bsl = {
          label: 'Копировать',
          key: monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_C,
          cmd: monaco.KeyMod.chord(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_C),
          order: 1.1,
          callback: function callback(ed) {
            selectionText = editor.getModel().getValueInRange(editor.getSelection());
            return null;
          }
        };
        actions.paste_bsl = {
          label: 'Вставить',
          key: monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_V,
          cmd: monaco.KeyMod.chord(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_V),
          order: 1.2,
          callback: function callback(ed) {
            setText(selectionText, null, false);
            return null;
          }
        };
      }
      if (!isDCSMode() && !editor.disableContextQueryConstructor) {
        actions.query_bsl = {
          label: 'Конструктор запроса...',
          key: monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_D,
          cmd: monaco.KeyMod.chord(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_D),
          order: 1.3,
          callback: function callback(ed) {
            var query_text = isQueryMode() ? getText() : getQuery();
            sendEvent('EVENT_QUERY_CONSTRUCT', query_text);
            return null;
          }
        };
      }
      actions.comment_bsl = {
        label: 'Добавить комментарий',
        key: monaco.KeyMod.CtrlCmd | monaco.KeyCode.NUMPAD_DIVIDE,
        cmd: monaco.KeyMod.chord(monaco.KeyMod.CtrlCmd | monaco.KeyCode.NUMPAD_DIVIDE),
        order: 1.5,
        callback: function callback(ed) {
          addComment();
          return null;
        }
      };
      actions.uncomment_bsl = {
        label: 'Удалить комментарий',
        key: monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.NUMPAD_DIVIDE,
        cmd: monaco.KeyMod.chord(monaco.KeyMod.CtrlCmd | monaco.KeyMod.Shift | monaco.KeyCode.NUMPAD_DIVIDE),
        order: 1.6,
        callback: function callback(ed) {
          removeComment();
          return null;
        }
      };
      if (getCurrentLanguageId() == 'bsl') {
        actions.formatstr_bsl = {
          label: 'Конструктор форматной строки...',
          key: null,
          cmd: null,
          order: 1.4,
          callback: function callback(ed) {
            sendEvent('EVENT_FORMAT_CONSTRUCT', getFormatString());
            return null;
          }
        };
        actions.format_bsl = {
          label: 'Форматировать',
          key: monaco.KeyMod.Alt | monaco.KeyMod.Shift | monaco.KeyCode.KEY_F,
          cmd: monaco.KeyMod.chord(monaco.KeyMod.Alt | monaco.KeyMod.Shift | monaco.KeyCode.KEY_F),
          order: 1.7,
          callback: function callback(ed) {
            editor.trigger('', 'editor.action.formatDocument');
            return null;
          }
        };
        actions.wordwrap_bsl = {
          label: 'Добавить перенос строки',
          order: 1.8,
          callback: function callback(ed) {
            addWordWrap();
            return null;
          }
        };
        actions.unwordwrap_bsl = {
          label: 'Удалить перенос строки',
          order: 1.8,
          callback: function callback(ed) {
            removeWordWrap();
            return null;
          }
        };
      }
      if (!isDCSMode()) {
        actions.add_bookmark_bsl = {
          label: 'Установить/удалить закладку',
          key: monaco.KeyMod.Alt | monaco.KeyCode.F2,
          cmd: monaco.KeyMod.chord(monaco.KeyMod.Alt | monaco.KeyCode.F2),
          order: 1.9,
          callback: function callback(ed) {
            var line = getCurrentLine();
            updateBookmarks(line);
            return null;
          }
        };
        actions.next_bookmark_bsl = {
          label: 'Следующая закладка',
          key: monaco.KeyCode.F2,
          cmd: monaco.KeyMod.chord(monaco.KeyCode.F2),
          order: 2.0,
          callback: function callback(ed) {
            goNextBookmark();
            return null;
          }
        };
      }
    }
    return actions;
  };
  permanentActions = {
    saveref: {
      label: 'Сохранение ссылки, на которую указывает конкретная позиция',
      description: 'Служебное действие. Используется для подсказки любых ссылочных реквизитов через точку',
      key: 0,
      cmd: 0,
      order: 0,
      callback: function callback(e, obj) {
        if (obj) {
          if (obj.hasOwnProperty('data')) {
            var position = editor.getPosition();
            var lineContextData = contextData.get(position.lineNumber);
            if (!lineContextData) {
              contextData.set(position.lineNumber, new Map());
            }
            lineContextData = contextData.get(position.lineNumber);
            lineContextData.set(obj.name.toLowerCase(), obj.data);
          }
          if (obj.hasOwnProperty('post_action') && obj.post_action) editor.trigger('saveref', obj.post_action, {});
        }
        return null;
      }
    },
    requestMetadata: {
      label: 'Запрос динамического обновления метаданных',
      description: 'Служебное действие. Используется для запроса метаданных справочника/документа и т.п. при выборе его из списка подсказок',
      key: 0,
      cmd: 0,
      order: 0,
      callback: function callback(e, obj) {
        if (obj && obj.hasOwnProperty('metadata')) {
          requestMetadata(obj.metadata);
        }
        return null;
      }
    },
    jumpToBracketOpen: {
      label: 'Перейти к скобке',
      key: monaco.KeyMod.CtrlCmd | monaco.KeyCode.US_OPEN_SQUARE_BRACKET,
      cmd: monaco.KeyMod.chord(monaco.KeyMod.CtrlCmd | monaco.KeyCode.US_OPEN_SQUARE_BRACKET),
      order: 0,
      callback: function callback(ed) {
        jumpToBracket();
        return null;
      }
    },
    jumpToBracketClose: {
      label: 'Перейти к скобке',
      key: monaco.KeyMod.CtrlCmd | monaco.KeyCode.US_CLOSE_SQUARE_BRACKET,
      cmd: monaco.KeyMod.chord(monaco.KeyMod.CtrlCmd | monaco.KeyCode.US_CLOSE_SQUARE_BRACKET),
      order: 0,
      callback: function callback(ed) {
        jumpToBracket();
        return null;
      }
    }
  };
});