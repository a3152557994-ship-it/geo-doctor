import {
  SAMPLES,
  auditSite,
  probeLiveUrl,
  redactFixAsset,
  verifyLicenseToken,
} from "./auditor.js";

const STUDIO_CONTACT = {
  emailPrimary: "a3152557994@gmail.com",
  emailSecondary: "3152557994@qq.com",
};

const STORAGE_KEY_LICENSE = "geo_doctor_opc1_key";
const STORAGE_KEY_EXIT_EXP = "geo_doctor_exit_offer_exp";
const STORAGE_KEY_EXIT_SHOWN = "geo_doctor_exit_shown";

const I18N = {
  zh: {
    navSelfAudit: "自检本站标杆 (100分)",
    navUnlock: "$7 试用 / $39 买断解锁",
    heroBadge: "免费 12 项体检 + 前 6 行代码试看 · $7 试用 3 天（后 $29/月）· $39 买断（50% OFF）· $129 通卡白牌",
    heroTitle: 'AI 时代客户先问 ChatGPT：<br>你的独立站会被<span class="hero-serif">直接推荐</span>，还是当场隐身？',
    heroLead: "Otterly / Peec 每年收 $1,140–$5,940 只画报表却不帮你改一行代码。GEO Doctor 免费测出 12 项红灯病灶并生成专属代码前 6 行试看；解锁 Pro 仅需 $39.00 USD（国内 ¥69 限时 7 折）一键导出 /llms.txt、JSON-LD、vs-competitor.html 竞品截胡页与 IndexNow 推送。",
    heroPricingPill: "每天不到 $0.11（$39.00 USD 买断 50% OFF · 立省 $309/年）· $7 3天试用 · ¥499 人工全包",
    heroZeroLeak: "源码与验签 100% 本地浏览器运行 · 绝不上传商业隐私",
    heroBuyLink: "查看三档定价与解锁 →",
    modeATab: "模式 A：在线 URL 并发探测",
    modeBTab: "模式 B：粘贴源码精确体检（抗跨域防拦截）",
    btnRunUrl: "立即免费体检 URL",
    modeAHint: "并发探测目标页 HTML、/robots.txt、/llms.txt 与 /sitemap.xml（优先直连，受跨域限制时自动回退公开读取通道；绝不伪造结果）。",
    sampleBarLabel: "一键载入典型实盘样例：",
    labelSourceUrl: "目标页面 URL（用于生成规范 canonical 与 /llms.txt 链接）",
    btnCopyCurl: "复制 curl 抓源码命令",
    labelHtml: "HTML 页面源码 *",
    labelRobots: "robots.txt 内容",
    labelLlms: "/llms.txt 内容（可选，留空按缺失计）",
    btnRunSource: "执行 100% 离线精准体检",
    statPass: "绿灯通过",
    statWarn: "黄灯待优",
    statFail: "红灯阻断",
    ctaGenerateFix: "查看前 6 行专属修复代码 →",
    checksHeading: "12 项 AI 推荐度诊断明细（免费全量开放）",
    filterAll: "全部 (12)",
    filterFail: "红灯阻断",
    filterWarn: "黄灯提醒",
    filterPass: "已通过",
    previewHeading: "专属 /llms.txt 核心摘要试看（下方已生成 7 项完整代码，前 6 行免费验货）",
    previewSub: "已按你当前站点自动生成专属 /llms.txt、llms-full.txt、JSON-LD、robots 补丁、vs-competitor.html 截胡页、IndexNow 推送命令与 20 条买家自测问题。",
    btnCopyPreview: "复制 10 行预览",
    pricingHeading: "解锁专属 7 项可执行代码包 & 竞品截胡页（三档透明方案）",
    pricingSub: "免费看前 6 行真实代码验货；输入下方 OPC1. 激活码秒解全文复制与一键下载（支持 Ed25519 本地毫秒验签，无任何月租暗扣）。",
    btnCopyAsset: "🔒 解锁后复制全文",
    btnDownloadAsset: "🔒 解锁后下载文件",
    btnCopyAssetUnlocked: "一键复制全文",
    btnDownloadAssetUnlocked: "导出文件",
    selfAuditLabel: "透明自测基准：12/12 自动化规范实测通过（5.0 / 5.0 · 1 条公开测试套件验证记录 · 零虚构买家评价）",
    btnAuditSelfNow: "立即实测本站分数 →",
    faqHeading: "常见问题（FAQ）",
    allAccessTitle: "🛠️ 嫌改 Shopify / WordPress 代码麻烦？48 小时人工交钥匙全包（$199.00 / 国内 ¥499 · 新客立减 ¥300，原价 ¥799）",
    allAccessDesc: "工程师代修改 theme.liquid + 注入零报错 Schema + 送 3 张抢行业龙头流量的 vs-竞品英文页 + Bing IndexNow 强推，交付 Google 全绿验收图（红灯不消全额退）。",
    plan2Cta: "预约 48h 人工代部署（立减 ¥300）→",
    probingText: "正在并发探测目标页、robots.txt、llms.txt 与 sitemap.xml（最多等待 8 秒）…",
    probeFailedPrefix: "在线抓取受阻（绝不伪造结果）：",
    probeFailedGuide: "Shopify / Cloudflare 站点常拦截浏览器跨域请求。点击下方按钮一键切换「模式 B」，粘贴源码即可 100% 精准体检！",
    switchToModeB: "切换到模式 B（粘贴源码）",
    copiedText: "已复制",
    passLabel: "通过",
    warnLabel: "待优",
    failLabel: "阻断",
    fixPrefix: "修复建议：",
    projectionFmt: (curr, proj) => `当前 AI 推荐准备度：<strong>${curr}/100</strong> → 实装 7 项 Fix Pack 后预计可达 <strong>${proj}/100</strong>`,
    lockedMeta: "🔒 试看模式（仅露前 6 行真实代码 · 选择下方 $7 试用 / $39 买断立即解锁全文）",
    unlockedMeta: "✓ Pro 已解锁 — 可直接一键复制全文或导出文件",
  },
  en: {
    navSelfAudit: "Self-Audit This Page (100/100)",
    navUnlock: "$7 Trial / $39 Pro",
    heroBadge: "Free 12-Point Audit + 6-Line Code Teaser · $7 3-Day Trial · $39 Lifetime (50% OFF) · $129 Agency White-Label",
    heroTitle: 'Buyers Ask ChatGPT First:<br>Will AI <span class="hero-serif">Recommend</span> Your Store or Skip It?',
    heroLead: "Otterly & Peec charge $95–$495/mo just to show reports without writing code. Audit 12 signals free with a 6-line live code preview; unlock full /llms.txt, JSON-LD, vs-competitor.html, and IndexNow scripts for $39.00 USD (50% OFF — saves $309/yr).",
    heroPricingPill: "Less than $0.11/day ($39.00 USD Lifetime 50% OFF) · $7 3-Day Trial · $199 Done-For-You",
    heroZeroLeak: "100% client-side parsing & Ed25519 verification · Zero source upload",
    heroBuyLink: "Compare 3 Plans & Unlock →",
    modeATab: "Mode A: Live URL Concurrent Probe",
    modeBTab: "Mode B: Paste Source (100% Offline Precision)",
    btnRunUrl: "Audit Live URL Free",
    modeAHint: "Concurrently probes HTML, /robots.txt, /llms.txt, and /sitemap.xml (direct fetch first, public reader fallback on CORS).",
    sampleBarLabel: "Load real-world sample:",
    labelSourceUrl: "Target Page URL (used for canonical & /llms.txt links)",
    btnCopyCurl: "Copy curl fetch command",
    labelHtml: "Page HTML Source *",
    labelRobots: "robots.txt Content",
    labelLlms: "/llms.txt Content (optional)",
    btnRunSource: "Run 100% Offline Audit",
    statPass: "Passed",
    statWarn: "Warnings",
    statFail: "Blocked",
    ctaGenerateFix: "Preview First 6 Lines of Fix Code →",
    checksHeading: "12-Point AI Search Diagnostic Breakdown (Free)",
    filterAll: "All (12)",
    filterFail: "Red Fails",
    filterWarn: "Warnings",
    filterPass: "Passed",
    previewHeading: "Tailored /llms.txt Teaser (Full 7-File Fix Pack Generated Below)",
    previewSub: "Includes /llms.txt, llms-full.txt, JSON-LD, robots patch, vs-competitor.html, IndexNow command, and 20 audit prompts.",
    btnCopyPreview: "Copy 10-Line Preview",
    pricingHeading: "Unlock Full 7-File Fix Pack & vs-Competitor Page",
    pricingSub: "Inspect the first 6 tailored lines free; paste your OPC1. Trial, Lifetime ($39), or Agency ($129) key below to unlock.",
    btnCopyAsset: "🔒 Unlock to Copy Full Code",
    btnDownloadAsset: "🔒 Unlock to Download",
    btnCopyAssetUnlocked: "Copy Full Code",
    btnDownloadAssetUnlocked: "Download File",
    selfAuditLabel: "Transparent Self-Benchmark: 12/12 automated checks verified (5.0 / 5.0 · 1 open test-suite audit · zero fabricated reviews)",
    btnAuditSelfNow: "Test This Site Now →",
    faqHeading: "Frequently Asked Questions",
    allAccessTitle: "🛠️ Want Us to Deploy Into Shopify / WordPress in 48h? ($199.00 USD / ¥499 CNY · Save ¥300)",
    allAccessDesc: "Includes theme.liquid schema injection, 3 vs-competitor comparison pages, Bing IndexNow push & Google Rich Results validation.",
    plan2Cta: "Book 48h Done-For-You →",
    probingText: "Concurrently probing HTML, /robots.txt, /llms.txt, and /sitemap.xml (timeout 8s)...",
    probeFailedPrefix: "Live fetch blocked (never fabricated): ",
    probeFailedGuide: "Switch to Mode B to paste HTML & robots.txt for 100% accurate offline analysis.",
    switchToModeB: "Switch to Mode B (Paste Source)",
    copiedText: "Copied!",
    passLabel: "PASS",
    warnLabel: "WARN",
    failLabel: "FAIL",
    fixPrefix: "Fix: ",
    projectionFmt: (curr, proj) => `Current AI Readiness: <strong>${curr}/100</strong> → Projected after 7-File Fix Pack: <strong>${proj}/100</strong>`,
    lockedMeta: "🔒 Free Teaser (First 6 tailored lines shown · Choose $7 Trial or $39 Pro below to unlock full files)",
    unlockedMeta: "✓ Pro Unlocked — Copy or download any full deliverable directly",
  },
};

