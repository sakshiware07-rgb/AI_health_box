import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useGetDiagnosisHistory() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["diagnosisHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCallerDiagnosisHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetHealthArticles() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["healthArticles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHealthArticles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitSymptoms() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (symptoms: string[]) => {
      if (!actor) throw new Error("Actor not available");
      return actor.submitSymptoms(symptoms);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["diagnosisHistory"] });
    },
  });
}
