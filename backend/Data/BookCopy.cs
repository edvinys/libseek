namespace Library.Data;

public partial class BookCopy
{
    public int Id { get; set; }

    public int BookId { get; set; }

    public virtual Book Book { get; set; } = null!;

    public virtual ICollection<Reservation> Reservations { get; set; } = new List<Reservation>();

    public BookCopy(){}
    public BookCopy(int? bookId)
    {
        BookId = bookId
            ?? throw new ArgumentNullException("BookCopy received a null bookId in constr.");
    }
}
