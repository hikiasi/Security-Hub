import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { z } from "zod";

type CreateCallbackInput = z.infer<typeof api.callbacks.create.input>;

export function useCreateCallback() {
  return useMutation({
    mutationFn: async (data: CreateCallbackInput) => {
      const validated = api.callbacks.create.input.parse(data);
      const res = await fetch(api.callbacks.create.path, {
        method: api.callbacks.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.callbacks.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to request callback");
      }
      
      return api.callbacks.create.responses[201].parse(await res.json());
    },
  });
}
