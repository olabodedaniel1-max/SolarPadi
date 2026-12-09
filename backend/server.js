
const express = require("express");

const app = express();

const products = require("../products-data.js");

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("SolarPadi backend is running!");
});


app.get("/products", (req, res) => {
    res.json(products);
});


app.get("/products/:id", (req, res) => {
    const product = products.find(item => item.id === req.params.id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.json(product);
});



app.get("/share/:id", (req, res) => {

    const product = products.find(item => item.id === req.params.id);

    if (!product) {
        return res.status(404).send("Product not found");
    }

    const escapeHtml = (value) => {
        return String(value || "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);
    };

    const title = `${product.name} | SolarPadi`;

    const description = product.description || product.fullDescription;

    const siteUrl = "https://solarpadi.netlify.app";

    const imageUrl = new URL(product.image, siteUrl + "/").href;

    const productUrl = `${siteUrl}/product-details.html?id=${encodeURIComponent(product.id)}`;

    const shareUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;

    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">

            <title>${escapeHtml(title)}</title>

            <meta name="description" content="${escapeHtml(description)}">

            <meta property="og:type" content="product">
            <meta property="og:site_name" content="SolarPadi">
            <meta property="og:title" content="${escapeHtml(title)}">
            <meta property="og:description" content="${escapeHtml(description)}">
            <meta property="og:image" content="${escapeHtml(imageUrl)}">
            <meta property="og:url" content="${escapeHtml(shareUrl)}">

            <meta name="twitter:card" content="summary_large_image">
            <meta name="twitter:title" content="${escapeHtml(title)}">
            <meta name="twitter:description" content="${escapeHtml(description)}">
            <meta name="twitter:image" content="${escapeHtml(imageUrl)}">
        </head>

        <body>
            <h2>Opening SolarPadi...</h2>
            <p>
                <a href="${escapeHtml(productUrl)}">
                    View ${escapeHtml(product.name)}
                </a>
            </p>

            <script>
                window.location.replace(${JSON.stringify(productUrl)});
            </script>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`SolarPadi backend is running on port ${PORT}`);
});
