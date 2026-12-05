using Library.Data;

namespace libseek.Records
{
    public record ReservationRecord
     (
        int bookId,
        DateOnly startDate,
        DateOnly endDate
     );
}
