namespace ProductMicroservice.Contracts.Requests;

public class AddProductColorsRequest
{
    public int ProductId { get; set; }
    public IEnumerable<int> ColorIds { get; set; } = new List<int>();
}