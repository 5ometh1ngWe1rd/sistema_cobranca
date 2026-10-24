import { beforeEach, describe, expect, it, vi, afterEach } from "vitest";

const mockFindUnique = vi.fn();
const mockUpdateMany = vi.fn();
const mockGetServerAuthSession = vi.fn();

vi.mock("@/lib/prisma/prisma", () => ({
  default: {
    user: { findUnique: mockFindUnique },
    userRole: { updateMany: mockUpdateMany },
  },
}));

vi.mock("@/lib/auth/options", () => ({
  getServerAuthSession: mockGetServerAuthSession,
}));

import { blockOrganizationUser } from "@/lib/actions/user";

describe("blockOrganizationUser", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    mockFindUnique.mockReset();
    mockUpdateMany.mockReset();
    mockGetServerAuthSession.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("blocks a registered organization user", async () => {
    mockGetServerAuthSession.mockResolvedValue({ currentOrgId: "org-1" });
    mockFindUnique.mockResolvedValue({ id: "user-1" });
    mockUpdateMany.mockResolvedValue({ count: 1 });

    const formData = new FormData();
    formData.append("userId", "user-1");
    formData.append("blocked", "true");

    const resultPromise = blockOrganizationUser(null, formData);
    await vi.runAllTimersAsync();
    const result = await resultPromise;

    expect(result).toEqual({ success: true });
    expect(mockFindUnique).toHaveBeenCalledWith({
      where: { id: "user-1", userRoles: { some: { organizationId: "org-1" } } },
    });
    expect(mockUpdateMany).toHaveBeenCalledWith({
      where: { userId: "user-1", organizationId: "org-1" },
      data: { blocked: true },
    });
  });

  it("returns an error when userId is missing", async () => {
    const formData = new FormData();

    const resultPromise = blockOrganizationUser(null, formData);
    await vi.runAllTimersAsync();
    const result = await resultPromise;

    expect(result).toEqual({ error: "pleaseProvideValidString" });
  });

  it("returns an error when the user is not registered in the organization", async () => {
    mockGetServerAuthSession.mockResolvedValue({ currentOrgId: "org-1" });
    mockFindUnique.mockResolvedValue(null);

    const formData = new FormData();
    formData.append("userId", "user-2");
    formData.append("blocked", "true");

    const resultPromise = blockOrganizationUser(null, formData);
    await vi.runAllTimersAsync();
    const result = await resultPromise;

    expect(result).toEqual({ error: "cannotAssignUserNotRegistered" });
  });
});
