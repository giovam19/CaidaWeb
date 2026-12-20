export const Common = {
    BACK_URL_BASE: "http://localhost:3001",
    sendRequest: function (method, endpoint, data, auth) {
        const url = Common.BACK_URL_BASE + endpoint;
        const headers = {
            'Content-Type': 'application/json',
        };
        if (auth) {
            const token = localStorage.getItem("token");
            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }
        }
        const options = {
            method,
            headers,
        };
        if (method !== 'GET' && data !== null) {
            options.body = JSON.stringify(data);
        }
        try {
            return fetch(url, options).then(res => res.json());
        }
        catch (error) {
            return new Promise((resolve) => {
                resolve({ code: 400, message: error });
            });
        }
    },
    emptyOrRows: function (rows) {
        if (!rows) {
            return [];
        }
        return rows;
    },
    isErrorResponse: function (res) {
        return 'code' in res && 'message' in res;
    },
    sleep: function (ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
};
//# sourceMappingURL=common.js.map