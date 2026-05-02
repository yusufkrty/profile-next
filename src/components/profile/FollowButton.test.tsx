import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FollowButton } from "@/components/profile/FollowButton";
import { ToastProvider } from "@/components/ui/ToastProvider";

describe("FollowButton", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("optimistically toggles and confirms on success", async () => {
    const user = userEvent.setup();

    const fetchMock = vi.fn(async () => {
      return new Response(JSON.stringify({ isFollowing: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    });
    vi.stubGlobal("fetch", fetchMock);

    render(
      <ToastProvider>
        <FollowButton userId="u1" initialIsFollowing={false} />
      </ToastProvider>,
    );

    const button = screen.getByRole("button", { name: "Takip et" });
    await user.click(button);

    // Optimistic label: should be the opposite action
    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Takibi bırak" })).toBeInTheDocument();
    });

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith("/api/users/u1/follow", { method: "POST" });
    });
  });

  it("reverts and shows error on failure", async () => {
    const user = userEvent.setup();

    const fetchMock = vi.fn(async () => {
      return new Response(JSON.stringify({ message: "boom" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    });
    vi.stubGlobal("fetch", fetchMock);

    render(
      <ToastProvider>
        <FollowButton userId="u1" initialIsFollowing={false} />
      </ToastProvider>,
    );

    await user.click(screen.getByRole("button", { name: "Takip et" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("boom");
    });

    await waitFor(() => {
      expect(screen.getByRole("button", { name: "Takip et" })).toBeInTheDocument();
    });
  });
});
