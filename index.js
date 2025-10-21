const express = require('express');
const {PrismaClient} = require('./generated/prisma');
const prisma = new PrismaClient();
const app = express();
const port = 3000;
app.use(express.json());

app.post('/products', async (req, res) => {
    const products= await prisma.products.create({
        data: {

            name: req.body.name,
            price: req.body.price,
            description: req.body.description
        }
    });
res.json(products)

});


app.get('/products',  async (req, res) => {
    const {nameQuery, priceQuery} = req.query

    const filters=[];
    if(nameQuery) {
        filters.push({name:nameQuery})
    }
    if(priceQuery) {
        filters.push({price:priceQuery})
    }


    try{
        let products=await prisma.products.findMany({
            where:filters.length > 0 ?{OR:filters}:undefined
        })


        res.status(200).json({
            message: 'List of products',
            products: products
        })
    }catch(e){
        res.status(500).send({})
    }

})

app.put('/products/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    const { name, price, description } = req.body;

    try {
        const updatedProduct = await prisma.products.update({
            where: { id },
            data: { name, price, description }
        });

        res.json({
            message: 'Producto actualizado correctamente',
            product: updatedProduct
        });

    } catch (error) {
        res.status(404).json({ message: 'No existe un producto con ese ID' });
    }
});

app.delete('/products/:id', async (req, res) => {
    const id = parseInt(req.params.id);

    try {
        await prisma.products.delete({
            where: { id }
        });

        res.json({
            message: 'Producto eliminado correctamente'
        });

    } catch (error) {
        res.status(404).json({ message: 'No existe un producto con ese ID' });
    }
});
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});