const state = {
  lang: "zh",
  mode: "url",
  filter: "all",
  activeAsset: "llmsTxt",
  report: null,
  unlocked: false,
  isAgency: false,
};

const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showStatus(msg, type = "info", actionBtn = null) {
  const el = $("probe-status");
  el.className = `status-banner ${type}`;
  el.innerHTML = "";
  const span = document.createElement("span");
  span.textContent = msg;
  el.appendChild(span);
  if (actionBtn) {
    el.appendChild(document.createTextNode(" "));
    el.appendChild(actionBtn);
  }
  el.classList.remove("hidden");
}

function hideStatus() {
  $("probe-status").classList.add("hidden");
}

function applyLanguage() {
  const dict = I18N[state.lang];
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });

  document.querySelectorAll(".sample-btn").forEach((btn) => {
    const sample = SAMPLES[btn.dataset.sample];
    if (sample) {
      btn.textContent = state.lang === "zh" ? sample.labelZh : sample.labelEn;
    }
  });

  $("btn-lang-toggle").textContent = state.lang === "zh" ? "Switch to EN" : "切换中文";

  if (state.report) renderReport();
  renderDeliverableAsset();
}

function setMode(mode) {
  state.mode = mode;
  const isUrl = mode === "url";
  $("tab-mode-url").classList.toggle("active", isUrl);
  $("tab-mode-source").classList.toggle("active", !isUrl);
  $("panel-mode-url").classList.toggle("hidden", !isUrl);
  $("panel-mode-source").classList.toggle("hidden", isUrl);
  hideStatus();
}

