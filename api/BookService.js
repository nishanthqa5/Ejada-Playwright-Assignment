
export class BookService {

    constructor(request) {

        this.request = request;

    }

    async getStatus() {

        return await this.request.get('/status');

    }

    async getAllBooks() {

        return await this.request.get('/books');

    }

    async getBookById(bookId) {

        return await this.request.get(`/books/${bookId}`);

    }

    async getBooksByType(type) {

        return await this.request.get('/books', {
            params: {
                type: type
            }
        });

    }

    async getBooksByLimit(limit) {

        return await this.request.get('/books', {
            params: {
                limit: limit
            }
        });

    }

}
