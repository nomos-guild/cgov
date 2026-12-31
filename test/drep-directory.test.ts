import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { useAllDReps } from "../src/hooks/useDRepData";
import type { DRepSummary } from "../src/types/drep";

function list(id: string): DRepSummary[] {
  return [{
    drepId: id, name: id, iconUrl: null, votingPower: "1000000",
    votingPowerAda: 1, totalVotesCast: 1, delegatorCount: 1,
  }];
}

function Directory({ seed }: { seed?: DRepSummary[] }) {
  const { dreps, isLoading } = useAllDReps({}, seed);
  return isLoading ? "loading" : dreps.map(d => d.drepId).join(",");
}

test("DRep server renders use only the current request's list", () => {
  const render = (seed?: DRepSummary[]) =>
    renderToStaticMarkup(createElement(Directory, { seed }));

  assert.equal(render(list("first")), "first");
  assert.equal(render(undefined), "loading");
  assert.equal(render(list("second")), "second");
  assert.equal(render([]), "loading");
});
