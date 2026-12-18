using Library.Data;
using Library.Database;
using libseek.Constants;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace libseek.Controllers
{
    [ApiController]
    public class BookCopyController : ControllerBase
    {
        private readonly LibraryContext DB;

        public BookCopyController(LibraryContext db)
        {
            DB = db;
        }

        [HttpPost("api/bookcopies")]
        [Authorize("AdminOnly")]
        public async Task<IActionResult> AddBookCopy(int bookId)
        {
            var book = await DB.Books
                .FirstOrDefaultAsync(book => book.Id == bookId);
            if (book is null)
                return BadRequest("Could not find a book with requested id.");

            var bookCopy = new BookCopy(book.Id);
            DB.BookCopies.Add(bookCopy);
            await DB.SaveChangesAsync();

            return Ok();
        }

        [HttpGet("api/bookcopies")]
        [Authorize("UserOnly")]
        public IActionResult GetAvailableCopies()
        {
            var available = DB.BookCopies
                .Where(copy => !copy.Reservations
                    .Any((res) => res.Status == ReservationStatus.ACTIVE))
                        .Select((avail) => new
                        {
                            avail.Book.Title,
                            avail.Book.Genre,
                            authorName = avail.Book.Author.Name,
                            authorSurname = avail.Book.Author.Surname,
                            authorBirthDate = avail.Book.Author.Birthdate,
                        });

            return Ok(available);
        }
    }
}