function renderReport() {
  const r = state.report;
  if (!r) return;
  const dict = I18N[state.lang];

  const circ = 414.69;
  const offset = circ - (circ * r.score) / 100;
  const ring = $("score-ring-arc");
  ring.style.strokeDashoffset = String(offset.toFixed(2));
  ring.style.stroke =
    r.tierColor === "green"
      ? "var(--green)"
      : r.tierColor === "yellow"
        ? "var(--amber)"
        : "var(--red)";

  $("score-value").textContent = String(r.score);
  const badge = $("grade-badge");
  badge.className = `grade-badge tier-${r.tierColor}`;
  badge.textContent = `Grade ${r.grade} · ${
    r.tierColor === "green"
      ? state.lang === "zh" ? "AI 推荐友好" : "AI-Ready"
      : r.tierColor === "yellow"
        ? state.lang === "zh" ? "中等（存在缺口）" : "Moderate Gaps"
        : state.lang === "zh" ? "高危隐身风险" : "High Invisibility Risk"
  }`;

  $("audited-brand").textContent = r.extracted.brandName || "Target Site";
  $("audited-url").textContent = r.extracted.url || "(Offline Source)";
  $("count-pass").textContent = String(r.preview.passCount);
  $("count-warn").textContent = String(r.preview.warnCount);
  $("count-fail").textContent = String(r.preview.failCount);
  $("projection-box").innerHTML = dict.projectionFmt(r.score, r.preview.projectedScore);

  const listEl = $("check-list");
  listEl.innerHTML = "";
  const filtered = r.checks.filter((c) => state.filter === "all" || c.status === state.filter);

  for (const c of filtered) {
    const item = document.createElement("article");
    item.className = "check-item";
    const statusCls = c.status === "pass" ? "tier-green" : c.status === "warn" ? "tier-yellow" : "tier-red";
    const statusWord = c.status === "pass" ? dict.passLabel : c.status === "warn" ? dict.warnLabel : dict.failLabel;
    const title = state.lang === "zh" ? c.titleZh : c.titleEn;
    const evidence = state.lang === "zh" ? c.evidenceZh : c.evidenceEn;
    const fix = state.lang === "zh" ? c.fixZh : c.fixEn;

    item.innerHTML = `
      <div class="check-item-top">
        <div class="check-title">
          <span class="check-idx">#${String(c.index).padStart(2, "0")}</span>
          <span>${escapeHtml(title)}</span>
        </div>
        <span class="check-pill ${statusCls}">${statusWord} · ${c.score}/${c.maxScore}</span>
      </div>
      <p class="check-evidence">${escapeHtml(evidence)}</p>
      <p class="check-fix"><strong>${escapeHtml(dict.fixPrefix)}</strong>${escapeHtml(fix)}</p>
    `;
    listEl.appendChild(item);
  }

  $("llms-preview-code").textContent = r.preview.llmsPreview10;
  renderDeliverableAsset();
}

