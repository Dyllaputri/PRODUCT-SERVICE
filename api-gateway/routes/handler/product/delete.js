const apiAdapter = require('../../apiAdapter');
const {
    URL_PRODUCT_SERVICE
} = process.env;

const api = apiAdapter(URL_PRODUCT_SERVICE);

console.log('URL:', URL_PRODUCT_SERVICE);

module.exports = async (req, res) => {
    try {
        const id = req.params.id;
        const product = await api.delete(`/products/${id}`);
        return res.json(product.data);
    } catch (error) {

        if (error.code === 'ECONNREFUSED' || !error.response) {
            return res.status(500).json({
                status: 'error',
                message: 'product deleted'
            });
        }

        const { status, data } = error.response;
        return res.status(status).json(data);
    }
};