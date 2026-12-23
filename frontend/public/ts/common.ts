import type { BasicResponse } from "../../../shared/dist/ResponseDTO";

export const Common = {
    BACK_URL_BASE: "http://localhost:3001",

    sendRequest: function<T>(method: string, endpoint: string, data: any, auth: boolean): Promise<T|BasicResponse> {
        const url = Common.BACK_URL_BASE + endpoint;

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };

        if (auth) {
            const token = localStorage.getItem("token");
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }

        const options: RequestInit = {
            method,
            headers,
        };

        if (method !== 'GET' && data !== null) {
            options.body = JSON.stringify(data);
        }

        try {
            return fetch(url, options).then(res => res.json()).catch(error => {
                return {code: 400, message: error} as BasicResponse;
            });
        } catch (error) {
            return new Promise((resolve) => {
                resolve({code: 400, message: error} as BasicResponse);
            });
        }
    },

    emptyOrRows: function(rows: any[]) {
        if (!rows) {
            return [];
        }
        return rows;
    },

    isErrorResponse: function(res: any): res is BasicResponse {
        return 'code' in res && 'message' in res;
    },

    
    sleep: function(ms: number) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}


