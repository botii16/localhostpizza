const API = 'https://localhost:7242/api';

export const cartApi = {
    getAll: async () => {
        const response = await fetch(`${API}/Cart`);
        return response.json();
    },

    addItem: async (cartItem) => {
        const response = await fetch(`${API}/CartItems`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(cartItem),
        });
        if (!response.ok) {
            throw new Error('Hiba a kosárba rakás során');
        }
        return response.json();
    }
};

export const customersApi = {
    getAll: async () => {
        const response = await fetch(`${API}/Customers`);
        return response.json();
    },

    getById: async (id) => {
        const response = await fetch(`${API}/Customers/${id}`);
        return response.json();
    },

    create: async (customer) => {
        const response = await fetch(`${API}/Customers`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(customer),
        });
        return response.json();
    },

    update: async (id, customer) => {
        const response = await fetch(`${API}/Customers/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(customer),
        });
        return response.ok;
    },

    delete: async (id) => {
        const response = await fetch(`${API}/Customers/${id}`, {
            method: 'DELETE',
        });
        return response.ok;
    }
};

export const productsApi = {
    getAll: async () => {
        const response = await fetch(`${API}/Products`);
        return response.json();
    },

    getById: async (id) => {
        const response = await fetch(`${API}/Products/${id}`);
        return response.json();
    },

    create: async (product) => {
        const response = await fetch(`${API}/Products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        });
        return response.json();
    },

    update: async (id, product) => {
        const response = await fetch(`${API}/Products/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        });
        return response.ok;
    },

    delete: async (id) => {
        const response = await fetch(`${API}/Products/${id}`, {
            method: 'DELETE',
        });
        return response.ok;
    }
};
