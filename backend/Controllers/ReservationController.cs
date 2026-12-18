using Library.Controllers;
using Library.Data;
using Library.Database;
using Library.Services;
using libseek.Constants;
using libseek.Records;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Metadata.Ecma335;

namespace libseek.Controllers
{
    [ApiController]
    [Authorize("UserOnly")]
    public class ReservationController : ControllerBase
    {
        private readonly IAuthService Auth;
        private readonly LibraryContext DB;
        public ReservationController(IAuthService authService, LibraryContext db)
        {
            Auth = authService;
            DB = db;
        }

        [HttpPost("api/reservations")]
        public async Task<IActionResult> AddReservationInToDB(ReservationRecord reservationRecord)
        {
            string token = Request.Cookies["sid"]
                ?? throw new Exception("User was not logged in and was able to call AddReservationInToDB(string bookName)");
            User user = Auth
                .GetUserFromToken(token);
            DB.Users.Attach(user);

            Book? book = await DB.Books
                .FirstOrDefaultAsync(book => book.Id == reservationRecord.BookId);
            if (book is null)
                return BadRequest("Could not find a book with such id");

            BookCopy? bookCopy = await DB.BookCopies
                .Where(bookCopy => bookCopy.BookId == book.Id)
                .Where(bookCopy => !bookCopy.Reservations.Any(res => res.Status == ReservationStatus.ACTIVE))
                .FirstOrDefaultAsync();
            if (bookCopy is null)
                return BadRequest("Could not find any available book copies with such id");

            Reservation reservation = new Reservation(user.Id, bookCopy.Id, reservationRecord.StartDate,
                reservationRecord.EndDate);

            user.Reservations.Add(reservation);
            DB.Reservations.Add(reservation);
            await DB.SaveChangesAsync(); // user gets updated aswell.

            return Ok();
        }

        [HttpGet("api/reservations")]
        public IActionResult GetReservations()
        {
            string? token = Request.Cookies["sid"];
            if (token is null)
                return BadRequest("Could not fetch user.");
            User? user = Auth.GetUserFromToken(token);
            if (user is null)
                return BadRequest("Could not find user in database.");

            var reservations = DB.Reservations
                .Where(res => res.User.Id == user.Id)
                .Select(res => new
                {
                    Book = new
                    {
                        res.Copy.Book.Title,
                        res.Copy.Book.Genre,
                        authorName = res.Copy.Book.Author.Name,
                        authorSurname = res.Copy.Book.Author.Surname,
                        authorBirthDate = res.Copy.Book.Author.Birthdate,
                    },
                    res.StartDate,
                    res.EndDate,
                    res.Status,
                });

            if (!reservations.Any())
                return NoContent();

            return Ok(reservations);
        }

    }
}
