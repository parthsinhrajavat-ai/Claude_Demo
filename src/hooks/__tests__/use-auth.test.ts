import { describe, test, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";

const { mockPush } = vi.hoisted(() => ({ mockPush: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
}));

const { mockSignInAction, mockSignUpAction } = vi.hoisted(() => ({
  mockSignInAction: vi.fn(),
  mockSignUpAction: vi.fn(),
}));

vi.mock("@/actions", () => ({
  signIn: mockSignInAction,
  signUp: mockSignUpAction,
}));

const { mockGetAnonWorkData, mockClearAnonWork } = vi.hoisted(() => ({
  mockGetAnonWorkData: vi.fn(),
  mockClearAnonWork: vi.fn(),
}));

vi.mock("@/lib/anon-work-tracker", () => ({
  getAnonWorkData: mockGetAnonWorkData,
  clearAnonWork: mockClearAnonWork,
}));

const { mockGetProjects } = vi.hoisted(() => ({ mockGetProjects: vi.fn() }));

vi.mock("@/actions/get-projects", () => ({
  getProjects: mockGetProjects,
}));

const { mockCreateProject } = vi.hoisted(() => ({ mockCreateProject: vi.fn() }));

vi.mock("@/actions/create-project", () => ({
  createProject: mockCreateProject,
}));

import { useAuth } from "@/hooks/use-auth";

const noAnonWork = () => mockGetAnonWorkData.mockReturnValue(null);
const anonWorkEmpty = () =>
  mockGetAnonWorkData.mockReturnValue({ messages: [], fileSystemData: {} });
const anonWorkWithMessages = (messages = [{ role: "user", content: "hello" }]) =>
  mockGetAnonWorkData.mockReturnValue({ messages, fileSystemData: { "/App.jsx": "..." } });

describe("useAuth — initial state", () => {
  beforeEach(() => vi.clearAllMocks());

  test("isLoading starts as false", () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.isLoading).toBe(false);
  });

  test("exposes signIn and signUp functions", () => {
    const { result } = renderHook(() => useAuth());
    expect(typeof result.current.signIn).toBe("function");
    expect(typeof result.current.signUp).toBe("function");
  });
});

describe("useAuth — signIn", () => {
  beforeEach(() => vi.clearAllMocks());

  test("returns the result from the signIn server action", async () => {
    mockSignInAction.mockResolvedValue({ success: false, error: "Invalid credentials" });
    noAnonWork();

    const { result } = renderHook(() => useAuth());
    let returnValue: any;
    await act(async () => {
      returnValue = await result.current.signIn("user@example.com", "wrongpass");
    });

    expect(returnValue).toEqual({ success: false, error: "Invalid credentials" });
  });

  test("calls signInAction with the provided email and password", async () => {
    mockSignInAction.mockResolvedValue({ success: false, error: "Invalid credentials" });
    noAnonWork();

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "secret123");
    });

    expect(mockSignInAction).toHaveBeenCalledWith("user@example.com", "secret123");
  });

  test("sets isLoading to true while the request is in-flight", async () => {
    let resolveSignIn!: (v: any) => void;
    mockSignInAction.mockReturnValue(new Promise((r) => (resolveSignIn = r)));
    noAnonWork();

    const { result } = renderHook(() => useAuth());

    act(() => {
      result.current.signIn("user@example.com", "pass1234");
    });

    await waitFor(() => expect(result.current.isLoading).toBe(true));

    await act(async () => resolveSignIn({ success: false, error: "err" }));

    expect(result.current.isLoading).toBe(false);
  });

  test("resets isLoading to false after a successful sign-in", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    mockGetProjects.mockResolvedValue([{ id: "proj-1" }]);
    noAnonWork();

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(result.current.isLoading).toBe(false);
  });

  test("resets isLoading to false even when signInAction throws", async () => {
    mockSignInAction.mockRejectedValue(new Error("Network error"));

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234").catch(() => {});
    });

    expect(result.current.isLoading).toBe(false);
  });

  test("does not navigate when sign-in fails", async () => {
    mockSignInAction.mockResolvedValue({ success: false, error: "Invalid credentials" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "badpass");
    });

    expect(mockPush).not.toHaveBeenCalled();
  });

  test("does not call signUpAction", async () => {
    mockSignInAction.mockResolvedValue({ success: false });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockSignUpAction).not.toHaveBeenCalled();
  });
});

