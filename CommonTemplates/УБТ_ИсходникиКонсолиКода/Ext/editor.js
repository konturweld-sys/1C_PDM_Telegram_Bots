function _toConsumableArray(r) { var a = _iterableToArray(r); return a === r ? _arrayLikeToArray(r) : a || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _slicedToArray(r, e) { return _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, t) { var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { var l, n, i, a, u = [], o = !0, f = !1; try { if (i = (e = e.call(r)).next, 0 === t) { if (Object(e) !== e) return; o = !1; } else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0); } catch (r) { f = !0, n = r; } finally { try { if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return; } finally { if (f) throw n; } } return u; } }
require.config({
  'vs/nls': {
    availableLanguages: {
      '*': "ru"
    }
  }
});
define(['bslGlobals', 'bslMetadata', 'snippets', 'bsl_language', 'vs/editor/editor.main', 'actions', 'bslQuery', 'bslDCS', 'colors'], function () {
  // #region global vars 
  selectionText = '';
  engLang = false;
  contextData = new Map();
  readOnlyMode = false;
  _queryMode = false;
  DCSMode = false;
  version1C = '';
  contextActions = [];
  customHovers = {};
  customSignatures = {};
  customCodeLenses = [];
  originalText = '';
  metadataRequests = new Map();
  customSuggestions = [];
  contextMenuEnabled = false;
  err_tid = 0;
  suggestObserver = null;
  signatureObserver = null;
  definitionObserver = null;
  statusBarWidget = null;
  ctrlPressed = false;
  altPressed = false;
  shiftPressed = false;
  signatureVisible = true;
  currentBookmark = -1;
  currentMarker = -1;
  activeSuggestionAcceptors = [];
  diffEditor = null;
  inlineDiffEditor = null;
  inlineDiffWidget = null;
  events_queue = [];
  editor_options = [];
  snippets = {};
  treeview = null;
  // #endregion

  // #region public API
  reserMark = function reserMark() {
    clearInterval(err_tid);
    editor.updateDecorations([]);
  };
  sendEvent = function sendEvent(eventName, eventParams) {
    console.debug(eventName, eventParams);
    var lastEvent;
    try {
      lastEvent = new MouseEvent('click');
    } catch (e) {
      lastEvent = document.createEvent('MouseEvents');
      lastEvent.initMouseEvent('click', true, true, window, 0, 0, 0, 0, 0, false, false, false, false, 0, null);
    }
    lastEvent.eventData1C = {
      event: eventName,
      params: eventParams
    };
    return dispatchEvent(lastEvent);
    // The new event model is disabled until fix https://github.com
    events_queue.push({
      event: eventName,
      params: eventParams
    });
    document.getElementById('event-button').click();
  };
  setText = function setText(txt, range, usePadding) {
    editor.pushUndoStop();
    editor.checkBookmarks = false;
    reserMark();
    bslHelper.setText(txt, range, usePadding);
    if (getText()) checkBookmarksCount();else removeAllBookmarks();
    editor.checkBookmarks = true;
  };
  updateText = function updateText(txt) {
    var clearUndoHistory = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
    var read_only = readOnlyMode;
    var mod_event = getOption('generateModificationEvent');
    editor.checkBookmarks = false;
    reserMark();
    if (read_only) setReadOnly(false);
    if (mod_event) setOption('generateModificationEvent', false);
    eraseTextBeforeUpdate();
    if (clearUndoHistory) editor.setValue(txt);else setText(txt);
    if (getText()) checkBookmarksCount();else removeAllBookmarks();
    if (mod_event) setOption('generateModificationEvent', true);
    if (read_only) setReadOnly(true);
    editor.checkBookmarks = true;
  };
  setContent = function setContent(text) {
    var read_only = readOnlyMode;
    var mod_event = getOption('generateModificationEvent');
    if (read_only) setReadOnly(false);
    if (mod_event) setOption('generateModificationEvent', false);
    editor.setValue(text);
    if (mod_event) setOption('generateModificationEvent', true);
    if (read_only) setReadOnly(true);
  };
  eraseText = function eraseText() {
    setText('', editor.getModel().getFullModelRange(), false);
  };
  getText = function getText(txt) {
    return getActiveEditor().getValue();
  };
  getQuery = function getQuery() {
    var bsl = new bslHelper(editor.getModel(), editor.getPosition());
    return bsl.getQuery();
  };
  getFormatString = function getFormatString() {
    var bsl = new bslHelper(editor.getModel(), editor.getPosition());
    return bsl.getFormatString();
  };
  updateMetadata = function updateMetadata(metadata) {
    var path = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var bsl = new bslHelper(editor.getModel(), editor.getPosition());
    return bsl.updateMetadata(metadata, path);
  };
  parseCommonModule = function parseCommonModule(moduleName, moduleText) {
    var isGlobal = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
    return bslHelper.parseCommonModule(moduleName, moduleText, isGlobal);
  };
  parseMetadataModule = function parseMetadataModule(moduleText, path) {
    return bslHelper.parseMetadataModule(moduleText, path);
  };
  updateSnippets = function updateSnippets(snips) {
    var replace = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    return bslHelper.updateSnippets(snips, replace);
  };
  updateCustomFunctions = function updateCustomFunctions(data) {
    return bslHelper.updateCustomFunctions(data);
  };
  setTheme = function setTheme(theme) {
    monaco.editor.setTheme(theme);
    setThemeVariablesDisplay(theme);
  };
  setReadOnly = function setReadOnly(readOnly) {
    readOnlyMode = readOnly;
    editor.updateOptions({
      readOnly: readOnly
    });
    if (contextMenuEnabled) editor.updateOptions({
      contextmenu: !readOnly
    });
  };
  getReadOnly = function getReadOnly() {
    return readOnlyMode;
  };
  switchLang = function switchLang(language) {
    if (language == undefined) engLang = !engLang;else engLang = language == 'en';
    return engLang ? 'en' : 'ru';
  };
  addComment = function addComment() {
    var bsl = new bslHelper(editor.getModel(), editor.getPosition());
    bsl.addComment();
  };
  removeComment = function removeComment() {
    var bsl = new bslHelper(editor.getModel(), editor.getPosition());
    bsl.removeComment();
  };
  markError = function markError(line, column) {
    reserMark();
    editor.timer_count = 12;
    err_tid = setInterval(function () {
      var newDecor = [];
      if (editor.timer_count % 2 == 0) {
        newDecor.push({
          range: new monaco.Range(line, 1, line),
          options: {
            isWholeLine: true,
            inlineClassName: 'error-string'
          }
        });
        newDecor.push({
          range: new monaco.Range(line, 1, line),
          options: {
            isWholeLine: true,
            linesDecorationsClassName: 'error-mark'
          }
        });
      }
      editor.timer_count--;
      editor.updateDecorations(newDecor);
      if (editor.timer_count == 0) {
        clearInterval(err_tid);
      }
    }, 300);
    editor.revealLineInCenter(line);
    editor.setPosition(new monaco.Position(line, column));
  };
  findText = function findText(string) {
    var bsl = new bslHelper(editor.getModel(), editor.getPosition());
    return bsl.findText(string);
  };
  window.init = function(version) {
    version1C = version;
    initContextMenuActions();
    editor.layout();
  };
  enableQuickSuggestions = function enableQuickSuggestions(enabled) {
    editor.updateOptions({
      quickSuggestions: enabled
    });
  };
  minimap = function minimap(enabled) {
    editor.updateOptions({
      minimap: {
        enabled: enabled
      }
    });
  };
  addContextMenuItem = function addContextMenuItem(label, eventName) {
    var time = new Date().getTime();
    var id = time.toString() + '.' + Math.random().toString(36).substring(8);
    editor.addAction({
      id: id + "_bsl",
      label: label,
      contextMenuGroupId: 'navigation',
      contextMenuOrder: time,
      run: function run() {
        sendEvent(eventName, "");
        return null;
      }
    });
  };
  isQueryMode = function isQueryMode() {
    return getCurrentLanguageId() == 'bsl_query';
  };
  isDCSMode = function isDCSMode() {
    return getCurrentLanguageId() == 'dcs_query';
  };
  setLanguageMode = function setLanguageMode(mode) {
    var isCompareMode = editor.navi != undefined;
_queryMode = mode == 'bsl_query';
DCSMode = mode == 'dcs_query';
if (_queryMode || DCSMode) editor.updateOptions({
foldingStrategy: "indentation"
});else editor.updateOptions({
foldingStrategy: "auto"
});
if (isCompareMode) {
monaco.editor.setModelLanguage(editor.getModifiedEditor().getModel(), mode);
monaco.editor.setModelLanguage(editor.getOriginalEditor().getModel(), mode);
} else {
monaco.editor.setModelLanguage(editor.getModel(), mode);
}
var currentTheme = getCurrentThemeName();
setTheme(currentTheme);
initContextMenuActions();
};
getCurrentLanguageId = function getCurrentLanguageId() {
var identifier = getActiveEditor().getModel().getLanguageIdentifier();
return identifier.language;
};
getSelectedText = function getSelectedText() {
var active_editor = getActiveEditor();
var model = active_editor.getModel();
var selection = active_editor.getSelection();
return model.getValueInRange(selection);
};
addWordWrap = function addWordWrap() {
var bsl = new bslHelper(editor.getModel(), editor.getPosition());
bsl.addWordWrap();
};
removeWordWrap = function removeWordWrap() {
var bsl = new bslHelper(editor.getModel(), editor.getPosition());
bsl.removeWordWrap();
};
setCustomHovers = function setCustomHovers(hoversJSON) {
try {
customHovers = JSON.parse(hoversJSON);
return true;
} catch (e) {
customHovers = {};
return {
errorDescription: e.message
};
}
};
setCustomSignatures = function setCustomSignatures(sigJSON) {
try {
customSignatures = JSON.parse(sigJSON);
return true;
} catch (e) {
customSignatures = {};
return {
errorDescription: e.message
};
}
};
setCustomCodeLenses = function setCustomCodeLenses(lensJSON) {
try {
customCodeLenses = JSON.parse(lensJSON);
editor.updateCodeLens();
return true;
} catch (e) {
customCodeLenses = [];
return {
errorDescription: e.message
};
}
};
getVarsNames = function getVarsNames() {
var includeLineNumber = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
var bsl = new bslHelper(editor.getModel(), editor.getPosition());
return bsl.getVarsNames(0, includeLineNumber);
};
getSelection = function getSelection() {
return editor.getSelection();
};
setSelection = function setSelection(startLineNumber, startColumn, endLineNumber, endColumn) {
if (endLineNumber <= getLineCount()) {
var range = new monaco.Range(startLineNumber, startColumn, endLineNumber, endColumn);
editor.setSelection(range);
editor.revealPositionInCenterIfOutsideViewport(range.getEndPosition());
return true;
} else return false;
};
setSelectionByLength = function setSelectionByLength(start, end) {
var startPosition = editor.getModel().getPositionAt(start - 1);
var endPosition = editor.getModel().getPositionAt(end - 1);
var range = new monaco.Range(startPosition.lineNumber, startPosition.column, endPosition.lineNumber, endPosition.column);
editor.setSelection(range);
editor.revealPositionInCenterIfOutsideViewport(endPosition);
return true;
};
selectedText = function selectedText() {
var text = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : undefined;
var keepSelection = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
if (text == undefined) return getSelectedText();else {
if (getSelectedText()) {
var selection = getSelection();
var tempModel = monaco.editor.createModel(text);
var tempRange = tempModel.getFullModelRange();
setText(text, getSelection(), false);
if (keepSelection) {
if (tempRange.startLineNumber == tempRange.endLineNumber) setSelection(selection.startLineNumber, selection.startColumn, selection.startLineNumber, selection.startColumn + tempRange.endColumn - 1);else setSelection(selection.startLineNumber, selection.startColumn, selection.startLineNumber + tempRange.endLineNumber - tempRange.startLineNumber, tempRange.endColumn);
}
} else setText(text, undefined, false);
}
};
getLineCount = function getLineCount() {
return editor.getModel().getLineCount();
};
getLineContent = function getLineContent(lineNumber) {
return editor.getModel().getLineContent(lineNumber);
};
getCurrentLineContent = function getCurrentLineContent() {
return getLineContent(editor.getPosition().lineNumber);
};
getCurrentLine = function getCurrentLine() {
return editor.getPosition().lineNumber;
};
getCurrentColumn = function getCurrentColumn() {
return editor.getPosition().column;
};
setLineContent = function setLineContent(lineNumber, text) {
if (lineNumber <= getLineCount()) {
var range = new monaco.Range(lineNumber, 1, lineNumber, editor.getModel().getLineMaxColumn(lineNumber));
setText(text, range, false);
return true;
} else {
return false;
}
};
insertLine = function insertLine(lineNumber, text) {
var model = editor.getModel();
var text_model = monaco.editor.createModel(text);
var text_range = text_model.getFullModelRange();
var total_lines = getLineCount();
var text_lines = text_range.endLineNumber - text_range.startLineNumber;
if (total_lines < lineNumber) lineNumber = total_lines + 1;
if (total_lines < lineNumber && getText()) text = '\n' + text;
text_range.startLineNumber = lineNumber;
text_range.endLineNumber = lineNumber + text_lines;
if (lineNumber <= total_lines) {
var next_range = new monaco.Range(lineNumber, 1, total_lines, model.getLineMaxColumn(total_lines));
var next_text = model.getValueInRange(next_range);
if (next_text) {
next_range.endLineNumber += text_lines + 1;
next_text = '\n'.repeat(text_lines + 1) + next_text;
editor.executeEdits('insertLine', [{
range: next_range,
text: next_text,
forceMoveMarkers: true
}]);
}
}
editor.executeEdits('insertLine', [{
range: text_range,
text: text,
forceMoveMarkers: true
}]);
};
addLine = function addLine(text) {
var line = getLineCount();
if (getText()) {
text = '\n' + text;
line++;
}
editor.executeEdits('addLine', [{
range: new monaco.Range(line, 1, line, 1),
text: text,
forceMoveMarkers: true
}]);
};
getPositionOffset = function getPositionOffset() {
var position = editor.getPosition();
var v_pos = editor.getScrolledVisiblePosition(position);
var layer = editor.getLayoutInfo();
var top = Math.min(v_pos.top, layer.height);
var left = Math.min(v_pos.left, layer.width);
return {
top: top,
left: left
};
};
compare = function compare(text, sideBySide, highlight) {
var markLines = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : true;
var language_id = getCurrentLanguageId();
var currentTheme = getCurrentThemeName();
var previous_options = getActiveEditor().getRawOptions();
var status_bar = statusBarWidget ? true : false;
var overlapScroll = true;
if (status_bar) {
overlapScroll = statusBarWidget.overlapScroll;
hideStatusBar();
}
if (text) {
if (language_id == 'xml') {
language_id = 'xml';
currentTheme = 'vs';
}
var originalModel = originalText ? monaco.editor.createModel(originalText) : monaco.editor.createModel(editor.getModel().getValue());
var modifiedModel = monaco.editor.createModel(text);
originalText = originalModel.getValue();
disposeEditor();
editor = monaco.editor.createDiffEditor(document.getElementById("container"), {
theme: currentTheme,
language: language_id,
contextmenu: false,
automaticLayout: true,
scrollBeyondLastLine: false,
renderSideBySide: sideBySide,
find: {
addExtraSpaceOnTop: false
}
});
if (highlight) {
monaco.editor.setModelLanguage(originalModel, language_id);
monaco.editor.setModelLanguage(modifiedModel, language_id);
}
editor.setModel({
original: originalModel,
modified: modifiedModel
});
editor.navi = monaco.editor.createDiffNavigator(editor, {
followsCaret: true,
ignoreCharChanges: true
});
editor.markLines = markLines;
editor.getModifiedEditor().diffDecor = {
decor: [],
line: 0,
position: 0
};
editor.getOriginalEditor().diffDecor = {
decor: [],
line: 0,
position: 0
};
editor.diffEditorUpdateDecorations = diffEditorUpdateDecorations;
editor.markDiffLines = function () {
var _this = this;
setTimeout(function () {
var modified_line = _this.getPosition().lineNumber;
var diff_info = _this.getDiffLineInformationForModified(modified_line);
var original_line = diff_info ? diff_info.equivalentLineNumber : modified_line;
if (_this.markLines) {
_this.getModifiedEditor().diffDecor.line = modified_line;
_this.getOriginalEditor().diffDecor.line = original_line;
}
_this.diffEditorUpdateDecorations();
editor.diffCount = editor.getLineChanges().length;
}, 50);
};
editor.markDiffLines();
editor.getModifiedEditor().onKeyDown(function (e) {
return diffEditorOnKeyDown(e);
});
editor.getOriginalEditor().onKeyDown(function (e) {
return diffEditorOnKeyDown(e);
});
editor.getModifiedEditor().onDidChangeCursorPosition(function (e) {
return diffEditorOnDidChangeCursorPosition(e);
});
editor.getOriginalEditor().onDidChangeCursorPosition(function (e) {
return diffEditorOnDidChangeCursorPosition(e);
});
editor.getModifiedEditor().onDidLayoutChange(function (e) {
return diffEditorOnDidLayoutChange(e);
});
editor.getOriginalEditor().onDidLayoutChange(function (e) {
return diffEditorOnDidLayoutChange(e);
});
setDefaultStyle();
} else {
disposeEditor();
createEditor(language_id, originalText, currentTheme);
initEditorEventListenersAndProperies();
originalText = '';
editor.diffCount = 0;
}
editor.updateOptions({
readOnly: readOnlyMode
});
if (status_bar) showStatusBar(overlapScroll);
var current_options = getActiveEditor().getRawOptions();
for (var key in previous_options) {
if (!Object.prototype.hasOwnProperty.call(previous_options, key)) continue;
var value = previous_options[key];
if (!current_options.hasOwnProperty(key)) {
var option = {};
option[key] = value;
editor.updateOptions(option);
}
}
for (var _key in editor_options) {
if (!Object.prototype.hasOwnProperty.call(editor_options, _key)) continue;
var _value = editor_options[_key];
setOption(_key, _value);
}
};
triggerSuggestions = function triggerSuggestions() {
editor.trigger('', 'editor.action.triggerSuggest', {});
};
triggerHovers = function triggerHovers() {
editor.trigger('', 'editor.action.showHover', {});
};
triggerSigHelp = function triggerSigHelp() {
editor.trigger('', 'editor.action.triggerParameterHints', {});
};
requestMetadata = function requestMetadata(metadata, trigger, data) {
if (!trigger) trigger = 'suggestion';
var metadata_name = metadata.toLowerCase();
var request = metadataRequests.get(metadata_name);
if (!request) {
metadataRequests.set(metadata_name, true);
var event_params = {
metadata: metadata_name,
trigger: trigger
};
if (data) event_params = Object.assign(event_params, data);
sendEvent("EVENT_GET_METADATA", event_params);
}
};
showCustomSuggestions = function showCustomSuggestions(suggestions) {
customSuggestions = [];
try {
var suggestObj = JSON.parse(suggestions);
for (var key in suggestObj) {
if (!Object.prototype.hasOwnProperty.call(suggestObj, key)) continue;
var value = suggestObj[key];
customSuggestions.push({
label: value.name,
kind: monaco.languages.CompletionItemKind[value.kind],
insertText: value.text,
insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
detail: value.detail,
documentation: value.documentation,
filterText: value.hasOwnProperty('filter') ? value.filter : value.name,
sortText: value.hasOwnProperty('sort') ? value.sort : value.name
});
}
triggerSuggestions();
return true;
} catch (e) {
return {
errorDescription: e.message
};
}
};
showPreviousCustomSuggestions = function showPreviousCustomSuggestions() {
if (editor.previousCustomSuggestions) {
customSuggestions = _toConsumableArray(editor.previousCustomSuggestions);
triggerSuggestions();
return true;
} else {
return false;
}
};
nextDiff = function nextDiff() {
if (editor.navi) {
editor.navi.next();
editor.markDiffLines();
}
};
previousDiff = function previousDiff() {
if (editor.navi) {
editor.navi.previous();
editor.markDiffLines();
}
};
disableContextMenu = function disableContextMenu() {
editor.updateOptions({
contextmenu: false
});
contextMenuEnabled = false;
};
scrollToTop = function scrollToTop() {
document.body.scrollTop = 0;
document.documentElement.scrollTop = 0;
};
hideLineNumbers = function hideLineNumbers() {
editor.updateOptions({
lineNumbers: false,
lineDecorationsWidth: 0
});
};
showLineNumbers = function showLineNumbers() {
editor.updateOptions({
lineNumbers: true,
lineDecorationsWidth: 10
});
};
clearMetadata = function clearMetadata() {
metadataRequests.clear();
for (var key in bslMetadata) {
if (!Object.prototype.hasOwnProperty.call(bslMetadata, key)) continue;
var value = bslMetadata[key];
if (value.hasOwnProperty('items')) bslMetadata[key].items = {};
}
};
hideScroll = function hideScroll(type) {
document.getElementsByTagName('body')[0].style[type] = 'hidden';
document.getElementById('container').style[type] = 'hidden';
};
hideScrollX = function hideScrollX() {
hideScroll('overflowX');
};
hideScrollY = function hideScrollY() {
hideScroll('overflowY');
};
getTokenFromPosition = function getTokenFromPosition(position) {
var bsl = new bslHelper(editor.getModel(), position);
return bsl.getLastToken();
};
getLastToken = function getLastToken() {
return getTokenFromPosition(editor.getPosition());
};
hideSuggestionsList = function hideSuggestionsList() {
editor.trigger("editor", "hideSuggestWidget"); // github.com
};
hideSignatureList = function hideSignatureList() {
signatureVisible = false;
var widget = document.querySelector('.parameter-hints-widget');
if (widget) widget.style.display = 'none';
};
hideHoverList = function hideHoverList() {
var hovers = document.querySelectorAll('.monaco-editor-hover .hover-row');
hovers.forEach(function (hover) {
hover.remove();
});
};
openSearchWidget = function openSearchWidget() {
getActiveEditor().trigger('', 'actions.find');
setFindWidgetDisplay('inherit');
focusFindWidgetInput();
};
closeSearchWidget = function closeSearchWidget() {
getActiveEditor().trigger('', 'closeFindWidget');
setFindWidgetDisplay('none');
};
setFontSize = function setFontSize(fontSize) {
editor.updateOptions({
fontSize: fontSize
});
};
setFontFamily = function setFontFamily(fontFamily) {
editor.updateOptions({
fontFamily: fontFamily
});
};
setFontWeight = function setFontWeight(fontWeight) {
editor.updateOptions({
fontWeight: fontWeight
});
};
setLineHeight = function setLineHeight(lineHeight) {
editor.updateOptions({
lineHeight: lineHeight
});
};
setLetterSpacing = function setLetterSpacing(letterSpacing) {
editor.updateOptions({
letterSpacing: letterSpacing
});
};
renderWhitespace = function renderWhitespace(enabled) {
var mode = enabled ? 'all' : 'none';
editor.updateOptions({
renderWhitespace: mode
});
};
showStatusBar = function showStatusBar() {
var overlapScroll = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
if (!statusBarWidget) createStatusBarWidget(overlapScroll);
};
hideStatusBar = function hideStatusBar() {
if (statusBarWidget) {
if (editor.navi) editor.getModifiedEditor().removeOverlayWidget(statusBarWidget);else editor.removeOverlayWidget(statusBarWidget);
statusBarWidget = null;
}
};
addBookmark = function addBookmark(lineNumber) {
if (lineNumber <= getLineCount()) {
var bookmark = editor.bookmarks.get(lineNumber);
if (!bookmark) updateBookmarks(lineNumber);
return !bookmark ? true : false;
} else {
editor.bookmarks.delete(lineNumber);
return false;
}
};
removeBookmark = function removeBookmark(lineNumber) {
if (lineNumber < getLineCount()) {
var bookmark = editor.bookmarks.get(lineNumber);
if (bookmark) updateBookmarks(lineNumber);
return bookmark ? true : false;
} else {
editor.bookmarks.delete(lineNumber);
return false;
}
};
removeAllBookmarks = function removeAllBookmarks() {
editor.bookmarks.clear();
updateBookmarks();
};
getBookmarks = function getBookmarks() {
var sorted_bookmarks = getSortedBookmarks();
return Array.from(sorted_bookmarks.keys());
};
setActiveSuggestLabel = function setActiveSuggestLabel(label) {
var element = document.querySelector('.monaco-list-rows .focused .monaco-icon-name-container');
if (element) element.innerText = label;
};
setSuggestItemDetailById = function setSuggestItemDetailById(rowId, detailInList) {
var documentation = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
var i = parseInt(rowId);
var suggestWidget = getSuggestWidget();
if (suggestWidget && i < suggestWidget.widget.list.view.items.length) {
var suggest_item = suggestWidget.widget.list.view.items[i];
suggest_item.element.completion.detail = detailInList;
if (documentation) suggest_item.element.completion.documentation = documentation;
var detail_element = getChildWithClass(suggest_item.row.domNode, 'details-label');
if (detail_element) detail_element.innerText = detailInList;
}
};
setActiveSuggestDetail = function setActiveSuggestDetail(detailInList) {
var detailInSide = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
var maxSideHeightInPixels = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 800;
var listRowDetail = document.querySelector('.monaco-list-rows .focused .details-label');
if (listRowDetail) listRowDetail.innerText = detailInList;
var sideDetailHeader = document.querySelector('.suggest-widget.docs-side .details .header');
if (sideDetailHeader) {
if (!detailInSide) detailInSide = detailInList;
sideDetailHeader.innerText = detailInSide;
var sideDetailElement = document.querySelector('.suggest-widget.docs-side .details');
var contentHeightInPixels = sideDetailHeader.scrollHeight;
var viewportHeightInPixels = Math.min(maxSideHeightInPixels, contentHeightInPixels);
sideDetailElement.style.height = viewportHeightInPixels.toString() + 'px';
}
};
hasTextFocus = function hasTextFocus() {
return editor.hasTextFocus();
};
setActiveSuggestionAcceptors = function setActiveSuggestionAcceptors(characters) {
activeSuggestionAcceptors = characters.split('|');
};
nextMatch = function nextMatch() {
getActiveEditor().trigger('', 'editor.action.nextMatchFindAction');
};
previousMatch = function previousMatch() {
getActiveEditor().trigger('', 'editor.action.previousMatchFindAction');
};
setOption = function setOption(optionName, optionValue) {
setTimeout(function () {
editor[optionName] = optionValue;
editor_options[optionName] = optionValue;
if (optionName == 'generateBeforeSignatureEvent') startStopSignatureObserver();
if (optionName == 'generateSelectSuggestEvent') startStopSuggestSelectionObserver();
if (optionName == 'disableDefinitionMessage') startStopDefinitionMessegeObserver();
if (optionName == 'generateSuggestActivationEvent') startStopSuggestActivationObserver();
}, 10);
};
getOption = function getOption(optionName) {
return editor[optionName];
};
disableKeyBinding = function disableKeyBinding(keybinding) {
var bind_str = keybinding.toString();
var key_name = 'kbinding_' + bind_str;
if (editor[key_name]) editor[key_name].set(true);else editor[key_name] = editor.createContextKey(key_name, true);
editor.addCommand(keybinding, function () {
sendEvent('EVENT_KEY_BINDING_' + bind_str);
}, key_name);
};
enableKeyBinding = function enableKeyBinding(keybinding) {
var key_name = 'kbinding_' + keybinding;
var context_key = editor[key_name];
if (context_key) context_key.set(false);
};
jumpToBracket = function jumpToBracket() {
editor.trigger('', 'editor.action.jumpToBracket');
};
selectToBracket = function selectToBracket() {
editor.trigger('', 'editor.action.selectToBracket');
};
revealDefinition = function revealDefinition() {
editor.trigger('', 'editor.action.revealDefinition');
};
peekDefinition = function peekDefinition() {
editor.trigger('', 'editor.action.peekDefinition');
};
setOriginalText = function setOriginalText(originalText) {
var setEmptyOriginalText = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
editor.originalText = originalText;
editor.calculateDiff = originalText || setEmptyOriginalText;
if (!editor.calculateDiff) {
editor.diffCount = 0;
editor.removeDiffWidget();
editor.diff_decorations = [];
} else calculateDiff();
editor.updateDecorations([]);
};
getOriginalText = function getOriginalText() {
return editor.originalText;
};
revealLineInCenter = function revealLineInCenter(lineNumber) {
var line = Math.min(lineNumber, getLineCount());
editor.revealLineInCenter(lineNumber);
editor.setPosition(new monaco.Position(line, 1));
};
saveViewState = function saveViewState() {
return JSON.stringify(editor.saveViewState());
};
restoreViewState = function restoreViewState(state) {
try {
editor.restoreViewState(JSON.parse(state));
return true;
} catch (e) {
return {
errorDescription: e.message
};
}
};
getDiffCount = function getDiffCount() {
return editor.diffCount ? editor.diffCount : 0;
};
formatDocument = function formatDocument() {
editor.trigger('', 'editor.action.formatDocument');
};
isSuggestWidgetVisible = function isSuggestWidgetVisible() {
var content_widget = getSuggestWidget();
return content_widget ? content_widget.widget.suggestWidgetVisible.get() : false;
};
isParameterHintsWidgetVisible = function isParameterHintsWidgetVisible() {
var content_widget = getParameterHintsWidget();
return content_widget ? content_widget.widget.visible : false;
};
insertSnippet = function insertSnippet(snippet) {
var controller = editor.getContribution("snippetController2");
if (controller) controller.insert(snippet);
};
parseSnippets = function parseSnippets(stData) {
var unionSnippets = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
var parser = new SnippetsParser();
parser.setStream(stData);
parser.parse();
var loaded_snippets = parser.getSnippets();
if (loaded_snippets) {
var snip_obj = loaded_snippets;
if (unionSnippets) snippets = Object.assign(snippets, snip_obj);else snippets = snip_obj;
return true;
}
return false;
};
setDefaultSnippets = function setDefaultSnippets() {
snippets = bslSnippets;
};
clearSnippets = function clearSnippets() {
snippets = {};
};
updateSnippetByGUID = function updateSnippetByGUID(snippetGUID) {
suggestWidget = getSuggestWidget();
if (suggestWidget) {
suggestWidget.widget.list.view.items.forEach(function (completionItem) {
if (completionItem.element.completion.guid == snippetGUID) completionItem.element.provider.resolveCompletionItem(editor.getModel(), editor.getPosition(), completionItem.element.completion);
});
}
};
setMarkers = function setMarkers(markersJSON) {
try {
var markers_array = JSON.parse(markersJSON);
var model = editor.navi ? editor.getModifiedEditor().getModel() : editor.getModel();
setModelMarkers(model, markers_array);
return true;
} catch (e) {
return {
errorDescription: e.message
};
}
};
getMarkers = function getMarkers() {
return getSortedMarkers();
};
goNextMarker = function goNextMarker() {
var sorted_markers = getSortedMarkers();
if (sorted_markers.length - 1 <= currentMarker) currentMarker = -1;
currentMarker++;
goToCurrentMarker(sorted_markers);
};
goPreviousMarker = function goPreviousMarker() {
var sorted_markers = getSortedMarkers();
currentMarker--;
if (currentMarker < 0) currentMarker = sorted_markers.length - 1;
goToCurrentMarker(sorted_markers);
};
goToFuncDefinition = function goToFuncDefinition(funcName) {
if (funcName) {
var pattern = '(процедура|procedure|функция|function)\s*' + funcName + '(';
var match = getActiveEditor().getModel().findPreviousMatch(pattern, editor.getPosition(), true);
if (match) {
editor.revealLineInCenter(match.range.startLineNumber);
editor.setPosition(new monaco.Position(match.range.startLineNumber, match.range.startColumn));
editor.focus();
return true;
}
}
return false;
};
fold = function fold() {
editor.trigger('', 'editor.fold');
};
foldAll = function foldAll() {
editor.trigger('', 'editor.foldAll');
};
unfold = function unfold() {
editor.trigger('', 'editor.unfold');
};
unfoldAll = function unfoldAll() {
editor.trigger('', 'editor.unfoldAll');
};
scale = function scale(direction) {
if (direction == 0) editor.trigger('', 'editor.action.fontZoomReset');else if (0 < direction) editor.trigger('', 'editor.action.fontZoomIn');else editor.trigger('', 'editor.action.fontZoomOut');
};
gotoLine = function gotoLine() {
editor.trigger('', 'editor.action.gotoLine');
getQuickOpenWidget().widget.quickOpenWidget.inputElement.focus();
};
showVariablesDescription = function showVariablesDescription(variablesJSON) {
try {
if (treeview != null) hideVariablesDisplay();
var variables = JSON.parse(variablesJSON);
treeview = new Treeview("#variables-tree", editor, "./tree/icons/");
treeview.replaceData(variables);
showVariablesDisplay();
return true;
} catch (e) {
return {
errorDescription: e.message
};
}
};
updateVariableDescription = function updateVariableDescription(variableId, variableJSON) {
try {
var variables = JSON.parse(variableJSON);
treeview.replaceData(variables, variableId);
treeview.open(variableId);
return true;
} catch (e) {
return {
errorDescription: e.message
};
}
};
setDefaultStyle = function setDefaultStyle() {
setFontFamily("Courier New");
setFontSize(14);
setLineHeight(16);
setLetterSpacing(0);
};
generateEventWithSuggestData = function generateEventWithSuggestData(eventName, trigger, row) {
var suggestRows = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
var bsl = new bslHelper(editor.getModel(), editor.getPosition());
var row_id = row ? row.getAttribute('data-index') : "";
var insert_text = '';
if (row_id) {
var _suggestWidget = getSuggestWidget();
if (_suggestWidget && row_id < _suggestWidget.widget.list.view.items.length) {
var suggest_item = _suggestWidget.widget.list.view.items[row_id];
insert_text = suggest_item.element.completion.insertText;
}
}
eventParams = {
trigger: trigger,
current_word: bsl.word,
last_word: bsl.lastRawExpression,
last_expression: bsl.lastExpression,
rows: suggestRows.length ? suggestRows : getSuggestWidgetRows(row),
altKey: altPressed,
ctrlKey: ctrlPressed,
shiftKey: shiftPressed,
row_id: row_id,
insert_text: insert_text
};
if (row) {
eventParams['kind'] = getChildWithClass(row, 'suggest-icon').className;
eventParams['sideDetailIsOpened'] = null != document.querySelector('.suggest-widget.docs-side .details .header');
if (eventName == 'EVENT_ON_ACTIVATE_SUGGEST_ROW' || eventName == 'EVENT_ON_DETAIL_SUGGEST_ROW') eventParams['focused'] = row.getAttribute('aria-label');else if (eventName == 'EVENT_ON_SELECT_SUGGEST_ROW') eventParams['selected'] = row.getAttribute('aria-label');
}
sendEvent(eventName, eventParams);
};
// #endregion
// #region init editor
editor = undefined;
function createEditor(language_id, text, theme) {
editor = monaco.editor.create(document.getElementById("container"), {
theme: theme,
value: text,
language: language_id,
contextmenu: true,
wordBasedSuggestions: false,
scrollBeyondLastLine: false,
insertSpaces: false,
trimAutoWhitespace: false,
autoIndent: true,
find: {
addExtraSpaceOnTop: false
},
parameterHints: {
cycle: true
},
customOptions: true
});
changeCommandKeybinding('editor.action.revealDefinition', monaco.KeyCode.F12);
changeCommandKeybinding('editor.action.peekDefinition', monaco.KeyMod.CtrlCmd | monaco.KeyCode.F12);
changeCommandKeybinding('editor.action.deleteLines', monaco.KeyMod.CtrlCmd | monaco.KeyCode.KEY_L);
changeCommandKeybinding('editor.action.selectToBracket', monaco.KeyMod.Shift | monaco.KeyMod.Alt | monaco.KeyCode.KEY_B);
setDefaultStyle();
}
function registerCodeLensProviders() {
setTimeout(function () {
for (var key in window.languages) {
if (!Object.prototype.hasOwnProperty.call(window.languages, key)) continue;
var lang = window.languages[key];
var language = lang.languageDef;
monaco.languages.registerCodeLensProvider(language.id, {
onDidChange: lang.codeLenses.onDidChange,
provideCodeLenses: lang.codeLenses.provider,
resolveCodeLens: lang.codeLenses.resolver
});
}
}, 50);
}
// Register languages
for (var _i6 = 0, _languageKeys = Object.keys(languages); _i6 < _languageKeys.length; _i6++) {
var key = _languageKeys[_i6],
lang = languages[key];
var language = lang.languageDef;
monaco.languages.register({
id: language.id
});
// Register a tokens provider for the language
monaco.languages.setMonarchTokensProvider(language.id, language.rules);
// Register providers for the new language
monaco.languages.registerCompletionItemProvider(language.id, lang.completionProvider);
monaco.languages.registerFoldingRangeProvider(language.id, lang.foldingProvider);
monaco.languages.registerSignatureHelpProvider(language.id, lang.signatureProvider);
monaco.languages.registerHoverProvider(language.id, lang.hoverProvider);
monaco.languages.registerDocumentFormattingEditProvider(language.id, lang.formatProvider);
monaco.languages.registerColorProvider(language.id, lang.colorProvider);
monaco.languages.registerDefinitionProvider(language.id, lang.definitionProvider);
if (lang.autoIndentation && lang.indentationRules) monaco.languages.setLanguageConfiguration(language.id, {
indentationRules: lang.indentationRules
});
monaco.languages.setLanguageConfiguration(language.id, {
brackets: lang.brackets,
autoClosingPairs: lang.autoClosingPairs
});
if (!editor) {
for (var _key2 in language.themes) {
if (!Object.prototype.hasOwnProperty.call(language.themes, _key2)) continue;
var value = language.themes[_key2];
monaco.editor.defineTheme(value.name, value);
monaco.editor.setTheme(value.name);
}
createEditor(language.id, getCode(), 'bsl-white');
registerCodeLensProviders();
setDefaultSnippets();
contextMenuEnabled = editor.getRawOptions().contextmenu;
editor.originalText = '';
}
}
;
for (var action_id in permanentActions) {
if (!Object.prototype.hasOwnProperty.call(permanentActions, action_id)) continue;
var action = permanentActions[action_id];
editor.addAction({
id: action_id,
label: action.label,
keybindings: [action.key, action.cmd],
precondition: null,
keybindingContext: null,
contextMenuGroupId: null,
contextMenuOrder: action.order,
run: action.callback
});
}
initEditorEventListenersAndProperies();
// #endregion
// #region editor events
function initEditorEventListenersAndProperies() {
editor.sendEvent = sendEvent;
editor.decorations = [];
editor.bookmarks = new Map();
editor.checkBookmarks = true;
editor.diff_decorations = [];
editor.updateDecorations = function (new_decorations) {
var permanent_decor = [];
editor.bookmarks.forEach(function (value) {
permanent_decor.push(value);
});
permanent_decor = permanent_decor.concat(editor.diff_decorations);
getQueryDelimiterDecorations(permanent_decor);
editor.decorations = editor.deltaDecorations(editor.decorations, permanent_decor.concat(new_decorations));
};
editor.removeDiffWidget = function () {
if (editor.diffZoneId) {
editor.removeOverlayWidget(inlineDiffWidget);
inlineDiffWidget = null;
inlineDiffEditor = null;
editor.changeViewZones(function (changeAccessor) {
changeAccessor.removeZone(editor.diffZoneId);
editor.diffZoneId = 0;
});
}
};
editor.onKeyDown(function (e) {
return editorOnKeyDown(e);
});
editor.onDidChangeModelContent(function (e) {
calculateDiff();
if (getOption('generateModificationEvent')) sendEvent('EVENT_CONTENT_CHANGED', '');
checkBookmarksAfterRemoveLine(e);
updateBookmarks(undefined);
setOption('lastContentChanges', e);
});
editor.onKeyUp(function (e) {
if (e.ctrlKey) ctrlPressed = false;
if (e.altKey) altPressed = false;
if (e.shiftKey) shiftPressed = false;
});
editor.onMouseDown(function (e) {
if (e.event.leftButton && e.event.ctrlKey) {
var position = e.target.position;
if (position) {
var target = editor.getModel().getWordAtPosition(position);
if (target) {
var current_selection = editor.getSelection();
var target_selection = new monaco.Range(position.lineNumber, target.startColumn, position.lineNumber, target.endColumn);
if (!current_selection.containsRange(target_selection)) setSelection(position.lineNumber, target.startColumn, position.lineNumber, target.endColumn);
}
}
}
var element = e.target.element;
if (element) {
checkOnLinkClick(element);
if (e.event.detail == 2 && element.classList && element.classList.contains('line-numbers')) {
var line = e.target.position.lineNumber;
updateBookmarks(line);
}
if (element.classList && element.classList.contains('diff-navi')) {
createDiffWidget(e);
}
}
});
editor.onDidScrollChange(function (e) {
if (e.scrollTop == 0) {
scrollToTop();
}
});
editor.onDidType(function (text) {
if (text === '\n') {
checkNewStringLine();
checkBookmarksAfterNewLine();
}
});
editor.onDidChangeCursorSelection(function (e) {
updateStatusBar();
onChangeSnippetSelection(e);
});
editor.onDidLayoutChange(function (e) {
setTimeout(function () {
resizeStatusBar();
}, 50);
});
}
// #endregion
// #region non-public functions
function disposeEditor() {
if (editor) {
if (editor.navi) {
editor.getOriginalEditor().getModel().dispose();
editor.getOriginalEditor().dispose();
editor.getModifiedEditor().getModel().dispose();
editor.getModifiedEditor().dispose();
} else {
editor.getModel().dispose();
}
editor.dispose();
}
}
function generateSnippetEvent(e) {
if (e.source == 'snippet') {
var last_changes = getOption('lastContentChanges');
var generate = getOption('generateSnippetEvent');
if (generate && last_changes && last_changes.versionId == e.modelVersionId && e.modelVersionId == e.oldModelVersionId) {
if (last_changes.changes.length) {
var changes = last_changes.changes[0];
var change_range = changes.range;
var content_model = monaco.editor.createModel(changes.text);
var content_range = content_model.getFullModelRange();
var target_range = new monaco.Range(change_range.startLineNumber, change_range.startColumn, change_range.startLineNumber + content_range.endLineNumber - 1, content_range.endColumn);
var event = {
text: changes.text,
range: target_range,
position: editor.getPosition(),
selection: getSelection(),
selected_text: getSelectedText()
};
sendEvent('EVENT_ON_INSERT_SNIPPET', event);
}
}
}
}
function onChangeSnippetSelection(e) {
if (e.source == 'snippet' || e.source == 'api') {
var text = editor.getModel().getValueInRange(e.selection);
var events = new Map();
events.set('ТекстЗапроса', 'EVENT_QUERY_CONSTRUCT');
events.set('ФорматнаяСтрока', 'EVENT_FORMAT_CONSTRUCT');
events.set('ВыборТипа', 'EVENT_TYPE_CONSTRUCT');
events.set('КонструкторОписанияТипов', 'EVENT_TYPEDESCRIPTION_CONSTRUCT');
var event = events.get(text);
if (event) {
var mod_event = getOption('generateModificationEvent');
if (mod_event) setOption('generateModificationEvent', false);
setText('', e.selection, false);
sendEvent(event);
if (mod_event) setOption('generateModificationEvent', true);
}
}
generateSnippetEvent(e);
}
function getSuggestWidgetRows(element) {
var rows = [];
if (element) {
for (var i = 0; i < element.parentElement.childNodes.length; i++) {
var row = element.parentElement.childNodes[i];
if (row.classList.contains('monaco-list-row')) rows.push(row.getAttribute('aria-label'));
}
}
return rows;
}
function goToCurrentMarker(sorted_marks) {
var idx = 0;
var count = getLineCount();
var decorations = [];
sorted_marks.forEach(function (value) {
if (idx == currentMarker && value.startLineNumber <= count) {
editor.revealLineInCenter(value.startLineNumber);
editor.setPosition(new monaco.Position(value.startLineNumber, value.startColumn));
var decor_class = 'code-marker';
switch (value.severity) {
case 8:
decor_class += ' marker-error';
break;
case 1:
decor_class += ' marker-hint';
break;
case 2:
decor_class += ' marker-info';
break;
case 4:
decor_class += ' marker-warning';
break;
default:
decor_class += ' marker-error';
}
decorations.push({
range: new monaco.Range(value.startLineNumber, 1, value.startLineNumber),
options: {
isWholeLine: true,
linesDecorationsClassName: decor_class
}
});
}
idx++;
});
editor.updateDecorations(decorations);
}
function getSortedMarkers() {
return monaco.editor.getModelMarkers().sort(function (a, b) {
return a.startLineNumber - b.startLineNumber;
});
}
function setModelMarkers(model, markers_array) {
var markers_data = [];
currentMarker = -1;
markers_array.forEach(function (marker) {
var severity;
switch (marker.severity) {
case "Error":
severity = monaco.MarkerSeverity.Error;
break;
case "Hint":
severity = monaco.MarkerSeverity.Hint;
break;
case "Info":
severity = monaco.MarkerSeverity.Info;
break;
case "Warning":
severity = monaco.MarkerSeverity.Warning;
break;
default:
severity = monaco.MarkerSeverity.Error;
}
markers_data.push({
startLineNumber: marker.startLineNumber ? marker.startLineNumber : marker.lineNumber,
endLineNumber: marker.endLineNumber ? marker.endLineNumber : marker.lineNumber,
startColumn: marker.startColumn ? marker.startColumn : model.getLineFirstNonWhitespaceColumn(marker.lineNumber),
endColumn: marker.endColumn ? marker.endColumn : model.getLineFirstNonWhitespaceColumn(marker.lineNumber),
severity: severity,
message: marker.message,
code: marker.code ? marker.code : '',
source: marker.source ? marker.source : ''
});
});
monaco.editor.setModelMarkers(model, "markers", markers_data);
}
function startStopDefinitionMessegeObserver() {
if (definitionObserver != null) {
definitionObserver.disconnect();
definitionObserver = null;
}
var disable_message = getOption('disableDefinitionMessage');
if (disable_message) {
definitionObserver = new MutationObserver(function (mutations) {
mutations.forEach(function (mutation) {
if (mutation.target.classList.contains('overflowingContentWidgets') && mutation.addedNodes.length) {
var element = mutation.addedNodes[0];
if (element.classList.contains('monaco-editor-overlaymessage') && element.classList.contains('fadeIn')) {
element.style.display = 'none';
}
}
});
});
definitionObserver.observe(document, {
childList: true,
subtree: true
});
}
}
function startStopSuggestActivationObserver() {
if (suggestObserver != null) {
suggestObserver.disconnect();
suggestObserver = null;
}
var fire_event = getOption('generateSuggestActivationEvent');
onSuggestListMouseOver(fire_event);
if (fire_event) {
suggestObserver = new MutationObserver(function (mutations) {
mutations.forEach(function (mutation) {
if (mutation.target.classList.contains('monaco-list-rows') && mutation.addedNodes.length) {
var element = mutation.addedNodes[0];
if (element.classList.contains('monaco-list-row') && element.classList.contains('focused')) {
removeSuggestListInactiveDetails();
generateEventWithSuggestData('EVENT_ON_ACTIVATE_SUGGEST_ROW', 'focus', element);
var alwaysDisplaySuggestDetails = getOption('alwaysDisplaySuggestDetails');
if (alwaysDisplaySuggestDetails) {
document.querySelectorAll('.monaco-list-rows .details-label').forEach(function (node) {
node.classList.add('inactive-detail');
});
document.querySelector('.monaco-list-rows .focused .details-label').classList.remove('inactive-detail');
}
}
} else if (mutation.target.classList.contains('type') || mutation.target.classList.contains('docs')) {
var _element = document.querySelector('.monaco-list-rows .focused');
if (_element) {
if (hasParentWithClass(mutation.target, 'details') && hasParentWithClass(mutation.target, 'suggest-widget')) {
generateEventWithSuggestData('EVENT_ON_DETAIL_SUGGEST_ROW', 'focus', _element);
}
}
}
});
});
suggestObserver.observe(document, {
childList: true,
subtree: true
});
}
}
function startStopSuggestSelectionObserver() {
var widget = getSuggestWidget().widget;
if (widget) {
var fire_event = getOption('generateSelectSuggestEvent');
if (fire_event) {
if (!widget.onListMouseDownOrTapOrig) widget.onListMouseDownOrTapOrig = widget.onListMouseDownOrTap;
widget.onListMouseDownOrTap = function (e) {
var element = getParentWithClass(e.browserEvent.target, 'monaco-list-row');
if (element) {
generateEventWithSuggestData('EVENT_ON_SELECT_SUGGEST_ROW', 'selection', element);
}
widget.onListMouseDownOrTapOrig(e);
};
} else if (widget.onListMouseDownOrTapOrig) {
widget.onListMouseDownOrTap = widget.onListMouseDownOrTapOrig;
}
}
}
function startStopSignatureObserver() {
if (signatureObserver != null) {
signatureObserver.disconnect();
signatureObserver = null;
}
var fire_event = getOption('generateBeforeSignatureEvent');
if (fire_event) {
signatureObserver = new MutationObserver(function (mutations) {
mutations.forEach(function (mutation) {
if (mutation.target.classList.contains('overflowingContentWidgets') && mutation.addedNodes.length) {
var element = mutation.addedNodes[0];
if (element.classList.contains('parameter-hints-widget') && !signatureVisible) {
element.style.display = 'none';
signatureObserver.disconnect();
signatureObserver = null;
}
}
});
});
signatureObserver.observe(document, {
childList: true,
subtree: true
});
}
}
function changeCommandKeybinding(command, keybinding) {
editor._standaloneKeybindingService.addDynamicKeybinding('-' + command);
editor._standaloneKeybindingService.addDynamicKeybinding(command, keybinding);
}
function getQueryDelimiterDecorations(decorations) {
if (_queryMode && editor.renderQueryDelimiters) {
var matches = editor.getModel().findMatches('^\s*;\s*$', false, true, false, null, true);
var color = '#f2f2f2';
var class_name = 'query-delimiter';
var current_theme = getCurrentThemeName();
var is_dark_theme = 0 <= current_theme.indexOf('dark');
if (is_dark_theme) {
class_name = 'query-delimiter-dark';
color = '#2d2d2d';
}
for (var idx = 0; idx < matches.length; idx++) {
var match = matches[idx];
decorations.push({
range: new monaco.Range(match.range.startLineNumber, 1, match.range.startLineNumber),
options: {
isWholeLine: true,
className: class_name,
overviewRuler: {
color: color,
darkColor: color,
position: 7
}
}
});
}
}
}
function getSuggestWidget() {
return editor._contentWidgets['editor.widget.suggestWidget'];
}
function getParameterHintsWidget() {
return editor._contentWidgets['editor.widget.parameterHintsWidget'];
}
function getFindWidget() {
return getActiveEditor()._overlayWidgets['editor.contrib.findWidget'];
}
function getQuickOpenWidget() {
return getActiveEditor()._overlayWidgets['editor.contrib.quickOpenEditorWidget'];
}
function getNativeLinkHref(element, isForwardDirection) {
if (!element || !element.classList) return '';
var href = '';
if (element.classList.contains('detected-link-active')) {
href = element.innerText;
if (isForwardDirection && element.nextSibling || isForwardDirection == null) href += getNativeLinkHref(element.nextSibling, true);
if (!isForwardDirection && element.previousSibling) href = getNativeLinkHref(element.previousSibling, false) + href;
}
return href;
}
function checkOnLinkClick(element) {
if (!element || !element.tagName) return;
if (element.tagName.toLowerCase() == 'a') {
sendEvent("EVENT_ON_LINK_CLICK", {
label: element.innerText,
href: element.dataset ? element.dataset.href : element.getAttribute('data-href')
});
setTimeout(function () {
editor.focus();
}, 100);
} else if (element.classList && element.classList.contains('detected-link-active')) {
var href = getNativeLinkHref(element, null);
if (href) {
sendEvent("EVENT_ON_LINK_CLICK", {
label: href,
href: href
});
setTimeout(function () {
editor.focus();
}, 100);
}
}
}
function deltaDecorationsForDiffEditor(standalone_editor) {
var diffDecor = standalone_editor.diffDecor;
var decorations = [];
if (diffDecor.line) decorations.push({
range: new monaco.Range(diffDecor.line, 1, diffDecor.line),
options: {
isWholeLine: true,
linesDecorationsClassName: 'diff-mark'
}
});
if (diffDecor.position) decorations.push({
range: new monaco.Range(diffDecor.position, 1, diffDecor.position),
options: {
isWholeLine: true,
linesDecorationsClassName: 'diff-editor-position'
}
});
standalone_editor.diffDecor.decor = standalone_editor.deltaDecorations(standalone_editor.diffDecor.decor, decorations);
}
function diffEditorUpdateDecorations() {
deltaDecorationsForDiffEditor(this.getModifiedEditor());
deltaDecorationsForDiffEditor(this.getOriginalEditor());
}
function diffEditorOnDidChangeCursorPosition(e) {
if (e.source != 'api') {
editor.getModifiedEditor().diffDecor.position = 0;
editor.getOriginalEditor().diffDecor.position = 0;
getActiveDiffEditor().diffDecor.position = e.position.lineNumber;
editor.diffEditorUpdateDecorations();
editor.diffCount = editor.getLineChanges().length;
if (editor.getModifiedEditor().getPosition().equals(e.position)) editor.getOriginalEditor().setPosition(e.position);else editor.getModifiedEditor().setPosition(e.position);
updateStatusBar();
}
}
function diffEditorOnDidLayoutChange(e) {
setTimeout(function () {
resizeStatusBar();
}, 50);
}
function getActiveDiffEditor() {
var active_editor = null;
if (editor.getModifiedEditor().diffDecor.position) active_editor = editor.getModifiedEditor();else if (editor.getOriginalEditor().diffDecor.position) active_editor = editor.getOriginalEditor();else active_editor = editor.getModifiedEditor().hasTextFocus() ? editor.getModifiedEditor() : editor.getOriginalEditor();
return active_editor;
}
function getActiveEditor() {
return editor.navi ? getActiveDiffEditor() : editor;
}
function diffEditorOnKeyDown(e) {
if (e.ctrlKey && (e.keyCode == 36 || e.keyCode == 38)) {
// Ctrl+F or Ctrl+H
setFindWidgetDisplay('inherit');
} else if (e.keyCode == 9) {
// Esc
closeSearchWidget();
} else if (e.keyCode == 61) {
// F3
var standalone_editor = getActiveDiffEditor();
if (!e.altKey && !e.shiftKey) {
if (e.ctrlKey) {
standalone_editor.trigger('', 'actions.find');
standalone_editor.focus();
previousMatch();
} else standalone_editor.trigger('', 'editor.action.findWithSelection');
setFindWidgetDisplay('inherit');
standalone_editor.focus();
focusFindWidgetInput();
}
}
}
function generateOnKeyDownEvent(e) {
var fire_event = getOption('generateOnKeyDownEvent');
var filter = getOption('onKeyDownFilter');
var filter_list = filter ? filter.split(',') : [];
fire_event = fire_event && (!filter || 0 <= filter_list.indexOf(e.keyCode.toString()));
if (fire_event) {
var find_widget = getFindWidget();
var event_params = {
keyCode: e.keyCode,
suggestWidgetVisible: isSuggestWidgetVisible(),
parameterHintsWidgetVisible: isParameterHintsWidgetVisible(),
findWidgetVisible: find_widget && find_widget.position ? true : false,
ctrlPressed: e.ctrlKey,
altPressed: e.altKey,
shiftPressed: e.shiftKey,
position: editor.getPosition()
};
sendEvent('EVENT_ON_KEY_DOWN', event_params);
}
}
function editorOnKeyDown(e) {
generateOnKeyDownEvent(e);
editor.lastKeyCode = e.keyCode;
if (e.keyCode == 16 && editor.getPosition().lineNumber == 1)
// ArrowUp
scrollToTop();else if (e.keyCode == 3 && getOption('generateSelectSuggestEvent')) {
// Enter
var element = document.querySelector('.monaco-list-row.focused');
if (element) {
e.preventDefault();
e.stopPropagation();
setTimeout(function () {
generateEventWithSuggestData('EVENT_ON_SELECT_SUGGEST_ROW', 'selection', element);
}, 10);
}
} else if (e.ctrlKey && (e.keyCode == 36 || e.keyCode == 38)) {
// Ctrl+F or Ctrl+H
setFindWidgetDisplay('inherit');
} else if (e.keyCode == 9) {
// Esc
setFindWidgetDisplay('none');
hideSuggestionsList();
} else if (e.keyCode == 61) {
// F3
if (!e.altKey && !e.shiftKey) {
if (e.ctrlKey) {
editor.trigger('', 'actions.find');
previousMatch();
} else editor.trigger('', 'editor.action.findWithSelection');
setFindWidgetDisplay('inherit');
editor.focus();
focusFindWidgetInput();
}
} else if (e.keyCode == 2) {
// Tab
var fire_event = getOption('generateSelectSuggestEvent');
if (fire_event) {
var _element2 = document.querySelector('.monaco-list-row.focused');
if (_element2) {
e.preventDefault();
e.stopPropagation();
setTimeout(function () {
generateEventWithSuggestData('EVENT_ON_SELECT_SUGGEST_ROW', 'selection', _element2);
}, 10);
}
}
}
if (e.altKey && e.keyCode == 87) {
// fix github.com
e.preventDefault();
setText('[');
}
if (e.ctrlKey) ctrlPressed = true;
if (e.altKey) altPressed = true;
if (e.shiftKey) shiftPressed = true;
checkEmptySuggestions();
}
function initContextMenuActions() {
contextActions.forEach(function (action) {
action.dispose();
});
var actions = getActions(version1C);
for (var _action_id in actions) {
if (!Object.prototype.hasOwnProperty.call(actions, _action_id)) continue;
var _action = actions[_action_id];
var menuAction = editor.addAction({
id: _action_id,
label: _action.label,
keybindings: [_action.key, _action.cmd],
precondition: null,
keybindingContext: null,
contextMenuGroupId: 'navigation',
contextMenuOrder: _action.order,
run: _action.callback
});
contextActions.push(menuAction);
}
}
function checkNewStringLine() {
if (getCurrentLanguageId() == 'bsl') {
var model = editor.getModel();
var position = editor.getPosition();
var line = position.lineNumber;
var length = model.getLineLength(line);
var expression = model.getValueInRange(new monaco.Range(line, position.column, line, length + 1));
var column = model.getLineLastNonWhitespaceColumn(line - 1);
var char = model.getValueInRange(new monaco.Range(line - 1, column - 1, line - 1, column));
var token = getTokenFromPosition(new monaco.Position(line - 1, column));
if (token == 'stringbsl' || 0 <= token.indexOf('string.invalid') || 0 <= token.indexOf('query') || char == '|') {
if (token != 'query.quotebsl' || char == '|') {
var range = new monaco.Range(line, position.column, line, length + 2);
var operation = {
range: range,
text: '|' + expression,
forceMoveMarkers: true
};
editor.executeEdits('nql', [operation]);
editor.setPosition(new monaco.Position(line, position.column + 1));
}
}
}
}
function hasParentWithClass(element, className) {
if (!element || !element.className) return false;
if (0 <= element.className.split(' ').indexOf(className)) return true;
return element.parentNode && hasParentWithClass(element.parentNode, className);
}
function getParentWithClass(element, className) {
if (!element) return null;
if (element.className && 0 <= element.className.split(' ').indexOf(className)) return element;
if (element.parentNode) return getParentWithClass(element.parentNode, className);else return null;
}
function getChildWithClass(element, className) {
if (!element || !element.childNodes) return null;
for (var i = 0; i < element.childNodes.length; i++) {
var child = element.childNodes[i];
if (child.className && 0 <= child.className.split(' ').indexOf(className)) return child;else if (child.childNodes.length) {
child = getChildWithClass(child, className);
if (child) return child;
}
}
return null;
}
setFindWidgetDisplay = function setFindWidgetDisplay(value) {
var find_widget = getFindWidget();
if (find_widget) find_widget.widget._domNode.style.display = value;
};
function setFindWidgetDisplay(value) {
var find_widget = getFindWidget();
if (find_widget) find_widget.widget._domNode.style.display = value;
}
function focusFindWidgetInput() {
var find_widget = getFindWidget();
if (find_widget) find_widget.widget.focusFindInput();
}
function updateStatusBar() {
if (statusBarWidget) {
var status = '';
if (editor.navi) {
var standalone_editor = getActiveDiffEditor();
status = 'Ln ' + standalone_editor.getPosition().lineNumber;
status += ', Col ' + standalone_editor.getPosition().column;
} else {
status = 'Ln ' + getCurrentLine();
status += ', Col ' + getCurrentColumn();
}
if (!engLang) status = status.replace('Ln', 'Стр').replace('Col', 'Кол');
statusBarWidget.domNode.firstElementChild.innerText = status;
}
}
function resizeStatusBar() {
if (statusBarWidget) {
var element = statusBarWidget.domNode;
if (statusBarWidget.overlapScroll) {
element.style.top = editor.getDomNode().clientHeight - 20 + 'px';
} else {
var layout = getActiveEditor().getLayoutInfo();
element.style.top = editor.getDomNode().offsetHeight - 20 - layout.horizontalScrollbarHeight + 'px';
}
}
}
function checkBookmarksAfterNewLine() {
var line = getCurrentLine();
var content = getLineContent(line);
if (content) line--;
var line_check = getLineCount();
while (line <= line_check) {
var bookmark = editor.bookmarks.get(line_check);
if (bookmark) {
bookmark.range.startLineNumber = line_check + 1;
bookmark.range.endLineNumber = line_check + 1;
editor.bookmarks.set(line_check + 1, bookmark);
editor.bookmarks.delete(line_check);
}
line_check--;
}
updateBookmarks(undefined);
}
function checkBookmarksAfterRemoveLine(contentChangeEvent) {
if (contentChangeEvent.changes.length && editor.checkBookmarks) {
var changes = contentChangeEvent.changes[0];
var range = changes.range;
if (!changes.text && range.startLineNumber != range.endLineNumber) {
var line = range.startLineNumber;
var prev_bookmark = editor.bookmarks.get(range.endLineNumber);
if (prev_bookmark) {
for (l = line; l <= range.endLineNumber; l++) {
editor.bookmarks.delete(l);
}
prev_bookmark.range.startLineNumber = line;
prev_bookmark.range.endLineNumber = line;
editor.bookmarks.set(line, prev_bookmark);
}
for (l = line + 1; l <= range.endLineNumber; l++) {
editor.bookmarks.delete(l);
}
var line_check = range.endLineNumber;
var diff = range.endLineNumber - line;
while (line_check < getLineCount()) {
var bookmark = editor.bookmarks.get(line_check);
if (bookmark) {
bookmark.range.startLineNumber = line_check - diff;
bookmark.range.endLineNumber = line_check - diff;
editor.bookmarks.set(line_check - diff, bookmark);
editor.bookmarks.delete(line_check);
}
line_check++;
}
}
}
}
function checkBookmarksCount() {
var count = getLineCount();
var keys = [];
editor.bookmarks.forEach(function (value, key) {
if (count < key) keys.push(key);
});
keys.forEach(function (key) {
editor.bookmarks.delete(key);
});
}
function checkEmptySuggestions() {
var msg_element = document.querySelector('.suggest-widget .message');
if (msg_element && msg_element.innerText && !msg_element.style.display) {
var word = editor.getModel().getWordAtPosition(editor.getPosition());
if (!word) {
hideSuggestionsList();
setTimeout(function () {
triggerSuggestions();
}, 10);
}
}
}
function getCurrentThemeName() {
var queryPostfix = '-query';
var currentTheme = editor._themeService.getTheme().themeName;
var is_query = _queryMode || DCSMode;
if (is_query && currentTheme.indexOf(queryPostfix) == -1) currentTheme += queryPostfix;else if (!is_query && currentTheme.indexOf(queryPostfix) >= 0) currentTheme = currentTheme.replace(queryPostfix, '');
return currentTheme;
}
function isDiffEditorHasChanges() {
return diffEditor.getOriginalEditor().getValue() != diffEditor.getModifiedEditor().getValue();
}
function getDiffChanges() {
var changes = diffEditor.getLineChanges();
if (Array.isArray(changes)) {
editor.diffCount = changes.length;
editor.diff_decorations = [];
if (isDiffEditorHasChanges()) {
changes.forEach(function (e) {
var startLineNumber = e.modifiedStartLineNumber;
var endLineNumber = e.modifiedEndLineNumber || startLineNumber;
var color = '#f8a62b';
var class_name = 'diff-changed';
var range = new monaco.Range(startLineNumber, 1, endLineNumber, 1);
if (e.originalEndLineNumber === 0) {
color = '#10aa00';
class_name = 'diff-new';
} else if (e.modifiedEndLineNumber === 0) {
color = '#dd0000';
class_name = 'diff-removed';
range = new monaco.Range(startLineNumber, Number.MAX_VALUE, startLineNumber, Number.MAX_VALUE);
}
editor.diff_decorations.push({
range: range,
options: {
isWholeLine: true,
linesDecorationsClassName: 'diff-navi ' + class_name,
overviewRuler: {
color: color,
darkColor: color,
position: 4
}
}
});
});
}
editor.updateDecorations([]);
editor.diffTimer = 0;
}
}
function calculateDiff() {
if (editor.calculateDiff) {
if (editor.diffTimer) clearTimeout(editor.diffTimer);
editor.diffTimer = setTimeout(function () {
if (!diffEditor) {
diffEditor = monaco.editor.createDiffEditor(document.createElement("div"));
diffEditor.onDidUpdateDiff(function () {
getDiffChanges();
});
}
diffEditor.setModel({
original: monaco.editor.createModel(editor.originalText),
modified: editor.getModel()
});
}, 50);
}
}
function createStatusBarWidget(overlapScroll) {
statusBarWidget = {
domNode: null,
overlapScroll: overlapScroll,
getId: function getId() {
return 'bsl.statusbar.widget';
},
getDomNode: function getDomNode() {
if (!this.domNode) {
this.domNode = document.createElement('div');
this.domNode.classList.add('statusbar-widget');
if (this.overlapScroll) {
this.domNode.style.right = '0';
this.domNode.style.top = editor.getDomNode().offsetHeight - 20 + 'px';
} else {
var layout = getActiveEditor().getLayoutInfo();
this.domNode.style.right = layout.verticalScrollbarWidth + 'px';
this.domNode.style.top = editor.getDomNode().offsetHeight - 20 - layout.horizontalScrollbarHeight + 'px';
}
this.domNode.style.height = '20px';
this.domNode.style.minWidth = '125px';
this.domNode.style.textAlign = 'center';
this.domNode.style.zIndex = 1;
this.domNode.style.fontSize = '12px';
var pos = document.createElement('div');
pos.style.margin = 'auto 10px';
this.domNode.appendChild(pos);
}
return this.domNode;
},
getPosition: function getPosition() {
return null;
}
};
if (editor.navi) editor.getModifiedEditor().addOverlayWidget(statusBarWidget);else editor.addOverlayWidget(statusBarWidget);
updateStatusBar();
}
function createDiffWidget(e) {
if (inlineDiffWidget) {
editor.removeDiffWidget();
} else {
var element = e.target.element;
var line_number = e.target.position.lineNumber;
var reveal_line = false;
if (line_number == getLineCount()) {
line_number--;
reveal_line = true;
}
var class_name = 'new-block';
if (element.classList.contains('diff-changed')) class_name = 'changed-block';else if (element.classList.contains('diff-removed')) class_name = 'removed-block';
editor.changeViewZones(function (changeAccessor) {
var domNode = document.getElementById('diff-zone');
if (!domNode) {
domNode = document.createElement('div');
domNode.setAttribute('id', 'diff-zone');
}
editor.removeDiffWidget();
editor.diffZoneId = changeAccessor.addZone({
afterLineNumber: line_number,
afterColumn: 1,
heightInLines: 10,
domNode: domNode,
onDomNodeTop: function onDomNodeTop(top) {
if (inlineDiffWidget) {
var layout = editor.getLayoutInfo();
inlineDiffWidget.domNode.style.top = top + 'px';
inlineDiffWidget.domNode.style.width = layout.contentWidth - layout.verticalScrollbarWidth + 'px';
}
}
});
});
setTimeout(function () {
inlineDiffWidget = {
domNode: null,
getId: function getId() {
return 'bsl.diff.widget';
},
getDomNode: function getDomNode() {
if (!this.domNode) {
this.domNode = document.createElement('div');
this.domNode.setAttribute("id", "diff-widget");
var layout = editor.getLayoutInfo();
var diff_zone = document.getElementById('diff-zone');
var rect = diff_zone.getBoundingClientRect();
this.domNode.style.left = rect.left - 1 + 'px';
this.domNode.style.top = rect.top + 'px';
this.domNode.style.height = rect.height + 'px';
this.domNode.style.width = layout.contentWidth - layout.verticalScrollbarWidth + 'px';
var currentTheme = getCurrentThemeName();
var header = document.createElement('div');
header.classList.add('diff-header');
header.classList.add(class_name);
if (0 <= currentTheme.indexOf('dark')) header.classList.add('dark');
header.innerText = engLang ? 'changes' : 'изменения';
var close_button = document.createElement('div');
close_button.classList.add('diff-close');
close_button.onclick = editor.removeDiffWidget;
header.appendChild(close_button);
this.domNode.appendChild(header);
var body = document.createElement('div');
body.classList.add('diff-body');
body.classList.add(class_name);
this.domNode.appendChild(body);
setTimeout(function () {
var language_id = getCurrentLanguageId();
inlineDiffEditor = monaco.editor.createDiffEditor(body, {
theme: currentTheme,
language: language_id,
contextmenu: false,
automaticLayout: true,
renderSideBySide: false
});
var originalModel = monaco.editor.createModel(editor.originalText);
var modifiedModel = editor.getModel();
monaco.editor.setModelLanguage(originalModel, language_id);
inlineDiffEditor.setModel({
original: originalModel,
modified: modifiedModel
});
inlineDiffEditor.navi = monaco.editor.createDiffNavigator(inlineDiffEditor, {
followsCaret: true,
ignoreCharChanges: true
});
setTimeout(function () {
inlineDiffEditor.revealLineInCenter(line_number);
}, 10);
if (reveal_line) editor.revealLine(line_number + 1);
}, 10);
}
return this.domNode;
},
getPosition: function getPosition() {
return null;
}
};
editor.addOverlayWidget(inlineDiffWidget);
}, 50);
}
}
function removeSuggestListInactiveDetails() {
document.querySelectorAll('.monaco-list-rows .details-label').forEach(function (node) {
node.classList.remove('inactive-detail');
});
document.querySelectorAll('.monaco-list-rows .readMore').forEach(function (node) {
node.classList.remove('inactive-more');
});
}
function onSuggestListMouseOver(activationEventEnabled) {
var widget = getSuggestWidget().widget;
if (activationEventEnabled) {
widget.listElement.onmouseoverOrig = widget.listElement.onmouseover;
widget.listElement.onmouseover = function (e) {
removeSuggestListInactiveDetails();
var parent_row = getParentWithClass(e.target, 'monaco-list-row');
if (parent_row) {
if (!parent_row.classList.contains('focused')) {
var details = getChildWithClass(parent_row, 'details-label');
if (details) {
details.classList.add('inactive-detail');
generateEventWithSuggestData('EVENT_ON_ACTIVATE_SUGGEST_ROW', 'hover', parent_row);
}
var read_more = getChildWithClass(parent_row, 'readMore');
if (read_more) read_more.classList.add('inactive-more');
if (typeof widget.listElement.onmouseoverOrig == 'function') widget.listElement.onmouseoverOrig(e);
}
}
};
} else {
if (widget.listElement.onmouseoverOrig) widget.listElement.onmouseover = suggestWidget.widget.listElement.onmouseoverOrig;
}
}
function eraseTextBeforeUpdate() {
editor.checkBookmarks = false;
bslHelper.setText('', editor.getModel().getFullModelRange(), false);
editor.checkBookmarks = true;
}
function showVariablesDisplay() {
document.getElementById("container").style.height = "70%";
getActiveEditor().layout();
document.getElementById("display-title").innerHTML = engLang ? "Variables" : "Просмотр значений переменных:";
var element = document.getElementById("display");
element.style.height = "30%";
element.style.display = "block";
}
function hideVariablesDisplay() {
document.getElementById("container").style.height = "100%";
getActiveEditor().layout();
var element = document.getElementById("display");
element.style.height = "0";
element.style.display = "none";
treeview.dispose();
treeview = null;
}
function setThemeVariablesDisplay(theme) {
if (0 < theme.indexOf('dark')) document.getElementById("display").classList.add('dark');else document.getElementById("display").classList.remove('dark');
}
// #endregion
// #region browser events
document.onclick = function (e) {
if (!e || !e.target) return;
if (e.target.classList && e.target.classList.contains('codicon-close')) {
if (hasParentWithClass(e.target, 'find-widget')) setFindWidgetDisplay('none');
} else if (e.target.id == 'event-button' && events_queue.length) {
var eventData1C = events_queue.shift();
e.eventData1C = eventData1C;
console.debug(eventData1C.event, eventData1C.params);
}
};
document.onkeypress = function (e) {
editor.lastKeyCode = e.keyCode;
var char = String.fromCharCode(e.keyCode);
if (Array.isArray(activeSuggestionAcceptors) && 0 <= activeSuggestionAcceptors.indexOf(char.toLowerCase())) {
var element = document.querySelector('.monaco-list-row.focused');
if (element) {
var fire_event = getOption('generateSelectSuggestEvent');
if (fire_event) {
generateEventWithSuggestData('EVENT_ON_SELECT_SUGGEST_ROW', 'force-selection-' + char, element);
}
if (!editor.skipAcceptionSelectedSuggestion) editor.trigger('', 'acceptSelectedSuggestion');
return editor.skipInsertSuggestionAcceptor ? false : true;
}
}
};
window.addEventListener('resize', function (event) {
if (editor.autoResizeEditorLayout) editor.layout();else resizeStatusBar();
}, true);
document.getElementById("display-close").addEventListener("click", function (event) {
hideVariablesDisplay();
});
// #endregion
// Public API for 1C HTML document
window.enableQuickSuggestions = enableQuickSuggestions;
window.minimap = minimap;
window.getText = getText;
window.setText = setText;
window.eraseText = eraseText;
window.setCustomCodeLenses = setCustomCodeLenses;
window.markError = markError;
window.showVariablesDescription = showVariablesDescription;
window.setCustomHovers = setCustomHovers;
window.clearMetadata = clearMetadata;
window.setOption = setOption;
window.hideScrollX = hideScrollX;
window.hideScrollY = hideScrollY;
window.getVarsNames = getVarsNames;
window.findText = findText;
window.parseCommonModule = parseCommonModule;
window.updateMetadata = updateMetadata;
window.triggerSuggestions = triggerSuggestions;
window.updateSnippetByGUID = updateSnippetByGUID;
window.updateVariableDescription = updateVariableDescription;
Object.defineProperty(window, 'queryMode', {
configurable: true,
get: function () {
return _queryMode;
}
});
window.editorReady = true;
});