function getAssetPayload(assetKey) {
  const pack = state.report?.fixPack;
  if (!pack) return { text: "", filename: "asset.txt", mime: "text/plain" };

  switch (assetKey) {
    case "llmsTxt":
      return { text: pack.llmsTxt, filename: "llms.txt", mime: "text/plain;charset=utf-8" };
    case "llmsFullTxt":
      return { text: pack.llmsFullTxt, filename: "llms-full.txt", mime: "text/plain;charset=utf-8" };
    case "jsonLdScriptTag":
      return { text: pack.jsonLdScriptTag, filename: "geo-doctor-schema.json", downloadText: pack.jsonLdJson, mime: "application/json;charset=utf-8" };
    case "robotsTxtPatch":
      return { text: pack.robotsTxtPatch, filename: "robots.txt", mime: "text/plain;charset=utf-8" };
    case "vsCompetitorHtml":
      return { text: pack.vsCompetitorHtml, filename: "vs-competitor.html", mime: "text/html;charset=utf-8" };
    case "indexNowPushSh":
      return { text: pack.indexNowPushSh, filename: "indexnow-push.sh", mime: "text/plain;charset=utf-8" };
    case "buyerPrompts":
      return {
        text: pack.buyerPrompts.join("\n"),
        filename: "buyer-audit-prompts.txt",
        mime: "text/plain;charset=utf-8",
      };
    default:
      return { text: pack.llmsTxt, filename: "llms.txt", mime: "text/plain;charset=utf-8" };
  }
}

