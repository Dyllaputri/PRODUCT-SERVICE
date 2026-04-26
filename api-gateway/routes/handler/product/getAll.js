const apiAdapter = require('../../apiAdapter');
const {
    URL_PRODUCT_SERVICE
} = process.env;

const api = apiAdapter(URL_PRODUCT_SERVICE);

console.log('URL:', URL_PRODUCT_SERVICE);

module.exports = async (req, res) => {
    try {
        const products = await api.get('/products');
        return res.json(products.data);
    } catch (error) {

        if (error.code === 'ECONNREFUSED' ) {
            return res.status(500).json({
                status: 'error',
                message: 'product not available'
            });
        }

        const { status, data } = error.response;
        return res.status(status).json(data);
    }
};