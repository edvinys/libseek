using Library.Records;
using System.Security.Claims;

namespace Library.Data;

public partial class User
{
    public int Id { get; set; }

    public string Name { get; set; } = null!;

    public string Surname { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public string Role { get; set; } = null!;

    public virtual ICollection<Reservation> Reservations { get; set; } = new List<Reservation>();

    public User(){ }
    public User(IEnumerable<Claim> claims)
    {
        if (claims is null)
            throw new ArgumentNullException(nameof(claims));

        string tokenId = claims.FirstOrDefault(claim => claim.Type == "Id")?.Value
            ?? throw new ArgumentException("Could not find id from claims in User constructor.");
        bool validId = int.TryParse(tokenId, out int parseResult);
        if (!validId)
            throw new ArgumentException("Could not parse id from claims in User constructor.");

        Id = parseResult;
        Name = claims.FirstOrDefault(claim => claim.Type is ClaimTypes.Name)?.Value
            ?? throw new ArgumentException("Could not find name from claims in User constructor.");
        Surname = claims.FirstOrDefault(claim => claim.Type is ClaimTypes.Surname)?.Value
            ?? throw new ArgumentException("Could not find surname from claims in User constructor.");
        Role = claims.FirstOrDefault(claim => claim.Type is ClaimTypes.Role)?.Value
            ?? throw new ArgumentException("Could not find role from claims in User constructor.");
    }

    public User(string name, string surname, string email, string password)
    {
        Name = name;
        Surname = surname;
        Email = email;
        PasswordHash = BCrypt.Net.BCrypt.HashPassword(password);
    }

    public User(UserRecord userRecord) : this(userRecord.Name, userRecord.Surname,
        userRecord.Email, userRecord.Password)
    {
    }
}