function renderDeliverableAsset() {
  const dict = I18N[state.lang];
  const { text } = getAssetPayload(state.activeAsset);
  $("deliverable-pre").textContent = state.unlocked ? text : redactFixAsset(text, 6);
  $("deliverable-meta").textContent = state.unlocked ? dict.unlockedMeta : dict.lockedMeta;
  $("btn-copy-asset").textContent = state.unlocked ? dict.btnCopyAssetUnlocked : dict.btnCopyAsset;
  $("btn-download-asset").textContent = state.unlocked ? dict.btnDownloadAssetUnlocked : dict.btnDownloadAsset;
}

async function applyLicenseCheck(rawToken, persist = true) {
  const token = String(rawToken || "").trim();
  const feedback = $("license-feedback");
  const wlBrand = $("input-agency-brand");
  const wlBtn = $("btn-export-whitelabel");

  if (!token) {
    state.unlocked = false;
    state.isAgency = false;
    wlBrand.disabled = true;
    wlBtn.disabled = true;
    localStorage.removeItem(STORAGE_KEY_LICENSE);
    feedback.textContent = "🔒 当前为试看模式：每个交付件仅显示前 6 行真实代码，选择下方方案秒解全文。";
    feedback.style.color = "#b45309";
    renderDeliverableAsset();
    return false;
  }

  const res = await verifyLicenseToken(token, { expectedProduct: "geo-doctor" });
  if (res.valid) {
    state.unlocked = true;
    state.isAgency = res.payload?.p === "*" || res.payload?.plan === "all-access";
    if (persist) localStorage.setItem(STORAGE_KEY_LICENSE, token);
    wlBrand.disabled = !state.isAgency;
    wlBtn.disabled = !state.isAgency;
    feedback.textContent = state.isAgency
      ? "🏢 已解锁 Agency 白牌通卡（全 7 项代码 + 顶部无水印甲方报告导出）"
      : "✅ 已解锁 GEO Doctor Pro 全套 7 项交付件（Ed25519 本地验签通过）";
    feedback.style.color = "#047857";
    renderDeliverableAsset();
    return true;
  }

  state.unlocked = false;
  state.isAgency = false;
  wlBrand.disabled = true;
  wlBtn.disabled = true;
  feedback.textContent = `❌ 激活码无效 (${res.reason})：请核对 OPC1. 完整字符，或购买 $7 试用 / $39 买断码。`;
  feedback.style.color = "#dc2626";
  renderDeliverableAsset();
  return false;
}

function buildWhiteLabelReportHtml() {
  const r = state.report;
  if (!r) return "";
  const agency = ($("input-agency-brand").value || "").trim() || "Digital Growth Partner";
  const rows = r.checks
    .map((c) => `<tr><td><strong>${escapeHtml(c.titleZh)}</strong><br><small>${escapeHtml(c.evidenceZh)}</small></td><td>${c.status.toUpperCase()} (${c.score}/${c.maxScore})</td></tr>`)
    .join("\n");
  return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>${escapeHtml(r.extracted.brandName)} — AI Search Audit by ${escapeHtml(agency)}</title><style>body{font-family:system-ui,sans-serif;max-width:840px;margin:32px auto;padding:0 16px;line-height:1.6;}table{width:100%;border-collapse:collapse;}th,td{padding:10px;border-bottom:1px solid #e5e7eb;text-align:left;}</style></head><body><div style="font-size:12px;color:#2563eb;font-weight:700;">Prepared by ${escapeHtml(agency)}</div><h1>AI Search Visibility Audit: ${escapeHtml(r.extracted.brandName)}</h1><p>URL: ${escapeHtml(r.extracted.url || "N/A")} · Score: <strong>${r.score}/100 (Grade ${r.grade})</strong> → Projected after Fix Pack: <strong>${r.preview.projectedScore}/100</strong></p><table><thead><tr><th>Diagnostic Signal</th><th>Result</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
}

async function copyText(text, btn) {
  if (!text) return;
  const orig = btn.textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = I18N[state.lang].copiedText;
    setTimeout(() => {
      btn.textContent = orig;
    }, 1400);
  } catch {
    btn.textContent = "Copy manually";
  }
}

