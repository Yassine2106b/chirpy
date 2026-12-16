import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "../api/client";
import type { ApiPost } from "../types";

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (content: string): Promise<ApiPost> => {
      const response = await apiFetch("/posts", {
        method: "POST",
        body: JSON.stringify({ content }),
      });
      return (await response.json()) as ApiPost;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}
