import axios from "axios";
import type { AxiosRequestConfig } from "axios";

const responseBody = (res: any) => res.data;

const request = {
    get: async (url: string, config?: AxiosRequestConfig) => {
        return axios.get(url, config).then(responseBody);
    }
}

export default request