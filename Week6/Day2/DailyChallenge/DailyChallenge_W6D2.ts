interface Book {
  title: string;
  author: string;
  isbn: string;
  publishedYear: number;
  genre?: string;
}

class Library {
  private books: Book[] = [];

  public addBook(book: Book): void {
    this.books.push(book);
  }

  public getBookDetails(isbn: string): Book | undefined {
    return this.books.find(book => book.isbn === isbn);
  }

  // Allow subclasses to read books without exposing the private array.
  protected getBooks(): readonly Book[] {
    return this.books;
  }
}

class DigitalLibrary extends Library {
  readonly website: string;

  constructor(website: string) {
    super();
    this.website = website;
  }

  public listBooks(): string[] {
    return this.getBooks().map(book => book.title);
  }
}

const digitalLibrary = new DigitalLibrary('https://library.example.com');

digitalLibrary.addBook({
  title: '1984',
  author: 'George Orwell',
  isbn: '9780451524935',
  publishedYear: 1949,
  genre: 'Dystopian fiction'
});

digitalLibrary.addBook({
  title: 'The Hobbit',
  author: 'J.R.R. Tolkien',
  isbn: '9780547928227',
  publishedYear: 1937,
  genre: 'Fantasy'
});

digitalLibrary.addBook({
  title: 'Pride and Prejudice',
  author: 'Jane Austen',
  isbn: '9780141439518',
  publishedYear: 1813
});

console.log('Website:', digitalLibrary.website);
console.log('Book details:', digitalLibrary.getBookDetails('9780451524935'));
console.log('Book details:', digitalLibrary.getBookDetails('9780547928227'));
console.log('Book details:', digitalLibrary.getBookDetails('9780141439518'));
console.log('All book titles:', digitalLibrary.listBooks());

// W6D2
