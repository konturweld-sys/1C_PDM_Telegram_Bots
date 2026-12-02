function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) || !t) return t; var r; if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) { var i = r.call(t, e || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === e ? String : Number)(t); }
var Treeview = /*#__PURE__*/function () {
  "use strict";

  function Treeview(treeviewId, editor, imageBase) {
    _classCallCheck(this, Treeview);
    var self = this;
    this.treeviewId = treeviewId;
    this.editor = editor;
    this.selected = null;
    this.imageBase = imageBase;
    this.clickListener = function (event) {
      self.on("click", event);
    };
    document.querySelector(this.treeviewId).addEventListener("click", this.clickListener);
  }
  return _createClass(Treeview, [{
    key: "on",
    value: function on(eventName, eventData) {
      var _this = this;
      switch (eventName) {
        case "click":
          {
            console.log(eventData);
            if (eventData.target.tagName == 'A') {
              eventData.preventDefault();
              var element = eventData.target;
              if (this.editor) {
                this.editor.sendEvent("EVENT_ON_LINK_CLICK", {
                  label: element.innerText,
                  href: element.getAttribute('href')
                });
              }
            } else if (eventData.target.nodeName == 'SUMMARY' && !eventData.target.parentNode.hasAttribute("open")) {
              if (eventData.target.dataset.requested == "false" && !eventData.target.classList.contains('final')) {
                eventData.target.classList.add('loading');
                eventData.preventDefault();
                if (this.editor) {
                  var request = {
                    variableName: eventData.target.dataset.label,
                    variableId: eventData.target.id,
                    variablePath: eventData.target.dataset.path
                  };
                  this.editor.sendEvent("EVENT_GET_VARIABLE_DATA", request);
                } else {
                  setTimeout(function () {
                    eventData.target.dataset.requested = true;
                    _this.open(eventData.target.id);
                  }, 500);
                }
              } else if (eventData.target.classList.contains('final')) {
                eventData.preventDefault();
              }
            } else if (eventData.target.nodeName == 'SUMMARY' && eventData.target.parentNode.hasAttribute("open")) {} else {
              eventData.preventDefault();
            }
            break;
          }
      }
    }
  }, {
    key: "appendData",
    value: function appendData(data, targetId) {
      if (targetId != null) {
        var target = document.getElementById(targetId);
        target.parentNode.innerHTML += this.parseData(data);
      } else {
        var _target = document.querySelector(this.treeviewId);
        _target.innerHTML += this.parseData(data);
      }
    }
  }, {
    key: "replaceData",
    value: function replaceData(data, targetId) {
      if (targetId != null) {
        var target = document.getElementById(targetId);
        target.parentNode.outerHTML = this.parseData(data);
        document.getElementById(targetId).dataset.requested = true;
      } else {
        var _target2 = document.querySelector(this.treeviewId);
        _target2.innerHTML = this.parseData(data);
      }
    }
  }, {
    key: "parseData",
    value: function parseData(data) {
      var me = this;
      var buf = Object.keys(data).map(function (key) {
        return "<details><summary  id=\"".concat(key, "\" data-label=\"").concat(data[key].label, "\" data-requested=\"false\" data-path=\"").concat(data[key].path, "\" class=\"").concat(data[key].class, "\">\n      <img class=\"icon\" src=\"").concat(me.imageBase).concat(data[key].icon ? data[key].icon : data[key].children ? 'structure.png' : 'undefined.png', "\"> </img>\n      ").concat(data[key].label, "<span class=\"equal\"> = </span>\n      ").concat(Object.keys(data[key]).map(function (subkey) {
          return subkey == 'type' || subkey == 'value' ? "<span class=\"".concat(subkey, "\">").concat(data[key][subkey], "</span>") : ' ';
        }).join(' '), "\n      </summary>\n      ").concat(data[key].children ? me.parseData(data[key].children) : "", "</details>");
      });
      return buf.join("\n");
    }
  }, {
    key: "open",
    value: function open(id) {
      var node = document.getElementById(id);
      while (node.parentNode.nodeName == "DETAILS") {
        node.classList.remove('loading');
        node = node.parentNode;
        node.setAttribute("open", "true");
      }
    }
  }, {
    key: "close",
    value: function close(id) {
      var node = document.getElementById(id).parentNode;
      node.removeAttribute("open");
      var detailNodes = node.querySelectorAll("DETAILS");
      detailNodes.forEach(function (node) {
        return node.removeAttribute("open");
      });
    }
  }, {
    key: "select",
    value: function select(id) {
      this.open(id);
      document.getElementById(id).focus();
      document.getElementById(id).click();
    }
  }, {
    key: "dispose",
    value: function dispose() {
      document.querySelector(this.treeviewId).removeEventListener("click", this.clickListener);
      document.querySelector(this.treeviewId).innerHTML = '';
    }
  }]);
}();