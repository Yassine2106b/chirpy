import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { ApiPost } from "../types";

export function useToggleLike() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string): Promise<ApiPost> => {
      const response = await apiFetch(`/posts/${encodeURIComponent(postId)}/like`, {
        method: "POST",
      });
      return (await response.json()) as ApiPost;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