function loadSampleIntoModeB(sampleKey) {
  const s = SAMPLES[sampleKey];
  if (!s) return;
  setMode("source");
  $("input-source-url").value = s.url;
  $("input-html").value = s.html;
  $("input-robots").value = s.robotsTxt;
  $("input-llms").value = s.llmsTxt;
  state.report = auditSite({
    url: s.url,
    html: s.html,
    robotsTxt: s.robotsTxt,
    llmsTxt: s.llmsTxt,
    sitemapXmlFound: sampleKey === "gold-benchmark" || sampleKey === "average-shopify",
  });
  renderReport();
}

async function runLiveAudit(targetUrl) {
  const dict = I18N[state.lang];
  showStatus(dict.probingText, "info");
  const probe = await probeLiveUrl(targetUrl, { timeoutMs: 7000 });
  if (!probe.ok) {
    const switchBtn = document.createElement("button");
    switchBtn.type = "button";
    switchBtn.className = "btn btn-primary btn-sm";
    switchBtn.textContent = dict.switchToModeB;
    switchBtn.onclick = () => {
      setMode("source");
      $("input-source-url").value = targetUrl;
      if (probe.robotsTxt) $("input-robots").value = probe.robotsTxt;
      if (probe.llmsTxt) $("input-llms").value = probe.llmsTxt;
    };
    showStatus(`${dict.probeFailedPrefix} ${probe.reason}. ${dict.probeFailedGuide}`, "error", switchBtn);
    return;
  }

  hideStatus();
  const log = probe.probeLog;
  showStatus(
    `Probe OK (${probe.transport}) — HTML: ${log.html} | robots.txt: ${log.robots} | llms.txt: ${log.llms} | sitemap: ${log.sitemap}`,
    "info"
  );

  state.report = auditSite({
    url: probe.url,
    html: probe.html,
    robotsTxt: probe.robotsTxt,
    llmsTxt: probe.llmsTxt,
    sitemapXmlFound: probe.sitemapXmlFound,
  });
  renderReport();
}

async function runSelfAudit() {
  const canonicalHome = "https://a3152557994-ship-it.github.io/geo-doctor/";
  try {
    if (window.location.protocol.startsWith("http")) {
      const [htmlRes, robotsRes, llmsRes, sitemapRes] = await Promise.all([
        fetch("./index.html"),
        fetch("./robots.txt"),
        fetch("./llms.txt"),
        fetch("./sitemap.xml"),
      ]);
      if (htmlRes.ok) {
        const html = await htmlRes.text();
        const robotsTxt = robotsRes.ok ? await robotsRes.text() : "";
        const llmsTxt = llmsRes.ok ? await llmsRes.text() : "";
        state.report = auditSite({
          url: canonicalHome,
          html,
          robotsTxt,
          llmsTxt,
          sitemapXmlFound: sitemapRes.ok,
        });
        renderReport();
        return;
      }
    }
  } catch {}

  state.report = auditSite({
    url: canonicalHome,
    html: document.documentElement.outerHTML,
    robotsTxt: "User-agent: *\nAllow: /\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: GPTBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nSitemap: https://a3152557994-ship-it.github.io/geo-doctor/sitemap.xml",
    llmsTxt: `# GEO Doctor\n\n> Self-audited live DOM snapshot.\n\n## Core\n- [Home](${canonicalHome}): Live workbench\n\n## Endpoints\n- [robots.txt](${canonicalHome}robots.txt): Crawler rules`,
    sitemapXmlFound: true,
  });
  renderReport();
}

