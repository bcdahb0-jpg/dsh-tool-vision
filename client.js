/**
 * dsh-tool-vision — browser half.
 *
 * A "视觉模型" section inside the Web UI settings page: edits the
 * `tool-vision` settings namespace (API endpoint, key, model, bridge
 * options) through the settings scope transport. Changes hot-apply via the
 * host settings provider — no restart needed.
 *
 * Hand-written ModuleLoader bundle — no build step required.
 */
window.__ModuleLoader__.load({
  id: "dsh-tool-vision",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    var react = require("react");
    var h = react.createElement;

    // ── CSS (theme tokens) ────────────────────────────────────────────────
    var CSS = ".__tv_root{max-width:640px;display:flex;flex-direction:column;gap:10px}" +
      ".__tv_field{display:flex;flex-direction:column;gap:4px}" +
      ".__tv_label{font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary);display:flex;align-items:center;gap:6px}" +
      ".__tv_override{font-size:10px;color:var(--dsw-alias-state-business-primary);border:1px solid var(--dsw-alias-border-l2);border-radius:4px;padding:0 4px}" +
      ".__tv_hint{font-size:11px;color:var(--dsw-alias-label-tertiary)}" +
      ".__tv_input{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);font:inherit;color:var(--dsw-alias-label-primary);border-radius:8px;padding:6px 10px;font-size:13px;box-sizing:border-box;width:100%}" +
      ".__tv_row{display:flex;align-items:center;gap:8px}" +
      ".__tv_modelRow{gap:6px}" +
      ".__tv_modelSelect{flex:1;min-width:0;width:auto}" +
      ".__tv_modelBtn{flex:0 0 auto;white-space:nowrap}" +
      ".__tv_check{accent-color:var(--dsw-alias-state-business-primary)}" +
      ".__tv_actions{display:flex;gap:8px;align-items:center;margin-top:4px}" +
      ".__tv_btn{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);border-radius:8px;padding:6px 14px;font:inherit;font-size:13px;cursor:pointer}" +
      ".__tv_btn:hover:not(:disabled){border-color:var(--dsw-alias-state-business-primary)}" +
      ".__tv_btn:disabled{opacity:.5;cursor:default}" +
      ".__tv_btnPrimary{border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-state-business-primary);color:var(--dsw-alias-label-on-accent)}" +
      ".__tv_status{font-size:12px;color:var(--dsw-alias-label-tertiary)}" +
      ".__tv_error{font-size:12px;color:var(--dsw-alias-state-error-primary)}" +
      ".__tv_unavailable{font-size:13px;color:var(--dsw-alias-label-tertiary)}";
    var tagId = "dsh-tool-vision/main.css";
    if (typeof document !== "undefined" && document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
      var tag = document.createElement("style");
      tag.dataset.plugin = "dsh-tool-vision";
      tag.dataset.pluginCss = tagId;
      tag.textContent = CSS;
      document.head.appendChild(tag);
    }

    // ── locale ────────────────────────────────────────────────────────────
    var NS = "toolVision";
    var inject = ["slots", "locale", "settingsScope"];
    var zh = {
      nav: "视觉模型",
      intro: "外置视觉模型配置：Agent 通过 inspect_image 工具把图片发给该端点分析。修改后即时生效（settings.yaml 热重载）。",
      apiKeyHint: "留空保持当前密钥。密钥只写不读，不会回显。",
      maxTokens: "最大输出 Tokens",
      timeoutMs: "请求超时（毫秒）",
      maxImageBytes: "本地图片大小上限（字节）",
      bridgeTextOnly: "图片桥接（文本模型贴图自动转 inspect_image 指引）",
      bridgeExportDir: "桥接图片导出目录（空 = 系统临时目录）",
      multimodalModels: "多模态白名单（逗号分隔，这些模型直收图片块）",
      bridgeModel: "桥接模型条目（模型选择器出现“tool-vision 桥接”，贴图可过审）",
      bridgeRoute: "桥接路由名（选择器里的 provider id）",
      bridgeProvider: "桥接委托的文本模型 provider（默认 deepseek-official）",
      bridgeModelIds: "桥接模型 id 列表（逗号分隔，空 = 全部镜像）",
      save: "保存",
      reset: "恢复默认",
      saved: "已保存",
      saving: "保存中…",
      error: "保存失败",
      unavailable: "设置命名空间不可用（服务端未注册 tool-vision 命名空间？）",
      overridden: "已覆盖",
      loading: "加载中…",
      refreshModels: "刷新",
      refreshingModels: "刷新中…",
      modelCount: "模型数",
      modelFetchError: "获取模型列表失败",
      visionModels: "视觉 / 多模态",
      reasoningModels: "推理",
      chatModels: "对话 / 文本",
      embeddingModels: "嵌入 / 向量",
      otherModels: "其他",
      currentModel: "当前模型"
    };
    var en = {
      nav: "Vision Model",
      intro: "External vision model config: the agent sends images to this endpoint via the inspect_image tool. Changes apply immediately (settings.yaml hot-reload).",
      apiKeyHint: "Leave blank to keep the current key. The key is write-only and never echoed.",
      maxTokens: "Max output tokens",
      timeoutMs: "Request timeout (ms)",
      maxImageBytes: "Max local image size (bytes)",
      bridgeTextOnly: "Image bridge (pasted images on text-only models become inspect_image hints)",
      bridgeExportDir: "Bridge export dir (empty = system temp)",
      multimodalModels: "Multimodal whitelist (comma-separated; these models receive image blocks directly)",
      bridgeModel: "Bridge model entry (adds a \"tool-vision 桥接\" picker route that admits pasted images)",
      bridgeRoute: "Bridge route id (provider id shown in the picker)",
      bridgeProvider: "Text provider the bridge delegates to (default deepseek-official)",
      bridgeModelIds: "Bridge model ids (comma-separated; empty = mirror all)",
      save: "Save",
      reset: "Reset",
      saved: "Saved",
      saving: "Saving…",
      error: "Save failed",
      unavailable: "Settings namespace unavailable (tool-vision namespace not registered server-side?)",
      overridden: "overridden",
      loading: "Loading…",
      refreshModels: "Refresh",
      refreshingModels: "Refreshing…",
      modelCount: "Model count",
      modelFetchError: "Failed to fetch model list",
      visionModels: "Vision / Multimodal",
      reasoningModels: "Reasoning",
      chatModels: "Chat / Text",
      embeddingModels: "Embedding / Vector",
      otherModels: "Other",
      currentModel: "Current model"
    };

    // ── field spec ────────────────────────────────────────────────────────
    var FIELDS = [
      { key: "baseURL", label: "API Base URL", type: "text", placeholder: "https://api.openai.com/v1" },
      { key: "apiKey", label: "API Key", type: "password", secret: true },
      { key: "apiKeyEnv", label: "API Key 环境变量（apiKey 为空时读取）", type: "text" },
      { key: "model", label: "视觉模型", type: "text", placeholder: "gpt-4o-mini" },
      { key: "maxTokens", label: "最大输出 Tokens", type: "number" },
      { key: "timeoutMs", label: "请求超时（毫秒）", type: "number" },
      { key: "maxImageBytes", label: "图片大小上限（字节）", type: "number" },
      { key: "bridgeTextOnly", label: "图片桥接开关", type: "checkbox" },
      { key: "bridgeExportDir", label: "桥接导出目录", type: "text" },
      { key: "multimodalModels", label: "多模态白名单（逗号分隔）", type: "csv" },
      { key: "bridgeModel", label: "桥接模型条目开关", type: "checkbox" },
      { key: "bridgeRoute", label: "桥接路由名", type: "text" },
      { key: "bridgeProvider", label: "桥接委托 provider", type: "text" },
      { key: "bridgeModelIds", label: "桥接模型 id（逗号分隔）", type: "csv" }
    ];
    var ZH_HINTS = {
      apiKey: "apiKeyHint",
      maxTokens: "maxTokens",
      timeoutMs: "timeoutMs",
      maxImageBytes: "maxImageBytes",
      bridgeTextOnly: "bridgeTextOnly",
      bridgeExportDir: "bridgeExportDir",
      multimodalModels: "multimodalModels",
      bridgeModel: "bridgeModel",
      bridgeRoute: "bridgeRoute",
      bridgeProvider: "bridgeProvider",
      bridgeModelIds: "bridgeModelIds"
    };

    function labelOf(f) {
      return f.label;
    }

    // ── component ─────────────────────────────────────────────────────────
    function VisionSection(props) {
      var t = props.t;
      var scope = props.scope;
      var [snapshot, setSnapshot] = react.useState(function () { return scope.getSnapshot(); });
      var ready = snapshot.status === "ready" && snapshot.value !== void 0;
      var [draft, setDraft] = react.useState({});
      var [busy, setBusy] = react.useState(false);
      var [notice, setNotice] = react.useState(null);
      var [error, setError] = react.useState(null);
      var [models, setModels] = react.useState(null);
      var [modelsLoading, setModelsLoading] = react.useState(false);
      var [modelsError, setModelsError] = react.useState(null);

      react.useEffect(function () {
        scope.load();
        var alive = true;
        var sync = function () { if (alive) setSnapshot(scope.getSnapshot()); };
        var un = typeof scope.subscribe === "function" ? scope.subscribe(sync) : null;
        return function () { alive = false; if (un) un(); if (scope.dispose) scope.dispose(); };
      }, [scope]);
      // Seed the draft ONLY when the snapshot becomes ready — never on value
      // churn. settingsScope.getSnapshot() returns a fresh object per call,
      // so depending on snapshot.value would reset user input on every render
      // (typing appears dead).
      react.useEffect(function () {
        if (ready) setDraft(function (prev) { return Object.assign({}, prev, valueToDraft(snapshot.value)); });
        // eslint-disable-next-line react-hooks/exhaustive-deps
      }, [ready]);

      if (snapshot.status === "unavailable") {
        return h("p", { className: "__tv_unavailable" }, t("unavailable"));
      }
      if (!ready) return h("p", { className: "__tv_status" }, t("loading"));

      var value = snapshot.value;
      var user = snapshot.user || {};

      function fieldDraft(f) {
        if (f.type === "csv") return draft[f.key] !== void 0 ? draft[f.key] : draftToCsv(value[f.key]);
        if (f.type === "checkbox") return draft[f.key] !== void 0 ? draft[f.key] : Boolean(value[f.key]);
        return draft[f.key] !== void 0 ? draft[f.key] : String(value[f.key] ?? "");
      }
      function setField(f, v) {
        setDraft(function (prev) {
          var next = Object.assign({}, prev);
          next[f.key] = v;
          return next;
        });
        if (f.key === "baseURL" || f.key === "apiKey" || f.key === "apiKeyEnv") setModels(null);
        setNotice(null);
        setError(null);
      }

      function fetchModels() {
        setModelsLoading(true); setModelsError(null); setNotice(null);
        var payload = {
          baseURL: String(fieldDraft({ key: "baseURL" }) || "").trim(),
          apiKey: String(fieldDraft({ key: "apiKey" }) || "").trim(),
          apiKeyEnv: String(fieldDraft({ key: "apiKeyEnv" }) || "").trim()
        };
        fetch("/api/tool-vision/models", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }).then(function (res) {
          return res.json().catch(function () { return { _status: res.status }; });
        }).then(function (json) {
          if (!json || !json.ok) {
            var detail = json && (json.error || (json._status ? "HTTP " + json._status : ""));
            throw new Error(detail || t("modelFetchError"));
          }
          setModels(json.models || []);
        }).catch(function (e) {
          setModels(null);
          setModelsError(String(e && e.message || e));
        }).finally(function () {
          setModelsLoading(false);
        });
      }

      function onSave() {
        setBusy(true); setNotice(null); setError(null);
        var writes = FIELDS.map(function (f) {
          var d = fieldDraft(f);
          if (f.type === "csv") {
            var arr = String(d).split(",").map(function (s) { return s.trim(); }).filter(Boolean);
            var cur = value[f.key] || [];
            if (arr.length === cur.length && arr.every(function (x, i) { return x === cur[i]; })) return Promise.resolve();
            return scope.set(f.key, arr);
          }
          if (f.type === "checkbox") {
            if (Boolean(d) === Boolean(value[f.key])) return Promise.resolve();
            return Boolean(d) ? scope.set(f.key, true) : scope.unset(f.key);
          }
          if (f.type === "password") {
            if (!d) return Promise.resolve(); // blank keeps the current key
            if (d === String(value[f.key] ?? "")) return Promise.resolve();
            return scope.set(f.key, d);
          }
          if (String(d) === String(value[f.key] ?? "")) return Promise.resolve();
          if (String(d).trim() === "" && !(f.key in user)) return Promise.resolve();
          return String(d).trim() === "" ? scope.unset(f.key) : scope.set(f.key, f.type === "number" ? Number(d) : d);
        });
        Promise.all(writes).then(function () {
          setBusy(false); setNotice(t("saved"));
          if (scope.load) scope.load();
        }).catch(function (e) {
          setBusy(false); setError(t("error") + ": " + String(e && e.message || e));
        });
      }

      function reseedDraft() {
        if (typeof scope.load === "function") {
          var p = scope.load();
          if (p && typeof p.then === "function") {
            p.then(function () {
              var fresh = scope.getSnapshot();
              if (fresh.status === "ready" && fresh.value !== void 0) setDraft(Object.assign({}, valueToDraft(fresh.value)));
            }).catch(function () {});
            return;
          }
        }
        setTimeout(function () {
          var fresh = scope.getSnapshot();
          if (fresh.status === "ready" && fresh.value !== void 0) setDraft(Object.assign({}, valueToDraft(fresh.value)));
        }, 120);
      }

      function onReset() {
        setBusy(true); setNotice(null); setError(null);
        Promise.all(FIELDS.map(function (f) { return scope.unset(f.key); })).then(function () {
          setBusy(false); setNotice(t("saved"));
          reseedDraft();
        }).catch(function (e) {
          setBusy(false); setError(t("error") + ": " + String(e && e.message || e));
        });
      }

      return h("div", { className: "__tv_root" },
        h("p", { className: "__tv_hint", style: { margin: "0 0 4px" } }, t("intro")),
        FIELDS.map(function (f) {
          var overridden = f.key in user;
          if (f.key === "model") {
            var currentModel = fieldDraft(f);
            var groupedModels = groupModels(models || []);
            var hasModels = Array.isArray(models) && models.length > 0;
            var inList = false;
            if (hasModels) {
              groupedModels.forEach(function (g) {
                g.models.forEach(function (m) { if (m.id === currentModel) inList = true; });
              });
            }
            return h("div", { key: f.key, className: "__tv_field" },
              h("span", { className: "__tv_label" },
                labelOf(f),
                overridden ? h("span", { className: "__tv_override" }, t("overridden")) : null
              ),
              h("div", { className: "__tv_row __tv_modelRow" },
                hasModels
                  ? h("select", {
                      className: "__tv_input __tv_modelSelect",
                      value: currentModel,
                      onChange: function (e) { setField(f, e.target.value); }
                    },
                      !inList ? h("option", { key: "__custom__", value: currentModel || "" }, currentModel ? t("currentModel") + ": " + currentModel : "") : null,
                      groupedModels.map(function (g) {
                        return h("optgroup", {
                          key: g.key,
                          label: t(g.key === "vision" ? "visionModels" : g.key === "reasoning" ? "reasoningModels" : g.key === "chat" ? "chatModels" : g.key === "embedding" ? "embeddingModels" : "otherModels")
                        },
                          g.models.map(function (m) {
                            return h("option", { key: m.id, value: m.id }, m.id + (m.owned_by ? " (" + m.owned_by + ")" : ""));
                          })
                        );
                      })
                    )
                  : h("input", {
                      className: "__tv_input",
                      type: "text",
                      value: currentModel,
                      placeholder: f.placeholder || "",
                      onChange: function (e) { setField(f, e.target.value); }
                    }),
                h("button", {
                  type: "button",
                  className: "__tv_btn __tv_modelBtn",
                  onClick: fetchModels,
                  disabled: busy || modelsLoading
                }, modelsLoading ? t("refreshingModels") : t("refreshModels"))
              ),
              modelsError ? h("span", { className: "__tv_error" }, t("modelFetchError") + ": " + modelsError) : null,
              f.key in ZH_HINTS ? h("span", { className: "__tv_hint" }, t(ZH_HINTS[f.key])) : null
            );
          }
          if (f.type === "checkbox") {
            return h("label", { key: f.key, className: "__tv_field" },
              h("span", { className: "__tv_row" },
                h("input", { className: "__tv_check", type: "checkbox", checked: Boolean(fieldDraft(f)), onChange: function (e) { setField(f, e.target.checked); } }),
                h("span", { className: "__tv_label" }, labelOf(f)),
                overridden ? h("span", { className: "__tv_override" }, t("overridden")) : null
              ),
              f.key in ZH_HINTS ? h("span", { className: "__tv_hint" }, t(ZH_HINTS[f.key])) : null
            );
          }
          return h("label", { key: f.key, className: "__tv_field" },
            h("span", { className: "__tv_label" },
              labelOf(f),
              overridden ? h("span", { className: "__tv_override" }, t("overridden")) : null
            ),
            h("input", {
              className: "__tv_input",
              type: f.type === "password" ? "password" : f.type === "number" ? "number" : "text",
              value: fieldDraft(f),
              placeholder: f.type === "password" ? (overridden ? "••••••••" : t("apiKeyHint")) : (f.placeholder || ""),
              onChange: function (e) { setField(f, e.target.value); }
            }),
            f.key in ZH_HINTS ? h("span", { className: "__tv_hint" }, t(ZH_HINTS[f.key])) : null
          );
        }),
        h("div", { className: "__tv_actions" },
          h("button", { type: "button", className: "__tv_btn __tv_btnPrimary", onClick: onSave, disabled: busy || !snapshot.writable }, t("save")),
          h("button", { type: "button", className: "__tv_btn", onClick: onReset, disabled: busy || !snapshot.writable }, t("reset")),
          notice ? h("span", { className: "__tv_status" }, notice) : null,
          busy ? h("span", { className: "__tv_status" }, t("saving")) : null,
          error ? h("span", { className: "__tv_error" }, error) : null
        )
      );
    }

    function valueToDraft(value) {
      var out = {};
      for (var i = 0; i < FIELDS.length; i += 1) {
        var f = FIELDS[i];
        out[f.key] = f.type === "csv" ? draftToCsv(value[f.key]) : f.type === "checkbox" ? Boolean(value[f.key]) : String(value[f.key] ?? "");
      }
      return out;
    }
    function draftToCsv(arr) {
      return Array.isArray(arr) ? arr.join(", ") : String(arr ?? "");
    }

    function modelCategory(id) {
      var s = String(id || "").toLowerCase();
      if (/(^|[^a-z])(vl|vision|4v|vls|glm-4v|qwen2[.-]?5[.-]?vl|internvl|intern-vl|llava|minicpm-v|step-1v|yi-vision|gpt-4o|gpt-4\.1|gemini|omni|claude-3-5-sonnet|claude-3-7-sonnet)/.test(s)) return "vision";
      if (/(^|[^a-z])(r1|reasoning|think|qwq|o1|o3|o4|deepseek-r1|kimi-k2|glm-z1|qwq-32b)/.test(s)) return "reasoning";
      if (/(embed|bge|m3e|text-embedding|e5-)/.test(s)) return "embedding";
      if (/(chat|instruct|qwen|glm|deepseek|gpt|claude|llama|mistral|yi-|gemma|phi|ministral|command|kimi|doubao|hunyuan|ernie|baichuan|spark|abab|moonshot|minimax)/.test(s)) return "chat";
      return "other";
    }

    function groupModels(models) {
      var groups = [
        { key: "vision", models: [] },
        { key: "reasoning", models: [] },
        { key: "chat", models: [] },
        { key: "embedding", models: [] },
        { key: "other", models: [] }
      ];
      var index = {};
      groups.forEach(function (g) { index[g.key] = g; });
      (models || []).forEach(function (item) {
        var id = item && (item.id || item.name || String(item));
        if (!id) return;
        var cat = modelCategory(id);
        index[cat].models.push({
          id: String(id),
          owned_by: item && item.owned_by ? String(item.owned_by) : ""
        });
      });
      return groups.filter(function (g) { return g.models.length > 0; });
    }

    // ── plugin ────────────────────────────────────────────────────────────
    function apply(ctx) {
      var t = ctx.locale.bind(NS);
      ctx.effect(function () { return ctx.locale.register(NS, { zh: zh, en: en }); }, "dsh-tool-vision: dictionaries");
      var scope = ctx.settingsScope.bind({ namespace: "tool-vision" });
      ctx.slots.inject("settings.section", function () {
        return ctx.slots.register({
          name: "settings.section",
          id: "tool-vision",
          order: 25,
          label: function () { return t("nav"); },
          locale: NS
        }, function (props) {
          return h(VisionSection, Object.assign({}, props, { scope: scope }));
        });
      });
    }

    exports.apply = apply;
    exports.inject = inject;
    return module.exports;
  }
});
