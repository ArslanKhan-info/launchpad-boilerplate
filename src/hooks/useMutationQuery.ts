import { secureStorage } from "@/utils/secureStorage";
// import store from "@redux/store";
// import types from "@redux/types";
import {
    useMutation,
    UseMutationOptions,
    UseMutationResult,
    useQuery,
} from "@tanstack/react-query";
import axios, { AxiosResponse } from "axios";
// import AlertService from "src/providers/ToastProvider";


const INVALID_TOKEN_STRING = "Invalid token";

const liveUrl = "https://dummyjson.com/";

export const axiosInstance = axios.create({
    baseURL: liveUrl,
});

axiosInstance.interceptors.request.use((config) => {
    const modifiedConfig = { ...config };

    const userData:any = secureStorage.getItem('USER_DATA');
    if (userData) {
        modifiedConfig.headers.Authorization = `Bearer ${userData.token}`;
    }
    return modifiedConfig;
});

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response.status === 401 || error?.response?.data?.message == INVALID_TOKEN_STRING) {
            // AlertService.showError("Session Expired, Please login");
            setTimeout(() => {
                secureStorage.clearAll();
                // store.dispatch({
                //     type: types.CLEAR_REDUX_STATE,
                // });
            }, 600);
        } else if (error.response.status === 502) {
            // AlertService.showError(`Server Error`);
        } else {
            // AlertService.showError(error?.response?.data?.message);
        }
    },
);

export const useCustomQuery = <T>(url: string, query = "") =>
    // eslint-disable-next-line
    useQuery<T>({
        queryKey: [url + query],
        queryFn: async () => {
            const response = await axiosInstance.get<T>(url + query);
            return response.data;
        },
        retry: 3,
    });

interface MutationData { }

export const useCustomPost = <TData, TError, TVariables = MutationData, TContext = unknown>(
    url: string,
    options?: UseMutationOptions<AxiosResponse<TData>, TError, TVariables, TContext>,
): UseMutationResult<AxiosResponse<TData>, TError, TVariables, TContext> => {
    const result = useMutation<AxiosResponse<TData>, TError, TVariables, TContext>({
        ...options,
        mutationFn: (variables: TVariables) => axiosInstance.post<TData>(url, variables),
    });
    return result;
};
