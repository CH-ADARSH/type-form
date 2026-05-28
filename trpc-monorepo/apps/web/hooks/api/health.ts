import { trpc } from "~/trpc/client"

export function useHealth() {
    const {
        data,
        error,
        isFetched,
        isLoading,
        status
    } = trpc.health.getHealth.useQuery();

    return {
        data,
        error,
        isFetched,
        isLoading,
        status
    }

}
