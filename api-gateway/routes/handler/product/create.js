const apiAdapter = require('../../apiAdapter');

const { URL_PRODUCT_SERVICE } = process.env;

const api = apiAdapter(URL_PRODUCT_SERVICE);

module.exports = async (req, res) => {
    try {
        const response = await api.post('/products', req.body);

        return res.status(response.status).json(response.data);
    } catch (error) {

        if (!error.response) {
            return res.status(500).json({
                status: 'error',
                message: 'service unavailable'
            });
        }

        const { status, data } = error.response;

        return res.status(status).json(data);
    }
};