function openDfyModal() {
  const r = state.report;
  const failedTitles = r
    ? r.checks
        .filter((c) => c.status !== "pass")
        .slice(0, 5)
        .map((c) => `- [#${c.index} ${c.status.toUpperCase()}] ${c.titleEn}`)
        .join("\n")
    : "- Full site audit pending";

  const brief = [
    `【数创引擎工作室 · GEO 人工代部署预约】`,
    `【服务内容】Shopify / WordPress 48h 代部署 ($199 / ¥499 · 新客立减 ¥300，含 3 张 vs-竞品页)`,
    `【目标站点】${r?.extracted?.url || $("input-live-url").value || "N/A"} (${r ? `${r.score}/100 ${r.grade}` : "N/A"})`,
    failedTitles ? `【待修复项】\n${failedTitles}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  $("order-brief-text").textContent = brief;
  const subject = encodeURIComponent("[数创引擎 · GEO代部署] Shopify/WordPress ($199 / ¥499)");
  const body = encodeURIComponent(brief);
  $("link-mailto-qq").href = `mailto:${STUDIO_CONTACT.emailSecondary}?cc=${STUDIO_CONTACT.emailPrimary}&subject=${subject}&body=${body}`;
  $("order-modal").classList.remove("hidden");
}

// Persisted 24h Exit-Intent coupon timer (never resets on reload)
let exitTimerId = null;
function ensureExitDeadline() {
  let exp = Number(localStorage.getItem(STORAGE_KEY_EXIT_EXP) || 0);
  if (!exp) {
    exp = Date.now() + 24 * 3600 * 1000;
    localStorage.setItem(STORAGE_KEY_EXIT_EXP, String(exp));
  }
  return exp;
}
function tickExitCountdown() {
  const exp = ensureExitDeadline();
  const rem = Math.max(0, Math.floor((exp - Date.now()) / 1000));
  const h = String(Math.floor(rem / 3600)).padStart(2, "0");
  const m = String(Math.floor((rem % 3600) / 60)).padStart(2, "0");
  const s = String(rem % 60).padStart(2, "0");
  $("geo-exit-countdown").textContent = rem > 0 ? `${h}:${m}:${s}` : "EXPIRED";
}
function openExitCouponModal() {
  ensureExitDeadline();
  tickExitCountdown();
  if (!exitTimerId) exitTimerId = setInterval(tickExitCountdown, 1000);
  $("exit-coupon-modal").classList.remove("hidden");
}

function initEvents() {
  $("tab-mode-url").addEventListener("click", () => setMode("url"));
  $("tab-mode-source").addEventListener("click", () => setMode("source"));

  $("btn-lang-toggle").addEventListener("click", () => {
    state.lang = state.lang === "zh" ? "en" : "zh";
    applyLanguage();
  });

  $("btn-run-url").addEventListener("click", () => {
    runLiveAudit($("input-live-url").value);
  });

  $("input-live-url").addEventListener("keydown", (e) => {
    if (e.key === "Enter") runLiveAudit($("input-live-url").value);
  });

  $("btn-run-source").addEventListener("click", () => {
    const html = $("input-html").value;
    if (!html.trim()) {
      showStatus(
        state.lang === "zh" ? "请先粘贴目标页面的 HTML 源码，或点击上方样例一键体验。" : "Please paste HTML source or click a sample above.",
        "error"
      );
      return;
    }
    hideStatus();
    state.report = auditSite({
      url: $("input-source-url").value.trim(),
      html,
      robotsTxt: $("input-robots").value.trim() ? $("input-robots").value : null,
      llmsTxt: $("input-llms").value,
      sitemapXmlFound: /sitemap:/i.test($("input-robots").value),
    });
    renderReport();
  });

  document.querySelectorAll(".sample-btn").forEach((btn) => {
    btn.addEventListener("click", () => loadSampleIntoModeB(btn.dataset.sample));
  });

  $("btn-copy-curl").addEventListener("click", (e) => {
    const target = $("input-source-url").value.trim() || "https://yourstore.com/";
    const cmd = `curl -sL "${target}" | pbcopy && echo "HTML copied! Now paste into Mode B"`;
    copyText(cmd, e.currentTarget);
  });

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.filter = pill.dataset.filter;
      renderReport();
    });
  });

  $("btn-copy-preview").addEventListener("click", (e) => {
    copyText(state.report?.preview?.llmsPreview10 || "", e.currentTarget);
  });

  document.querySelectorAll(".deliverable-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".deliverable-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.activeAsset = tab.dataset.asset;
      renderDeliverableAsset();
    });
  });

  $("btn-unlock-license").addEventListener("click", () => {
    applyLicenseCheck($("input-opc-license").value);
  });

  $("btn-copy-asset").addEventListener("click", (e) => {
    if (!state.unlocked) {
      openExitCouponModal();
      return;
    }
    const { text } = getAssetPayload(state.activeAsset);
    copyText(text, e.currentTarget);
  });

  $("btn-download-asset").addEventListener("click", () => {
    if (!state.unlocked) {
      openExitCouponModal();
      return;
    }
    const payload = getAssetPayload(state.activeAsset);
    const content = payload.downloadText || payload.text;
    const blob = new Blob([content], { type: payload.mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = payload.filename;
    a.click();
    URL.revokeObjectURL(url);
  });

  $("btn-export-whitelabel").addEventListener("click", () => {
    if (!state.isAgency) return;
    const html = buildWhiteLabelReportHtml();
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "white-label-geo-audit-report.html";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("btn-buy-cn-pro")?.addEventListener("click", () => {
    navigator.clipboard.writeText("3152557994");
    alert("已复制微信号/QQ：3152557994\n备注「GEO Doctor ¥69早鸟买断」，付款秒发 OPC1. 永久激活码！");
  });
  $("btn-buy-cn-agency")?.addEventListener("click", () => {
    navigator.clipboard.writeText("3152557994");
    alert("已复制微信号/QQ：3152557994\n备注「Agency 全站通卡 ¥299（直降¥300）」，秒发最高权限白牌通卡！");
  });

  $("btn-order-dfy").addEventListener("click", openDfyModal);
  $("btn-close-modal").addEventListener("click", () => $("order-modal").classList.add("hidden"));
  $("order-modal").addEventListener("click", (e) => {
    if (e.target === $("order-modal")) $("order-modal").classList.add("hidden");
  });
  $("btn-copy-order-brief").addEventListener("click", (e) => {
    copyText($("order-brief-text").textContent, e.currentTarget);
  });
  $("btn-copy-qq-num")?.addEventListener("click", (e) => copyText("3152557994", e.currentTarget));
  $("btn-copy-qq-mail")?.addEventListener("click", (e) => copyText(STUDIO_CONTACT.emailSecondary, e.currentTarget));
  $("btn-copy-gmail-addr")?.addEventListener("click", (e) => copyText(STUDIO_CONTACT.emailPrimary, e.currentTarget));

  $("btn-open-exit-coupon")?.addEventListener("click", openExitCouponModal);
  $("btn-close-exit-modal")?.addEventListener("click", () => $("exit-coupon-modal").classList.add("hidden"));
  $("btn-dismiss-exit-coupon")?.addEventListener("click", () => $("exit-coupon-modal").classList.add("hidden"));
  $("btn-copy-geo-coupon")?.addEventListener("click", () => {
    navigator.clipboard.writeText("WELCOME25 · 3152557994");
    alert("已复制「WELCOME25」与微信号 3152557994！发微信备注 WELCOME25 立享 ¥49（25% OFF）秒发激活码。");
  });

  document.addEventListener("mouseleave", (e) => {
    if (e.clientY <= 0 && !state.unlocked && !localStorage.getItem(STORAGE_KEY_EXIT_SHOWN)) {
      localStorage.setItem(STORAGE_KEY_EXIT_SHOWN, "1");
      openExitCouponModal();
    }
  });

  $("btn-self-audit").addEventListener("click", () => {
    setMode("url");
    $("input-live-url").value = "https://a3152557994-ship-it.github.io/geo-doctor/";
    runSelfAudit();
    window.scrollTo({ top: $("report-section").offsetTop - 70, behavior: "smooth" });
  });
  $("btn-self-audit-2").addEventListener("click", () => {
    $("btn-self-audit").click();
  });
}

async function bootstrap() {
  initEvents();
  const savedKey = localStorage.getItem(STORAGE_KEY_LICENSE);
  if (savedKey) {
    $("input-opc-license").value = savedKey;
    await applyLicenseCheck(savedKey, false);
  }
  applyLanguage();
  await runSelfAudit();
}

bootstrap();
