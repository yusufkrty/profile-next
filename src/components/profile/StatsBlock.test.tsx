import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatsBlock } from "@/components/profile/StatsBlock";

describe("StatsBlock", () => {
  it("renders follower/following/post counts", () => {
    render(
      <StatsBlock stats={{ followerCount: 123, followingCount: 45, postCount: 6 }} />
    );

    expect(screen.getByText("Takipçi")).toBeInTheDocument();
    expect(screen.getByText("Takip edilen")).toBeInTheDocument();
    expect(screen.getByText("Paylaşım")).toBeInTheDocument();

    expect(screen.getByText("123")).toBeInTheDocument();
    expect(screen.getByText("45")).toBeInTheDocument();
    expect(screen.getByText("6")).toBeInTheDocument();
  });
});
