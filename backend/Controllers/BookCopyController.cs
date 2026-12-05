using Library.Data;
using Library.Database;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace libseek.Controllers
{
    [ApiController]
    [Authorize("AdminOnly")]
    public class BookCopyController : ControllerBase
    {
        private readonly LibraryContext DB;

        public BookCopyController(LibraryContext db)
        {
            DB = db;
        }

        [HttpPost("api/bookcopies")]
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
    }
}
