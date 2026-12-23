import { test } from "node:test";
import assert from "node:assert/strict";
import { OrderChangeSchema, ProductSchema } from "../src/domain/models";

test("變動紀錄的 from/to 缺 key（undefined 經 JSON 存取）仍可解析", () => {
  const change = JSON.parse(
    JSON.stringify({ imported_at: "t", import_run_id: "r", fields: { a: { from: undefined, to: 1 } } })
  );
  assert.deepEqual(OrderChangeSchema.parse(change).fields, { a: { to: 1 } });
});

test("match_signature 預設值各品項獨立，不共用陣列", () => {
  const raw = { display_name: "a", category: "single", price: 1, cost: null, contains: [] };
  const a = ProductSchema.parse(raw);
  const b = ProductSchema.parse(raw);
  assert.notStrictEqual(a.match_signature.include, b.match_signature.include);
  assert.notStrictEqual(a.match_signature.exclude, b.match_signature.exclude);
});
