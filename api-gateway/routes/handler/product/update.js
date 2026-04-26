const apiAdapter = require('../../apiAdapter');
const { URL_PRODUCT_SERVICE } = process.env;

const api = apiAdapter(URL_PRODUCT_SERVICE);

module.exports = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedProduct = await api.put(`/products/${id}`, req.body);

        return res.json(updatedProduct.data);

    } catch (error) {

        if (error.code === 'ECONNREFUSED') {
            return res.status(500).json({
                status: 'error',
                message: 'product service not available'
            });
        }

        const { status, data } = error.response;
        return res.status(status).json(data);
    }
};