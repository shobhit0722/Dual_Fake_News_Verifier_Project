import axios from "axios";
// import { useSetRecoilState } from "recoil";
// import { isCheckingState, resultState, errorState } from "@/store/newsAtom";

export function useCheckNews() {
  const ML_BACKEND_URL = process.env.NEXT_PUBLIC_ML_BACKEND_URL || process.env.ML_BACKEND_URL;
  // const setIsChecking = useSetRecoilState(isCheckingState);
  // const setResult = useSetRecoilState(resultState);
  // const setError = useSetRecoilState(errorState);

  const checkNews = async (newsInput: string, newsSource: string) => {
    if (!newsInput.trim()) {
      throw new Error("News input cannot be empty");
    }

    if (!ML_BACKEND_URL) {
      throw new Error("ML Backend URL not configured");
    }

    try {
      const response = await axios.post(
        `${ML_BACKEND_URL}/classify`,
        {
          text: newsInput,
          source: newsSource,
        },
        {
          timeout: 30000, // 30 second timeout
        }
      );

      if (!response.data) {
        throw new Error("No response from classification service");
      }

      return response.data;
    } catch (error) {
      console.error("Classification error:", error);
      if (axios.isAxiosError(error)) {
        if (error.response) {
          throw new Error(`Classification failed: ${error.response.status} ${error.response.statusText}`);
        } else if (error.request) {
          throw new Error("Classification service is unreachable");
        }
      }
      throw new Error("Classification service error");
    }
  };

  return { checkNews };
}
