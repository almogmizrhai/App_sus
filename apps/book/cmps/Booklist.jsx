export function BookList({ books }) {
    return <ul className="book-list">
        {books.map(book => (
            <li key={book.id}>
                <h4>{book.title}</h4>
                <p>{book.author}</p>
            </li>
        ))}
    </ul>
}