describe("useAuth — signUp", () => {
  beforeEach(() => vi.clearAllMocks());

  test("returns the result from the signUp server action", async () => {
    mockSignUpAction.mockResolvedValue({ success: false, error: "Email already registered" });
    noAnonWork();

    const { result } = renderHook(() => useAuth());
    let returnValue: any;
    await act(async () => {
      returnValue = await result.current.signUp("user@example.com", "pass1234");
    });

    expect(returnValue).toEqual({ success: false, error: "Email already registered" });
  });

  test("calls signUpAction with the provided email and password", async () => {
    mockSignUpAction.mockResolvedValue({ success: false });
    noAnonWork();

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signUp("new@example.com", "newpass123");
    });

    expect(mockSignUpAction).toHaveBeenCalledWith("new@example.com", "newpass123");
  });

  test("sets isLoading to true while the request is in-flight", async () => {
    let resolveSignUp!: (v: any) => void;
    mockSignUpAction.mockReturnValue(new Promise((r) => (resolveSignUp = r)));
    noAnonWork();

    const { result } = renderHook(() => useAuth());

    act(() => {
      result.current.signUp("new@example.com", "newpass123");
    });

    await waitFor(() => expect(result.current.isLoading).toBe(true));

    await act(async () => resolveSignUp({ success: false }));

    expect(result.current.isLoading).toBe(false);
  });

  test("resets isLoading to false after a successful sign-up", async () => {
    mockSignUpAction.mockResolvedValue({ success: true });
    mockGetProjects.mockResolvedValue([]);
    mockCreateProject.mockResolvedValue({ id: "new-proj" });
    noAnonWork();

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signUp("new@example.com", "newpass123");
    });

    expect(result.current.isLoading).toBe(false);
  });

  test("resets isLoading to false even when signUpAction throws", async () => {
    mockSignUpAction.mockRejectedValue(new Error("Server error"));

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signUp("new@example.com", "newpass123").catch(() => {});
    });

    expect(result.current.isLoading).toBe(false);
  });

  test("does not navigate when sign-up fails", async () => {
    mockSignUpAction.mockResolvedValue({ success: false, error: "Email already registered" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signUp("existing@example.com", "pass1234");
    });

    expect(mockPush).not.toHaveBeenCalled();
  });

  test("does not call signInAction", async () => {
    mockSignUpAction.mockResolvedValue({ success: false });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signUp("new@example.com", "pass1234");
    });

    expect(mockSignInAction).not.toHaveBeenCalled();
  });
});

describe("useAuth — post sign-in navigation: anonymous work with messages", () => {
  beforeEach(() => vi.clearAllMocks());

  test("creates a project from anonymous work and navigates to it", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    anonWorkWithMessages();
    mockCreateProject.mockResolvedValue({ id: "anon-proj-42" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockCreateProject).toHaveBeenCalledWith(
      expect.objectContaining({
        messages: expect.arrayContaining([{ role: "user", content: "hello" }]),
        data: { "/App.jsx": "..." },
      })
    );
    expect(mockPush).toHaveBeenCalledWith("/anon-proj-42");
  });

  test("clears anonymous work after creating the project", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    anonWorkWithMessages();
    mockCreateProject.mockResolvedValue({ id: "anon-proj-42" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockClearAnonWork).toHaveBeenCalledTimes(1);
  });

  test("does not call getProjects when anonymous work is present", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    anonWorkWithMessages();
    mockCreateProject.mockResolvedValue({ id: "anon-proj-42" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockGetProjects).not.toHaveBeenCalled();
  });

  test("works the same via signUp", async () => {
    mockSignUpAction.mockResolvedValue({ success: true });
    anonWorkWithMessages();
    mockCreateProject.mockResolvedValue({ id: "anon-proj-99" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signUp("new@example.com", "pass1234");
    });

    expect(mockClearAnonWork).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith("/anon-proj-99");
  });
});

describe("useAuth — post sign-in navigation: no anonymous work, existing projects", () => {
  beforeEach(() => vi.clearAllMocks());

  test("navigates to the user's most recent project", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    noAnonWork();
    mockGetProjects.mockResolvedValue([{ id: "recent-proj" }, { id: "older-proj" }]);

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockPush).toHaveBeenCalledWith("/recent-proj");
  });

  test("does not create a new project when existing projects are found", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    noAnonWork();
    mockGetProjects.mockResolvedValue([{ id: "existing-proj" }]);

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockCreateProject).not.toHaveBeenCalled();
  });

  test("does not clear anonymous work when there is none", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    noAnonWork();
    mockGetProjects.mockResolvedValue([{ id: "existing-proj" }]);

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockClearAnonWork).not.toHaveBeenCalled();
  });

  test("falls through to getProjects when anon work has zero messages", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    anonWorkEmpty();
    mockGetProjects.mockResolvedValue([{ id: "existing-proj" }]);

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockGetProjects).toHaveBeenCalled();
    expect(mockPush).toHaveBeenCalledWith("/existing-proj");
  });
});

describe("useAuth — post sign-in navigation: no anonymous work, no existing projects", () => {
  beforeEach(() => vi.clearAllMocks());

  test("creates a new blank project when no projects exist", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    noAnonWork();
    mockGetProjects.mockResolvedValue([]);
    mockCreateProject.mockResolvedValue({ id: "brand-new-proj" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockCreateProject).toHaveBeenCalledWith(
      expect.objectContaining({ messages: [], data: {} })
    );
  });

  test("navigates to the newly created project", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    noAnonWork();
    mockGetProjects.mockResolvedValue([]);
    mockCreateProject.mockResolvedValue({ id: "brand-new-proj" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockPush).toHaveBeenCalledWith("/brand-new-proj");
  });

  test("new project name is non-empty", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    noAnonWork();
    mockGetProjects.mockResolvedValue([]);
    mockCreateProject.mockResolvedValue({ id: "brand-new-proj" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    const [{ name }] = mockCreateProject.mock.calls[0];
    expect(name.length).toBeGreaterThan(0);
  });

  test("does not clear anonymous work when creating a blank project", async () => {
    mockSignInAction.mockResolvedValue({ success: true });
    noAnonWork();
    mockGetProjects.mockResolvedValue([]);
    mockCreateProject.mockResolvedValue({ id: "brand-new-proj" });

    const { result } = renderHook(() => useAuth());
    await act(async () => {
      await result.current.signIn("user@example.com", "pass1234");
    });

    expect(mockClearAnonWork).not.toHaveBeenCalled();
  });
});
