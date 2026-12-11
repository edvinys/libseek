using Library.Data;

namespace libseek.Records
{
    public record ReservationRecord
     (
        int BookId,
        DateOnly StartDate,
        DateOnly EndDate
     );
}
