import { beforeAll, describe, expect, it } from "vitest";
import { registrationSchema } from "../lib/registration";
import {
  openRegistrationPassword, registrationPasswordVerifier,
  sealRegistrationPassword, verifyRegistrationPassword,
} from "../lib/registration-credentials.server";

const valid = { studentId: "6a001", password: "secret1", fullName: "علي حسين كاظم", grade: "6", section: "أ", schoolId: "2a44297e-7a6d-4146-aa49-2ef7e43b9e1b" };

beforeAll(() => { process.env["REGISTRATION_ENCRYPTION_KEY"] = "test-key"; });

describe("student access requests", () => {
  it("accepts a letters+digits student id like 6A001", () => {
    expect(registrationSchema.parse(valid).studentId).toBe("6A001");
  });
  it("rejects ids with other characters and short passwords", () => {
    expect(registrationSchema.safeParse({ ...valid, studentId: "6A-001" }).success).toBe(false);
    expect(registrationSchema.safeParse({ ...valid, password: "12345" }).success).toBe(false);
  });
  it("never stores the password as plain text, yet approval can recover it", async () => {
    const sealed = await sealRegistrationPassword("secret1");
    expect(sealed).not.toContain("secret1");
    expect(await openRegistrationPassword(sealed)).toBe("secret1");
  });
  it("shows request status only to someone who knows the request password", async () => {
    const sealed = await sealRegistrationPassword("secret1");
    expect(await verifyRegistrationPassword(sealed, "secret1")).toBe(true);
    expect(await verifyRegistrationPassword(sealed, "wrong")).toBe(false);
    const verifier = await registrationPasswordVerifier("secret1");
    expect(verifier).not.toContain("secret1");
    expect(await verifyRegistrationPassword(verifier, "secret1")).toBe(true);
    expect(await verifyRegistrationPassword(verifier, "wrong")).toBe(false);
    expect(await verifyRegistrationPassword("[cleared]", "secret1")).toBe(false);
  });
});
