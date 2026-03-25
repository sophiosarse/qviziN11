const express = require('express')
const app = express()
const port = 3000

const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 10 },
    { id: 2, title: "1984", author: "George Orwell", price: 15 },
    { id: 3, title: "To Kill a Mockingbird", author: "HarperLee", price: 12 },
    { id: 4, title: "Moby Dick", author: "Herman Melville", price: 20 },
    { id: 5, title: "Pride and Prejudice", author: "Jane Austen", price: 8 }
];

app.get('/', (req, res) => {
    res.send('მოგესალმებით წიგნების მაღაზიაში!')
})

app.get('/api/books', (req, res) => {


    const maxPrice = req.query.maxPrice;

    if(!maxPrice){
        res.json({
            success: true,
            statusCode: 200,
            timestamp: new Date(),
            data: books
        });
        return;
    }
    const filteredBooks = books.filter((book) => book.price >= +maxPrice);

    res.json({
        success: true,
        statusCode: 200,
        timestamp: new Date(),
        data: filteredBooks
    });
})

app.get('/api/books/:id', (req, res) => {
    const bookId = +req.params.id;
    const foundBook = books.find(book => book.id === bookId);
    console.log(foundBook);
    if (!foundBook) {
        res.status(404).json({
            success: false,
            statusCode: 404,
            timestamp: new Date(),
            message: "წიგნი ვერ მოიძებნა"
        });
    }
    res.json({
        success: true,
        statusCode: 200,
        timestamp: new Date(),
        data: foundBook
    });
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
