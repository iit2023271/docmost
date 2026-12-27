import { describe, expect, it } from "vitest";
import { getSchema } from "@tiptap/core";
import { StarterKit } from "@tiptap/starter-kit";
import { DOMParser } from "@tiptap/pm/model";
import { MathBlock, MathInline } from "@docmost/editor-ext";

const schema = getSchema([StarterKit, MathInline, MathBlock]);

const parse = (html: string) => {
  const element = document.createElement("div");
  element.innerHTML = html;
  return DOMParser.fromSchema(schema).parse(element).toJSON();
};

describe("math import", () => {
  it("keeps <, > and & in inline math instead of HTML entities", () => {
    const doc = parse(
      '<p><span data-type="mathInline" data-katex="true">x &lt; y &amp;&amp; y &gt; z</span></p>',
    );
    expect(doc.content[0].content[0].attrs.text).toBe("x < y && y > z");
  });

  it("keeps & column separators in block math instead of HTML entities", () => {
    const doc = parse(
      '<div data-type="mathBlock" data-katex="true">\\begin{aligned} a &amp;= b \\\\ c &amp;= d \\end{aligned}</div>',
    );
    expect(doc.content[0].attrs.text).toBe(
      "\\begin{aligned} a &= b \\\\ c &= d \\end{aligned}",
    );
  });
});
