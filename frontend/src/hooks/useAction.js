import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { fetchMarketplace } from "../features/marketplaceSlice.js";
import { showToast } from "../features/uiSlice.js";

// Runs an API call, refreshes the shared data and shows a toast. Returns { ok, data }.
export default function useAction() {
  const dispatch = useDispatch();
  return useCallback(
    async (fn, successMessage) => {
      try {
        const data = await fn();
        await dispatch(fetchMarketplace());
        if (successMessage) dispatch(showToast(successMessage));
        return { ok: true, data };
      } catch (err) {
        dispatch(showToast(err.message));
        return { ok: false };
      }
    },
    [dispatch]
  );
}
