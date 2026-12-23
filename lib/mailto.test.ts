import { expect, test } from "vitest";
import { buildMailto } from "./mailto";

test("encodes subject and body", () => {
  const url = buildMailto({ name: "A", email: "a@b.co", subject: "Hi & bye", message: "x" });
  expect(url).toContain("subject=Hi%20%26%20bye");
  expect(url).toContain("From%3A%20A");
});
