import { apiFetch } from "../apiClient";

export type BoardRoleMember = {
  id: string;
  choristId: string | null;
  firstName: string;
  lastName: string;
  customName: string | null;
};

export type BoardRole = {
  id: string;
  name: string;
  members: BoardRoleMember[];
};

export async function listBoardRoles(): Promise<BoardRole[]> {
  const res = await apiFetch("/board-roles");
  return res.ok ? res.json() : [];
}

export async function saveBoardRoles(
  roles: { name: string; members: { choristId?: string; customName?: string }[] }[],
): Promise<BoardRole[]> {
  const res = await apiFetch("/board-roles", {
    method: "PUT",
    body: JSON.stringify({ roles }),
  });
  return res.ok ? res.json() : [];
}
