// Browser smoke tests. Use only the fictional fixtures below.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const names = {
  A: "awesome-legaltech",
  C: "cn-legal-citation",
  R: "contract-review-checklist",
  G: "gutachten-cn",
  L: "legal-writing-samples",
  H: "heshilao-mediation-assistant",
  S: "similar-case-review",
};
const origin = "https://liujunchao-nju.github.io";
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.DEMO_BROWSER || undefined,
    proxy: process.env.DEMO_PROXY
      ? { server: process.env.DEMO_PROXY }
      : undefined,
  });
  let failures = 0;
  async function test(k, width) {
    if (!Object.hasOwn(names, k)) throw Error("Unknown project code " + k);
    const n = names[k],
      prefix = "/" + n + "/";
    const p = await browser.newPage({
      viewport: { width, height: 910 },
      acceptDownloads: true,
    });
    p.setDefaultTimeout(8500);
    const errors = [];
    p.on("request", (req) => {
      if (req.method() !== "GET" || !req.url().startsWith(origin + prefix))
        errors.push("Unexpected request: " + req.resourceType());
    });
    p.on("pageerror", (e) => errors.push(e.message));
    const l = (s) => p.locator(s),
      id = (s) => l("#" + s),
      text = async (s) => await id(s).innerText(),
      click = (s) => id(s).click(),
      fill = (s, v) => id(s).fill(v);
    const save = async (s, f) => {
      const [d] = await Promise.all([p.waitForEvent("download"), click(s)]);
      const chunks = [];
      for await (const piece of await d.createReadStream()) chunks.push(piece);
      assert.ok(d.suggestedFilename().endsWith(f.slice(f.lastIndexOf("."))));
      return Buffer.concat(chunks).toString("utf8");
    };
    const fit = async () => {
      const sizes = await p.evaluate(() => [
        document.documentElement.scrollWidth,
        innerWidth,
      ]);
      assert.ok(sizes[0] <= sizes[1] + 1, "overflow " + sizes);
    };
    try {
      const res = await p.goto(origin + prefix + "?check=" + Date.now(), {
        timeout: 42000,
        waitUntil: "domcontentloaded",
      });
      assert.ok(res.ok(), res.status() + " " + n);
      await p.locator("body").waitFor();
      if (errors.length) throw Error(errors.join(" "));
      await fit();
      if (k === "C") {
        await id("docType").selectOption("journal");
        for (const year of ["20X6", "2025-2026", ""]) {
          await fill("f_year", year);
          assert.ok(await id("queue").isDisabled());
          assert.match(await text("validation"), /年份/);
        }
        await fill("f_year", "2026");
        await fill("f_issue", "");
        assert.ok(await id("queue").isDisabled());
        await fill("f_issue", "2");
        await fill("f_title", "");
        assert.ok(await id("queue").isDisabled());
        await id("docType").selectOption("book");
        await fill("f_title", "001");
        assert.ok(
          await l("#styleDiff mark").count(),
          "style diff " + (await text("styleDiff")),
        );
        await click("queue");
        await id("docType").selectOption("journal");
        await click("queue");
        const batch = JSON.parse(await save("downloadBatch", "batch.json"));
        assert.equal(batch.length, 2);
        assert.equal(batch[0].data.title, "001");
        await click("undo");
        assert.match(await text("batchCount"), /1 条/);
        await l(".tab").nth(1).click();
        await fill("scanInput", "《<i>虚构名称</i>》第十条");
        assert.equal(await l("#scanResult i").count(), 0);
      } else if (k === "R") {
        await id("auditType").selectOption("common");
        await fill(
          "contractText",
          "第一行虚构标记\n甲方拥有最 终解释权，概不负责。",
        );
        assert.ok(await l("#evidence mark").count(), await text("evidence"));
        await l("#evidence button").first().click();
        const quote = await id("contractText").evaluate((e) =>
          e.value.slice(e.selectionStart, e.selectionEnd),
        );
        assert.ok(quote.includes("解释权") || quote.includes("负责"), quote);
        await l("#evidence select").first().selectOption({ label: "拟修改" });
        const report = await save("saveReview", "list.txt");
        assert.ok(
          report.includes("拟修改") &&
            report.includes("第 2 行") &&
            !report.includes("虚构标记") &&
            !report.includes("甲方拥有"),
          report.slice(0, 120),
        );
        await click("freeze");
        await fill("contractText", "协商解决。");
        assert.match(await text("changes"), /不再命中\s+(?!无)\S+/);
        assert.equal(await l("#evidence select").count(), 0);
        await fill(
          "contractText",
          "甲方享有最终解释权。双方确认任何一方均不享有最终解释权。",
        );
        assert.equal(await l("#evidence select").count(), 2);
        assert.match(await text("evidence"), /含否定或限制/);
        await click("freeze");
        await fill("contractText", "甲方享有最终解释权。");
        assert.match(await text("changes"), /减少 1 处，增加 0 处/);
        assert.match(await text("changes"), /不享有最终解释权/);
        await fill("contractText", "乙方享有最终解释权。");
        assert.match(await text("changes"), /减少 2 处，增加 1 处/);
      } else if (k === "G") {
        await l("#sysBody input").first().check();
        await id("modeSelect").selectOption("practice");
        assert.match(await text("progress"), /已练 1/);
        assert.ok(await l("#sysBody input").first().isChecked());
        await click("todo");
        assert.ok(!(await l("#sysBody input").first().isVisible()));
        await click("resetPractice");
        await l(".tab").nth(1).click();
        await l("#chkTable button").first().click();
        assert.ok(
          await id("reportInput").evaluate(
            (e) => e.selectionEnd > e.selectionStart,
          ),
        );
        await fill("reportInput", "仅限虚构草稿");
        const cards = await save("cards", "cards.tsv");
        assert.ok(
          !cards.includes("虚构草稿") &&
            cards
              .trim()
              .split("\n")
              .every((x) => x.split("\t").length === 2),
        );
        for (const msg of [
          "无法认定正当防卫成立，仍需审查。",
          "不构成犯罪吗？",
          "若正当防卫成立，则不构成犯罪。",
        ]) {
          await fill("reportInput", "# 客观构成要件\n" + msg);
          assert.doesNotMatch(await text("chkTable"), /已阻断/);
        }
        await fill("reportInput", "# 客观构成要件\n正当防卫成立。");
        assert.match(await text("chkTable"), /已阻断/);
        await click("ignoreStop");
        assert.doesNotMatch(await text("chkTable"), /已阻断/);
        await fill("reportInput", "# 客观构成要件\n# 主观构成要件");
        assert.match(await text("diagnosis"), /仅有标题/);
      } else if (k === "L") {
        await l(".tab").nth(1).click();
        assert.ok(await id("toCheck").isDisabled());
        await l("#missing button").first().click();
        assert.ok(await l("#draftFields :focus").count());
        await fill("d_signer", "虚构乙");
        await id("draftType").selectOption("defense");
        assert.equal(await id("d_signer").inputValue(), "");
        await id("draftType").selectOption("complaint");
        assert.equal(await id("d_signer").inputValue(), "虚构乙");
        await fill("d_recipient", "虚构甲");
        for (const f of await l("#draftFields input").all())
          await f.fill("虚构示例，交付设备");
        const preview = await text("draftPreview");
        for (const name of ["虚构乙", "虚构甲"])
          assert.equal(preview.split(name).length, 2);
        const draft = JSON.parse(await save("saveVars", "vars.json"));
        assert.equal(draft.signer, "虚构乙");
        assert.equal(draft.type, "complaint");
        await click("toCheck");
        assert.ok((await id("chkText").inputValue()).includes("虚构乙"));
        await fill("chkText", "《<i>虚构名称</i>》第六条");
        assert.equal(await l("#chkResult i").count(), 0);
        await fill(
          "chkText",
          "原告 被告 诉讼请求 事实与理由 证据 此致 具状人 【待补充：诉讼请求】",
        );
        assert.doesNotMatch(await text("chkResult"), /100/);
        await l("#preflight button").first().click();
        assert.equal(
          await id("chkText").evaluate((e) =>
            e.value.slice(e.selectionStart, e.selectionEnd),
          ),
          "【待补充：诉讼请求】",
        );
        await fill(
          "chkText",
          "原告甲 被告乙 诉讼请求返还设备 事实与理由 证据 此致 具状人甲",
        );
        assert.match(await text("preflight"), /核对落款/);
      } else if (k === "S") {
        await p.goto(origin + prefix + "?demo=compare&check=" + Date.now(), {
          timeout: 42000,
        });
        assert.equal(
          await l('#topics button[aria-pressed="true"]').innerText(),
          "换个说法",
        );
        assert.match(await text("metrics"), /召回 1\/2/);
        await l("#topics button").nth(1).click();
        await l("#limit button").first().click();
        assert.match(await text("metrics"), /1\/2/);
        const run = JSON.parse(await save("download", "run.json"));
        assert.deepEqual(run.ranked, ["A01"]);
        assert.equal(run.question, "Q2");
        await l("#limit button").nth(2).click();
        assert.match(await text("metrics"), /召回 1\/2/);
        await l("#limit button").nth(3).click();
        assert.match(await text("metrics"), /召回 2\/2/);
        assert.match(await text("pair"), /原始提问/);
        await click("expandReasons");
        assert.equal(await l("#results details[open]").count(), 4);
        await click("omit");
        const omitted = JSON.parse(await save("download", "run.json"));
        assert.deepEqual(omitted.direct, ["A02"]);
        assert.equal(omitted.decisions.filter((d) => d.included).length, 1);
        assert.equal(omitted.ranked.length, 4);
        assert.match(await text("metrics"), /召回 2\/2/);
        await click("unknown");
        assert.ok(!(await id("download").isVisible()));
        await click("reset");
        await id("run").selectOption("not_run");
        assert.ok(!(await id("download").isVisible()));
      } else if (k === "A") {
        assert.ok(parseInt((await text("count")).match(/\d+/)[0]) > 500);
        await click("more");
        assert.equal(await l("article").count(), 60);
        await click("cn");
        await fill("q", "类案 复核");
        assert.ok(await l('a[href*="similar-case-review"]').count());
        await l("article input").first().check();
        await fill("q", "missingzzz");
        assert.equal(await l("article").count(), 0);
        await click("reset");
        await click("local");
        assert.ok((await l("article").count()) >= 5);
        await click("reset");
        await click("saved");
        assert.equal(await l("article").count(), 1);
        const list = JSON.parse(await save("download", "list.json"));
        assert.equal(list.length, 1);
        await click("clear");
        await click("reset");
        for (const q of [
          "法律文书核验",
          "法律科技合同审查",
          "法律检索",
          "合同审核",
          "contract review",
        ]) {
          await fill("q", q);
          assert.ok((await l("article").count()) > 0, q);
        }
        await fill("q", "法律检索");
        assert.match(
          await l("article h2").first().innerText(),
          /法律法规数据库|人民法院案例库|裁判文书网/,
        );
        const expandedCount = Number((await text("count")).match(/\d+/)[0]);
        await click("aliases");
        assert.ok(
          Number((await text("count")).match(/\d+/)[0]) < expandedCount,
        );
        await click("aliases");
        await fill("q", "法律科技 合同智能审查 类案检索助手");
        if (await l("#broaden").count()) await click("broaden");
        else await click("any");
        assert.ok((await l("article").count()) > 0);
        assert.ok(await l('a[href*="contract-review-checklist"]').count());
        await click("reset");
      } else if (k === "H") {
        await p
          .getByRole("button", { name: "开始梳理", exact: true })
          .first()
          .click();
        await l("textarea")
          .first()
          .fill("虚构的设备使用费如何计算，能不能重新核对一次");
        await p.getByRole("button", { name: "查看场景回放" }).click();
        await p
          .getByText(/没有唯一对应的演示/)
          .first()
          .waitFor({ state: "visible" });
        const input = l("textarea").first();
        await input.fill("房东不退押金，房屋漏水，另有工资尚未结清。");
        await p.getByRole("button", { name: "查看场景回放" }).click();
        assert.equal(await l(".dj-examples-chips button").count(), 3);
        assert.match(await l(".dj-demo-boundary").innerText(), /各|分开核对/);
        await input.fill("虚构场景，我没有遭受家暴，想拿回租房押金。");
        await p.getByRole("button", { name: "查看场景回放" }).click();
        assert.match(await l(".dj-form-error").innerText(), /人工核实/);
        assert.equal(await l(".dj-examples-chips button").count(), 1);
        await l("textarea")
          .first()
          .fill("虚构场景，楼上漏水后应该如何核查原因并协商维修事宜");
        await p.getByRole("button", { name: "查看场景回放" }).click();
        await p
          .getByText(/跳过|暂不补充|不知道|演示回放。以下/)
          .first()
          .waitFor({ state: "visible", timeout: 9500 });
      }
      await fit();
      assert.deepEqual(errors, []);
      console.log("OK", n, width);
    } catch (e) {
      failures++;
      console.log(
        "FAIL",
        n,
        width,
        e.message.slice(0, 310),
        errors.slice(0, 2),
      );
    } finally {
      await p.close();
    }
  }
  try {
    for (const width of [1280, 390]) {
      let keys = [...(process.argv[2] || "ACRGLSH")];
      while (keys.length)
        await Promise.all(keys.splice(0, 3).map((k) => test(k, width)));
    }
  } finally {
    await browser.close();
  }
  if (failures) process.exitCode = 1;
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
